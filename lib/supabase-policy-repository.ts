import type { SupabaseClient } from "@supabase/supabase-js";
import { demoSeed } from "./demo-seed";
import { permissionCategories, projectStateSchema, ruleSchema, type ClassClarification, type PolicyRule, type ProjectState, type StudentQuestion, type TeacherResponse } from "./domain";
import type { PolicyRepository } from "./repository";

/**
 * Supabase adapter prepared for a configured, authenticated development project.
 * It deliberately takes an existing authenticated client; it never creates credentials,
 * chooses a role, or falls back to local storage. Database RLS remains authoritative.
 */
export class SupabasePolicyRepository implements PolicyRepository {
  constructor(private readonly client:SupabaseClient, private readonly assignmentId:string) {}

  async load():Promise<ProjectState>{
    const [assignmentResult,policyResult,questionResult,responseResult,clarificationResult]=await Promise.all([
      this.client.from("assignments").select("*").eq("id",this.assignmentId).single(),
      this.client.from("ai_policies").select("*").eq("assignment_id",this.assignmentId).order("version",{ascending:true}),
      this.client.from("student_questions").select("*").eq("assignment_id",this.assignmentId).order("created_at",{ascending:false}),
      this.client.from("teacher_responses").select("*, student_questions!inner(assignment_id)").eq("student_questions.assignment_id",this.assignmentId).order("created_at",{ascending:true}),
      this.client.from("class_clarifications").select("*").eq("assignment_id",this.assignmentId).order("created_at",{ascending:false}),
    ]);
    const error=[assignmentResult.error,policyResult.error,questionResult.error,responseResult.error,clarificationResult.error].find(Boolean);
    if(error)throw new Error(`Supabase read failed: ${error.message}`);
    const assignment=assignmentResult.data;
    const policies=policyResult.data??[];
    const policyIds=policies.map(row=>row.id);
    const ruleResult=policyIds.length?await this.client.from("ai_policy_rules").select("*").in("policy_id",policyIds):{data:[],error:null};
    if(ruleResult.error)throw new Error(`Supabase policy rule read failed: ${ruleResult.error.message}`);
    const rulesByPolicy=new Map<string,PolicyRule[]>();
    for(const row of ruleResult.data??[]){const rules=rulesByPolicy.get(row.policy_id)??[];const category=permissionCategories.find(value=>value===row.permission_category);if(!category)throw new Error(`Unknown policy permission category: ${row.permission_category}`);rules.push(ruleSchema.parse({id:row.rule_identifier??row.id,activity:row.activity,category,explanation:row.explanation,conditions:row.conditions}));rulesByPolicy.set(row.policy_id,rules);}
    const state:ProjectState={
      schemaVersion:2,
      assignment:{id:assignment.id,courseId:assignment.course_id,teacherId:assignment.teacher_id,title:assignment.title,description:assignment.description,learningObjectives:assignment.learning_objectives??[],deadline:assignment.deadline,rules:rulesByPolicy.get(assignment.draft_policy_id)??rulesByPolicy.get(policies.filter(row=>row.publication_status==="published").at(-1)?.id??"")??demoSeed.assignment.rules,draftUpdatedAt:assignment.updated_at??assignment.created_at,draftPolicyId:assignment.draft_policy_id??null},
      policyVersions:policies.filter(row=>row.publication_status==="published").map(row=>{const snapshot=row.assignment_snapshot??{};return {id:row.id,assignmentId:row.assignment_id,version:row.version,publishedAt:row.published_at,publishedBy:row.teacher_id,title:snapshot.title??assignment.title,description:snapshot.description??assignment.description,learningObjectives:snapshot.learningObjectives??assignment.learning_objectives??[],deadline:snapshot.deadline??assignment.deadline,rules:rulesByPolicy.get(row.id)??[]};}),
      questions:(questionResult.data??[]).map(row=>({id:row.id,assignmentId:row.assignment_id,studentId:row.student_id,policyVersionId:row.policy_id,policyRuleId:row.policy_rule_id?rulesByPolicy.get(row.policy_id)?.find(rule=>rule.id===row.policy_rule_id)?.id??null:null,content:row.content,createdAt:row.created_at,status:row.status})),
      responses:(responseResult.data??[]).map(row=>({id:row.id,questionId:row.question_id,teacherId:row.teacher_id,content:row.content,createdAt:row.created_at})),
      clarifications:(clarificationResult.data??[]).map(row=>({id:row.id,assignmentId:row.assignment_id,policyVersionId:row.policy_id,policyRuleId:row.policy_rule_id?rulesByPolicy.get(row.policy_id)?.find(rule=>rule.id===row.policy_rule_id)?.id??null:null,sourceQuestionId:row.source_question_id,createdBy:row.created_by,content:row.content,status:row.publication_status,createdAt:row.created_at,publishedAt:row.published_at})),
    };
    return projectStateSchema.parse(state);
  }

  async save(state:ProjectState):Promise<void>{
    const parsed=projectStateSchema.parse(state);
    const assignment=parsed.assignment;
    const assignmentUpdate=await this.client.from("assignments").update({title:assignment.title,description:assignment.description,learning_objectives:assignment.learningObjectives,deadline:assignment.deadline}).eq("id",this.assignmentId);
    if(assignmentUpdate.error)throw new Error(`Supabase assignment update failed: ${assignmentUpdate.error.message}`);
    const baseline=await this.client.from("ai_policies").select("id,version,publication_status").eq("assignment_id",this.assignmentId).order("version",{ascending:false});
    if(baseline.error)throw new Error(`Supabase policy lookup failed: ${baseline.error.message}`);
    const rowsById=new Map((baseline.data??[]).map(row=>[row.id,row]));
    for(const version of parsed.policyVersions){
      const existing=rowsById.get(version.id);
      if(existing?.publication_status==="published")continue;
      const policyInsert=existing?{data:{id:existing.id},error:null}:await this.client.from("ai_policies").insert({id:version.id,assignment_id:this.assignmentId,teacher_id:version.publishedBy,version:version.version,assignment_snapshot:{title:version.title,description:version.description,learningObjectives:version.learningObjectives,deadline:version.deadline},publication_status:"draft"}).select("id").single();
      if(policyInsert.error||!policyInsert.data)throw new Error(`Supabase policy insert failed: ${policyInsert.error?.message??"No policy row returned."}`);
      if(existing){const clear=await this.client.from("ai_policy_rules").delete().eq("policy_id",existing.id);if(clear.error)throw new Error(`Supabase draft rules reset failed: ${clear.error.message}`);}
      const rules=await this.client.from("ai_policy_rules").insert(version.rules.map(rule=>({policy_id:policyInsert.data.id,rule_identifier:rule.id,activity:rule.activity,permission_category:rule.category,explanation:rule.explanation,conditions:rule.conditions})));
      if(rules.error)throw new Error(`Supabase policy rule insert failed: ${rules.error.message}`);
      const publish=await this.client.from("ai_policies").update({publication_status:"published",published_at:version.publishedAt}).eq("id",policyInsert.data.id);
      if(publish.error)throw new Error(`Supabase policy publish failed: ${publish.error.message}`);
    }
    if(assignment.draftPolicyId&&!parsed.policyVersions.some(version=>version.id===assignment.draftPolicyId)){
      const draftRow=rowsById.get(assignment.draftPolicyId);
      const draftVersion=Math.max(0,...(baseline.data??[]).map(row=>row.version))+1;
      if(!draftRow){const inserted=await this.client.from("ai_policies").insert({id:assignment.draftPolicyId,assignment_id:this.assignmentId,teacher_id:assignment.teacherId,version:draftVersion,publication_status:"draft",assignment_snapshot:{title:assignment.title,description:assignment.description,learningObjectives:assignment.learningObjectives,deadline:assignment.deadline}});if(inserted.error)throw new Error(`Supabase draft create failed: ${inserted.error.message}`);}
      else {const changed=await this.client.from("ai_policies").update({assignment_snapshot:{title:assignment.title,description:assignment.description,learningObjectives:assignment.learningObjectives,deadline:assignment.deadline}}).eq("id",draftRow.id);if(changed.error)throw new Error(`Supabase draft update failed: ${changed.error.message}`);const clear=await this.client.from("ai_policy_rules").delete().eq("policy_id",draftRow.id);if(clear.error)throw new Error(`Supabase draft rules reset failed: ${clear.error.message}`);}
      const rules=await this.client.from("ai_policy_rules").insert(assignment.rules.map(rule=>({policy_id:assignment.draftPolicyId,rule_identifier:rule.id,activity:rule.activity,permission_category:rule.category,explanation:rule.explanation,conditions:rule.conditions})));
      if(rules.error)throw new Error(`Supabase draft rule save failed: ${rules.error.message}`);
    }
    const draftPointer=await this.client.from("assignments").update({draft_policy_id:assignment.draftPolicyId}).eq("id",this.assignmentId);
    if(draftPointer.error)throw new Error(`Supabase draft link update failed: ${draftPointer.error.message}`);
    // Supabase API writes above are intentionally gated by auth and RLS. A transaction/RPC
    // should replace the multi-request publish sequence before any pilot use.
  }

  async submitQuestion(question:StudentQuestion):Promise<void>{
    const version=await this.client.from("ai_policies").select("id,assignment_id,version,publication_status").eq("id",question.policyVersionId).eq("assignment_id",this.assignmentId).single();
    if(version.error)throw new Error(`Policy lookup failed: ${version.error.message}`);
    const rule=question.policyRuleId?await this.client.from("ai_policy_rules").select("id").eq("policy_id",question.policyVersionId).eq("rule_identifier",question.policyRuleId).single():null;
    if(rule?.error)throw new Error(`Policy rule lookup failed: ${rule.error.message}`);
    const result=await this.client.from("student_questions").insert({id:question.id,assignment_id:this.assignmentId,student_id:question.studentId,policy_id:question.policyVersionId,policy_rule_id:rule?.data?.id??null,content:question.content,status:"awaiting_response",created_at:question.createdAt});
    if(result.error)throw new Error(`Question submission failed: ${result.error.message}`);
  }

  async addResponse(response:TeacherResponse):Promise<void>{
    const result=await this.client.from("teacher_responses").insert({id:response.id,question_id:response.questionId,teacher_id:response.teacherId,content:response.content,created_at:response.createdAt});
    if(result.error)throw new Error(`Teacher response failed: ${result.error.message}`);
  }

  async saveClarification(item:ClassClarification):Promise<void>{
    const rule=item.policyRuleId?await this.client.from("ai_policy_rules").select("id").eq("policy_id",item.policyVersionId).eq("rule_identifier",item.policyRuleId).single():null;
    if(rule?.error)throw new Error(`Policy rule lookup failed: ${rule.error.message}`);
    const result=await this.client.from("class_clarifications").upsert({id:item.id,assignment_id:this.assignmentId,policy_id:item.policyVersionId,policy_rule_id:rule?.data?.id??null,source_question_id:item.sourceQuestionId,created_by:item.createdBy,content:item.content,publication_status:"draft",created_at:item.createdAt,published_at:null});
    if(result.error)throw new Error(`Clarification draft save failed: ${result.error.message}`);
  }

  async publishClarification(clarificationId:string,publishedAt:string):Promise<void>{
    const result=await this.client.from("class_clarifications").update({publication_status:"published",published_at:publishedAt}).eq("id",clarificationId).eq("publication_status","draft");
    if(result.error)throw new Error(`Clarification publication failed: ${result.error.message}`);
  }
}

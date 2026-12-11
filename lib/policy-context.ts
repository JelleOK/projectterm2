import type { ProjectState } from "./domain";

/** Stable, explicitly sourced context contract for the Sprint 03 Advisor. No model calls are made here. */
export type AdvisorPolicyContext = {
  assignment: { id:string; title:string; instructions:string; learningObjectives:string[] };
  policy: null | { id:string; version:number; publishedAt:string; rules:Array<{ id:string; activity:string; permission:string; explanation:string; conditions:string }> };
  clarifications:Array<{ id:string; policyVersionId:string; content:string; publishedAt:string }>;
};

export function getAdvisorPolicyContext(state:ProjectState, policyVersionId=state.policyVersions.at(-1)?.id):AdvisorPolicyContext {
  const policy=state.policyVersions.find(version=>version.id===policyVersionId);
  const clarifications=policy?state.clarifications.filter(item=>item.status==="published"&&item.policyVersionId===policy.id):[];
  return {
    assignment:{id:state.assignment.id,title:policy?.title??state.assignment.title,instructions:policy?.description??state.assignment.description,learningObjectives:policy?.learningObjectives??state.assignment.learningObjectives},
    policy:policy?{id:policy.id,version:policy.version,publishedAt:policy.publishedAt,rules:policy.rules.map(rule=>({id:rule.id,activity:rule.activity,permission:rule.category,explanation:rule.explanation,conditions:rule.conditions}))}:null,
    clarifications:clarifications.map(item=>({id:item.id,policyVersionId:item.policyVersionId,content:item.content,publishedAt:item.publishedAt??item.createdAt})),
  };
}

import { describe, expect, it } from "vitest";
import { createStudentQuestion, publishPolicyVersion, questionInputSchema, type AssignmentDraft } from "./domain";
import { demoSeed } from "./demo-seed";
import { getAdvisorPolicyContext } from "./policy-context";

const assignment=demoSeed.assignment;
const draft:AssignmentDraft=assignment;

describe("Sprint 02 policy and communication domain",()=>{
  it("publishes a version snapshot with stable rule identifiers",()=>{
    const version=publishPolicyVersion(draft,assignment.id,1,assignment.teacherId,"2026-12-11T10:00:00.000Z","policy-v1");
    expect(version.rules.map(rule=>rule.id)).toEqual(draft.rules.map(rule=>rule.id));
    expect(version).toMatchObject({assignmentId:assignment.id,version:1,id:"policy-v1"});
    expect(version.rules).not.toBe(draft.rules);
  });
  it("keeps a published snapshot unchanged when a draft rule is edited",()=>{
    const version=publishPolicyVersion(draft,assignment.id,1,assignment.teacherId,"2026-12-11T10:00:00.000Z","policy-v1");
    const edited={...draft,rules:draft.rules.map(rule=>rule.id==="rule-translation"?{...rule,category:"Allowed" as const}:rule)};
    expect(version.rules.find(rule=>rule.id==="rule-translation")?.category).toBe("Ask teacher first");
    expect(edited.rules.find(rule=>rule.id==="rule-translation")?.category).toBe("Allowed");
  });
  it("creates a private question linked to the exact published policy and optional rule",()=>{
    const question=createStudentQuestion({content:"Can I use AI to translate my own introduction?",policyRuleId:"rule-translation"},assignment.id,"student-1","policy-v1","2026-12-11T11:00:00.000Z","question-1");
    expect(question).toMatchObject({assignmentId:assignment.id,policyVersionId:"policy-v1",policyRuleId:"rule-translation",status:"awaiting_response"});
  });
  it("rejects empty or too-short questions",()=>{
    expect(questionInputSchema.safeParse({content:"",policyRuleId:null}).success).toBe(false);
    expect(questionInputSchema.safeParse({content:"Can I?",policyRuleId:null}).success).toBe(false);
  });
  it("gives future advisor context only the selected policy version's clarifications",()=>{
    const first=publishPolicyVersion(draft,assignment.id,1,assignment.teacherId,"2026-12-11T10:00:00.000Z","policy-v1");
    const second=publishPolicyVersion(draft,assignment.id,2,assignment.teacherId,"2026-12-12T10:00:00.000Z","policy-v2");
    const state={...demoSeed,policyVersions:[first,second],clarifications:[{id:"clar-v1",assignmentId:assignment.id,policyVersionId:first.id,policyRuleId:null,sourceQuestionId:"question-1",createdBy:assignment.teacherId,content:"Ask the lecturer before using translation.",status:"published" as const,createdAt:first.publishedAt,publishedAt:first.publishedAt}]};
    expect(getAdvisorPolicyContext(state,first.id).clarifications).toHaveLength(1);
    expect(getAdvisorPolicyContext(state,second.id).clarifications).toHaveLength(0);
  });
});

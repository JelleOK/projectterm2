import { z } from "zod";

export const permissionCategories = ["Allowed", "Allowed with conditions", "Prohibited", "Ask teacher first"] as const;
export const statusValues = ["awaiting_response", "answered"] as const;
export const ruleSchema = z.object({
  id: z.string().min(1),
  activity: z.string().trim().min(2, "Describe the AI activity.").max(120),
  category: z.enum(permissionCategories),
  explanation: z.string().trim().min(8, "Explain the rule in a little more detail.").max(800),
  conditions: z.string().trim().max(800),
});

export const assignmentDraftSchema = z.object({
  title: z.string().trim().min(4).max(120),
  description: z.string().trim().min(20).max(3000),
  learningObjectives: z.array(z.string().trim().min(3)).min(1),
  deadline: z.string().min(10),
  rules: z.array(ruleSchema).min(1),
});

export const questionInputSchema = z.object({
  content: z.string().trim().min(10, "Write at least 10 characters.").max(2000),
  policyRuleId: z.string().nullable(),
});

export function publishPolicyVersion(draft: AssignmentDraft, assignmentId: string, version: number, publishedBy: string, publishedAt: string, id: string): PolicyVersion {
  const parsed=assignmentDraftSchema.parse(draft);
  return { ...structuredClone(parsed), id, assignmentId, version, publishedAt, publishedBy };
}

export function createStudentQuestion(input: {content:string;policyRuleId:string|null}, assignmentId:string, studentId:string, policyVersionId:string, createdAt:string, id:string): StudentQuestion {
  const parsed=questionInputSchema.parse(input);
  return { ...parsed, id, assignmentId, studentId, policyVersionId, createdAt, status:"awaiting_response" };
}

export type PolicyRule = z.infer<typeof ruleSchema>;
export type AssignmentDraft = z.infer<typeof assignmentDraftSchema>;
export type Assignment = AssignmentDraft & { id: string; courseId: string; teacherId: string; draftUpdatedAt: string; draftPolicyId:string|null };
export type PolicyVersion = AssignmentDraft & {
  id: string;
  assignmentId: string;
  version: number;
  publishedAt: string;
  publishedBy: string;
};
export type QuestionStatus = (typeof statusValues)[number];
export type TeacherResponse = { id: string; questionId: string; teacherId: string; content: string; createdAt: string };
export type StudentQuestion = {
  id: string;
  assignmentId: string;
  studentId: string;
  policyVersionId: string;
  policyRuleId: string | null;
  content: string;
  createdAt: string;
  status: QuestionStatus;
};
export type ClassClarification = {
  id: string;
  assignmentId: string;
  policyVersionId: string;
  policyRuleId: string | null;
  sourceQuestionId: string;
  createdBy: string;
  content: string;
  status: "draft" | "published";
  createdAt: string;
  publishedAt: string | null;
};
export type ProjectState = {
  schemaVersion: 2;
  assignment: Assignment;
  policyVersions: PolicyVersion[];
  questions: StudentQuestion[];
  responses: TeacherResponse[];
  clarifications: ClassClarification[];
};

export const projectStateSchema = z.object({
  schemaVersion: z.literal(2),
  assignment: assignmentDraftSchema.extend({ id: z.string(), courseId: z.string(), teacherId: z.string(), draftUpdatedAt: z.string(), draftPolicyId:z.string().nullable() }),
  policyVersions: z.array(assignmentDraftSchema.extend({ id: z.string(), assignmentId: z.string(), version: z.number().int().positive(), publishedAt: z.string(), publishedBy: z.string() })),
  questions: z.array(z.object({ id:z.string(), assignmentId:z.string(), studentId:z.string(), policyVersionId:z.string(), policyRuleId:z.string().nullable(), content:z.string(), createdAt:z.string(), status:z.enum(statusValues) })),
  responses: z.array(z.object({ id:z.string(), questionId:z.string(), teacherId:z.string(), content:z.string(), createdAt:z.string() })),
  clarifications: z.array(z.object({ id:z.string(), assignmentId:z.string(), policyVersionId:z.string(), policyRuleId:z.string().nullable(), sourceQuestionId:z.string(), createdBy:z.string(), content:z.string(), status:z.enum(["draft","published"]), createdAt:z.string(), publishedAt:z.string().nullable() })),
});

export function makeId(prefix: string): string {
  void prefix;
  return globalThis.crypto?.randomUUID?.() ?? "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, character=>{const random=Math.random()*16|0;return (character==="x"?random:(random&0x3|0x8)).toString(16);});
}

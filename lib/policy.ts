import { z } from "zod";

export const permissionCategories = ["Allowed", "Allowed with conditions", "Prohibited", "Ask teacher first"] as const;
export const policyRuleSchema = z.object({
  activity: z.string().trim().min(2, "Describe the AI activity."),
  category: z.enum(permissionCategories),
  explanation: z.string().trim().min(4, "Explain the rule."),
  conditions: z.string().trim().default(""),
});
export const assignmentSchema = z.object({
  title: z.string().trim().min(4).max(120),
  description: z.string().trim().min(20),
  learningObjectives: z.array(z.string().trim().min(3)).min(1),
  deadline: z.string().min(10),
  rules: z.array(policyRuleSchema).min(1),
});
export type PolicyRule = z.infer<typeof policyRuleSchema>;
export type Assignment = z.infer<typeof assignmentSchema> & { status: "draft" | "published"; version: number };

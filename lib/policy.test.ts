import { describe, expect, it } from "vitest";
import { assignmentSchema, permissionCategories } from "./policy";

const valid = { title:"Academic writing task", description:"Write a short analysis using the provided course materials and explain your reasoning.", learningObjectives:["Evaluate evidence in context"], deadline:"2027-01-15", rules:[{activity:"Brainstorming",category:"Allowed",explanation:"You may use AI to generate initial ideas.",conditions:"Check all suggestions."}] };

describe("assignment policy validation", () => {
  it("accepts all four agreed permission categories", () => {
    for (const category of permissionCategories) expect(assignmentSchema.safeParse({...valid,rules:[{...valid.rules[0],category}]}).success).toBe(true);
  });
  it("rejects an empty learning objective and vague rule", () => {
    expect(assignmentSchema.safeParse({...valid,learningObjectives:[]}).success).toBe(false);
    expect(assignmentSchema.safeParse({...valid,rules:[{...valid.rules[0],explanation:"no"}]}).success).toBe(false);
  });
});

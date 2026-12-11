import { demoSeed } from "./demo-seed";
import { projectStateSchema, type ClassClarification, type ProjectState, type StudentQuestion, type TeacherResponse } from "./domain";
import type { PolicyRepository } from "./repository";

const storageKey = "super-intelligence-sprint02-project";

export class LocalStoragePolicyRepository implements PolicyRepository {
  async load(): Promise<ProjectState> {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = projectStateSchema.safeParse(JSON.parse(saved));
        if (parsed.success) return parsed.data;
      }
      // Sprint 01 used a separate assignment-only key. Preserve its edited draft fields where safe.
      const legacy = localStorage.getItem("super-intelligence-sprint01-assignment");
      if (legacy) {
        const old = JSON.parse(legacy) as Partial<ProjectState["assignment"]>;
        const assignment = { ...demoSeed.assignment, title: typeof old.title === "string" ? old.title : demoSeed.assignment.title, description: typeof old.description === "string" ? old.description : demoSeed.assignment.description, deadline: typeof old.deadline === "string" ? old.deadline : demoSeed.assignment.deadline };
        return { ...demoSeed, assignment };
      }
    } catch { /* Corrupt or unavailable demo data falls back to synthetic seed. */ }
    return structuredClone(demoSeed);
  }

  async save(state: ProjectState): Promise<void> {
    const parsed = projectStateSchema.safeParse(state);
    if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Project data is invalid.");
    localStorage.setItem(storageKey, JSON.stringify(parsed.data));
  }

  async submitQuestion(question: StudentQuestion): Promise<void> {
    const state = await this.load();
    state.questions.unshift(question);
    await this.save(state);
  }

  async addResponse(response: TeacherResponse): Promise<void> {
    const state = await this.load();
    if (!state.questions.some((question) => question.id === response.questionId)) throw new Error("Question not found.");
    state.responses.push(response);
    state.questions = state.questions.map((question) => question.id === response.questionId ? { ...question, status:"answered" } : question);
    await this.save(state);
  }

  async saveClarification(clarification: ClassClarification): Promise<void> {
    const state = await this.load();
    const existingIndex = state.clarifications.findIndex((item) => item.id === clarification.id);
    if (existingIndex < 0) state.clarifications.unshift(clarification);
    else state.clarifications[existingIndex] = clarification;
    await this.save(state);
  }

  async publishClarification(clarificationId: string, publishedAt: string): Promise<void> {
    const state = await this.load();
    const clarification = state.clarifications.find((item) => item.id === clarificationId);
    if (!clarification || clarification.status !== "draft") throw new Error("Only a saved clarification draft can be published.");
    clarification.status = "published";
    clarification.publishedAt = publishedAt;
    await this.save(state);
  }
}

import type { ClassClarification, ProjectState, StudentQuestion, TeacherResponse } from "./domain";

/** Replaceable persistence boundary. Local demo and future authenticated Supabase adapters implement the same contract. */
export interface PolicyRepository {
  load(): Promise<ProjectState>;
  save(state: ProjectState): Promise<void>;
  submitQuestion(question: StudentQuestion): Promise<void>;
  addResponse(response: TeacherResponse): Promise<void>;
  saveClarification(clarification: ClassClarification): Promise<void>;
  publishClarification(clarificationId: string, publishedAt: string): Promise<void>;
}

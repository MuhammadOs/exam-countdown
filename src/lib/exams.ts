import { getSupabase } from "./supabase/client";
import type { Exam } from "./types";

const COLUMNS = "id, user_id, subject, exam_at, created_at";

let sessionPromise: Promise<string> | null = null;

// Reuse the saved session, or sign in anonymously (spec 6.1). Returns the user id.
// One shared promise, so two calls at the same time never create two anonymous users.
export function ensureSession(): Promise<string> {
  if (!sessionPromise) {
    sessionPromise = (async () => {
      const supabase = getSupabase();
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) return data.session.user.id;
      const { data: signIn, error } = await supabase.auth.signInAnonymously();
      if (error) throw error;
      if (!signIn.user) throw new Error("Anonymous sign-in returned no user");
      return signIn.user.id;
    })().catch((e) => {
      sessionPromise = null; // let "حاول تاني" start over
      throw e;
    });
  }
  return sessionPromise;
}

// RLS returns only this user's rows; sorting by time happens in the UI.
export async function listExams(): Promise<Exam[]> {
  const { data, error } = await getSupabase().from("exams").select(COLUMNS);
  if (error) throw error;
  return data ?? [];
}

// Insert one exam for this user. RLS rejects any other user_id.
export async function addExam(userId: string, subject: string, examAt: string): Promise<Exam> {
  const { data, error } = await getSupabase()
    .from("exams")
    .insert({ user_id: userId, subject, exam_at: examAt })
    .select(COLUMNS)
    .single();
  if (error) throw error;
  return data;
}

// Thrown when RLS refuses an edit: the exam already started (or isn't this user's).
export class ExamLockedError extends Error {}

// Edit the subject and/or time of an upcoming exam. RLS allows it only for this user's exams that haven't started yet.
export async function updateExam(id: string, subject: string, examAt: string): Promise<Exam> {
  const { data, error } = await getSupabase().from("exams").update({ subject, exam_at: examAt }).eq("id", id).select(COLUMNS);
  if (error) throw error;
  if (!data || data.length === 0) throw new ExamLockedError(`Exam ${id} was not updated (already started, or not this user's)`);
  return data[0];
}

// Delete one exam. RLS only lets a student delete their own, so 0 rows means "not yours" or "already gone".
export async function deleteExam(id: string): Promise<void> {
  const { error, count } = await getSupabase().from("exams").delete({ count: "exact" }).eq("id", id);
  if (error) throw error;
  if (count === 0) throw new Error(`Exam ${id} was not deleted (not found, or not this user's)`);
}

// User-facing error text (Egyptian Arabic). The real error goes to the console.
export function friendlyError(e: unknown): string {
  console.error(e);
  if (typeof navigator !== "undefined" && !navigator.onLine) return "النت فاصل. اتأكد إنك متوصل وحاول تاني";
  return "حصلت مشكلة، حاول تاني";
}

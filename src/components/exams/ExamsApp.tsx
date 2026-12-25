"use client";

import { useEffect, useState } from "react";
import { ensureSession, friendlyError, listExams } from "@/lib/exams";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { Exam } from "@/lib/types";
import { ExamForm } from "./ExamForm";
import { DeleteExamDialog } from "./DeleteExamDialog";
import { ExamList } from "./ExamList";
import { EmptyState } from "./EmptyState";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; userId: string; exams: Exam[] };

export function ExamsApp() {
  const [state, setState] = useState<State>(
    isSupabaseConfigured ? { status: "loading" } : { status: "error", message: "الإعدادات ناقصة: ضيف مفاتيح Supabase في ملف .env.local" },
  );
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Exam | null>(null);
  const [toDelete, setToDelete] = useState<Exam | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Bumped by "حاول تاني" to run the load effect again.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;
    (async () => {
      try {
        const userId = await ensureSession();
        const exams = await listExams();
        if (!cancelled) setState({ status: "ready", userId, exams });
      } catch (e) {
        if (!cancelled) setState({ status: "error", message: friendlyError(e) });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  // The success message hides itself after 3 seconds.
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((n) => n + 1);
  }

  function onAdded(exam: Exam) {
    setState((s) => (s.status === "ready" ? { ...s, exams: [...s.exams, exam] } : s));
    setAdding(false);
    setToast("الامتحان اتضاف بنجاح");
  }

  function onEdited(exam: Exam) {
    setState((s) => (s.status === "ready" ? { ...s, exams: s.exams.map((e) => (e.id === exam.id ? exam : e)) } : s));
    setEditing(null);
    setToast("الامتحان اتعدّل");
  }

  function onDeleted(id: string) {
    setState((s) => (s.status === "ready" ? { ...s, exams: s.exams.filter((e) => e.id !== id) } : s));
    setToDelete(null);
  }

  if (state.status === "loading") return <Loading />;

  if (state.status === "error") {
    return (
      <div role="alert" className="flex flex-col items-center gap-4 rounded-2xl bg-card px-6 py-10 text-center">
        <p className="font-medium">{state.message}</p>
        {isSupabaseConfigured && (
          <button onClick={retry} className="min-h-11 rounded-xl bg-card-2 px-5 font-medium hover:bg-line">
            حاول تاني
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      {state.exams.length === 0 ? (
        <EmptyState onAdd={() => setAdding(true)} />
      ) : (
        <ExamList
          exams={state.exams}
          onEdit={setEditing}
          onDelete={setToDelete}
          action={
            <button
              onClick={() => setAdding(true)}
              className="min-h-12 w-full rounded-xl bg-accent px-5 font-bold text-white hover:bg-accent/90 sm:w-auto sm:self-start"
            >
              + ضيف امتحان
            </button>
          }
        />
      )}

      {adding && <ExamForm userId={state.userId} onSaved={onAdded} onCancel={() => setAdding(false)} />}
      {editing && <ExamForm userId={state.userId} exam={editing} onSaved={onEdited} onCancel={() => setEditing(null)} />}
      {toDelete && <DeleteExamDialog exam={toDelete} onDeleted={onDeleted} onCancel={() => setToDelete(null)} />}

      {toast && (
        <div role="status" className="fixed inset-x-4 bottom-6 z-40 mx-auto max-w-sm rounded-xl bg-done px-4 py-3 text-center font-medium text-background shadow-lg">
          {toast}
        </div>
      )}
    </>
  );
}

function Loading() {
  return (
    <div className="flex flex-col gap-3" aria-busy="true" aria-label="بنحمّل امتحاناتك">
      {[0, 1].map((i) => (
        <div key={i} className="h-28 animate-pulse rounded-2xl bg-card" />
      ))}
    </div>
  );
}

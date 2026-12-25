"use client";

import { useEffect, useState } from "react";
import { ensureSession, friendlyError, listExams } from "@/lib/exams";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { Exam } from "@/lib/types";
import { EmptyState } from "./EmptyState";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; exams: Exam[] };

export function ExamsApp() {
  const [state, setState] = useState<State>(
    isSupabaseConfigured ? { status: "loading" } : { status: "error", message: "الإعدادات ناقصة: ضيف مفاتيح Supabase في ملف .env.local" },
  );

  // Bumped by "حاول تاني" to run the load effect again.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;
    (async () => {
      try {
        await ensureSession();
        const exams = await listExams();
        if (!cancelled) setState({ status: "ready", exams });
      } catch (e) {
        if (!cancelled) setState({ status: "error", message: friendlyError(e) });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((n) => n + 1);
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

  if (state.exams.length === 0) return <EmptyState />;

  return (
    <ul className="flex flex-col gap-3">
      {state.exams.map((exam) => (
        <li key={exam.id} className="rounded-2xl bg-card p-4">
          {exam.subject}
        </li>
      ))}
    </ul>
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

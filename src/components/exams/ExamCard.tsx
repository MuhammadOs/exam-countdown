import { formatExamDate, timeLeft } from "@/lib/time";
import type { Exam } from "@/lib/types";
import { Countdown } from "./Countdown";

export function ExamCard({ exam, now, finished, nearest }: { exam: Exam; now: number; finished: boolean; nearest?: boolean }) {
  if (finished) {
    return (
      <article className="flex items-center justify-between gap-3 rounded-2xl bg-card/60 px-4 py-3">
        <div className="min-w-0">
          <h3 className="truncate font-medium text-muted line-through decoration-muted/50">{exam.subject}</h3>
          <p className="text-xs text-muted">{formatExamDate(exam.exam_at)}</p>
        </div>
        <span className="shrink-0 rounded-full bg-done/10 px-3 py-1 text-xs font-medium text-done">خلص الامتحان</span>
      </article>
    );
  }

  return (
    <article className={`flex flex-col gap-3 rounded-2xl border bg-card p-4 ${nearest ? "border-accent/60" : "border-transparent"}`}>
      <div className="min-w-0">
        <h3 className="truncate text-lg font-bold">{exam.subject}</h3>
        <p className="text-sm text-muted">{formatExamDate(exam.exam_at)}</p>
      </div>
      <Countdown left={timeLeft(exam.exam_at, now)} />
    </article>
  );
}

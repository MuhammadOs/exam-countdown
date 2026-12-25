import { formatExamDate, timeLeft } from "@/lib/time";
import type { Exam } from "@/lib/types";
import { Countdown } from "./Countdown";

type Props = { exam: Exam; now: number; finished: boolean; nearest?: boolean; onEdit: (exam: Exam) => void; onDelete: (exam: Exam) => void };

function DeleteButton({ exam, onDelete }: Pick<Props, "exam" | "onDelete">) {
  return (
    <button
      onClick={() => onDelete(exam)}
      aria-label={`حذف ${exam.subject}`}
      className="min-h-11 min-w-11 shrink-0 rounded-xl px-3 text-sm text-muted hover:bg-danger/10 hover:text-danger"
    >
      حذف
    </button>
  );
}

function EditButton({ exam, onEdit }: Pick<Props, "exam" | "onEdit">) {
  return (
    <button
      onClick={() => onEdit(exam)}
      aria-label={`تعديل ${exam.subject}`}
      className="min-h-11 min-w-11 shrink-0 rounded-xl px-3 text-sm text-muted hover:bg-accent/10 hover:text-accent-soft"
    >
      تعديل
    </button>
  );
}

export function ExamCard({ exam, now, finished, nearest, onEdit, onDelete }: Props) {
  if (finished) {
    return (
      <article className="flex items-center gap-3 rounded-2xl bg-card/60 py-2 pe-2 ps-4">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium text-muted line-through decoration-muted/50">{exam.subject}</h3>
          <p className="text-xs text-muted">{formatExamDate(exam.exam_at)}</p>
        </div>
        <span className="shrink-0 rounded-full bg-done/10 px-3 py-1 text-xs font-medium text-done">خلص الامتحان</span>
        <DeleteButton exam={exam} onDelete={onDelete} />
      </article>
    );
  }

  return (
    <article className={`flex flex-col gap-3 rounded-2xl border bg-card p-4 ${nearest ? "border-accent/60" : "border-transparent"}`}>
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-bold">{exam.subject}</h3>
          <p className="text-sm text-muted">{formatExamDate(exam.exam_at)}</p>
        </div>
        <div className="-me-2 -mt-1 flex shrink-0">
          <EditButton exam={exam} onEdit={onEdit} />
          <DeleteButton exam={exam} onDelete={onDelete} />
        </div>
      </div>
      <Countdown left={timeLeft(exam.exam_at, now)} />
    </article>
  );
}

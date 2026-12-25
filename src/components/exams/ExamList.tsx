"use client";

import type { ReactNode } from "react";
import { num, splitExams } from "@/lib/time";
import type { Exam } from "@/lib/types";
import { useNow } from "@/lib/useNow";
import { ExamCard } from "./ExamCard";

// Arabic counting: ١ امتحان واحد، ٢ امتحانين، ٣–١٠ امتحانات، ١١+ امتحان
function upcomingText(n: number) {
  if (n === 0) return "مفيش امتحانات جاية";
  if (n === 1) return "عندك امتحان واحد جاي";
  if (n === 2) return "عندك امتحانين جايين";
  return n <= 10 ? `عندك ${num(n)} امتحانات جاية` : `عندك ${num(n)} امتحان جاي`;
}
function finishedText(n: number) {
  if (n === 1) return "وامتحان واحد خلص";
  if (n === 2) return "وامتحانين خلصوا";
  return n <= 10 ? `و${num(n)} امتحانات خلصت` : `و${num(n)} امتحان خلص`;
}

// Only this part re-renders every second.
type Props = { exams: Exam[]; onEdit: (exam: Exam) => void; onDelete: (exam: Exam) => void; action: ReactNode };

export function ExamList({ exams, onEdit, onDelete, action }: Props) {
  const now = useNow();
  const { upcoming, finished } = splitExams(exams, now);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <p className="text-base">
          <span className="font-bold">{upcomingText(upcoming.length)}</span>
          {finished.length > 0 && <span className="text-muted"> {finishedText(finished.length)}</span>}
        </p>
        {action}
      </div>

      {upcoming.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-bold">الامتحانات الجاية</h2>
          <ul className="flex flex-col gap-3">
            {upcoming.map((exam, i) => (
              <li key={exam.id}>
                <ExamCard exam={exam} now={now} finished={false} nearest={i === 0} onEdit={onEdit} onDelete={onDelete} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {finished.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-muted">امتحانات خلصت</h2>
          <ul className="flex flex-col gap-2">
            {finished.map((exam) => (
              <li key={exam.id}>
                <ExamCard exam={exam} now={now} finished onEdit={onEdit} onDelete={onDelete} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

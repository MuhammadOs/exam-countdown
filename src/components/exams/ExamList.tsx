"use client";

import { splitExams } from "@/lib/time";
import type { Exam } from "@/lib/types";
import { useNow } from "@/lib/useNow";
import { ExamCard } from "./ExamCard";

// Only this part re-renders every second.
export function ExamList({ exams }: { exams: Exam[] }) {
  const now = useNow();
  const { upcoming, finished } = splitExams(exams, now);

  return (
    <div className="flex flex-col gap-8">
      {upcoming.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-bold">الامتحانات الجاية</h2>
          <ul className="flex flex-col gap-3">
            {upcoming.map((exam, i) => (
              <li key={exam.id}>
                <ExamCard exam={exam} now={now} finished={false} nearest={i === 0} />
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
                <ExamCard exam={exam} now={now} finished />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

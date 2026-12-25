"use client";

import { useState } from "react";
import { deleteExam, friendlyError } from "@/lib/exams";
import { formatExamDate } from "@/lib/time";
import type { Exam } from "@/lib/types";
import { Modal } from "@/components/ui/Modal";

export function DeleteExamDialog({ exam, onDeleted, onCancel }: { exam: Exam; onDeleted: (id: string) => void; onCancel: () => void }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    if (deleting) return;
    setDeleting(true);
    setError(null);
    try {
      await deleteExam(exam.id);
      onDeleted(exam.id);
    } catch (err) {
      setError(friendlyError(err)); // the exam stays in the list
      setDeleting(false);
    }
  }

  return (
    <Modal title="متأكد إنك عايز تحذف الامتحان ده؟" onClose={deleting ? () => {} : onCancel}>
      <div className="mb-5 rounded-xl bg-background px-4 py-3">
        <p className="font-bold">{exam.subject}</p>
        <p className="text-sm text-muted">{formatExamDate(exam.exam_at)}</p>
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={confirm}
          disabled={deleting}
          className="min-h-12 flex-1 rounded-xl bg-danger font-bold text-background hover:bg-danger/90 disabled:opacity-60"
        >
          {deleting ? "بنحذف..." : "أيوه، احذف"}
        </button>
        <button onClick={onCancel} disabled={deleting} className="min-h-12 flex-1 rounded-xl bg-card-2 font-medium hover:bg-line disabled:opacity-60">
          لأ، رجوع
        </button>
      </div>
    </Modal>
  );
}

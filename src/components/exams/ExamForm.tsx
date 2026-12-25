"use client";

import { useState, type FormEvent } from "react";
import { addExam, ExamLockedError, friendlyError, updateExam } from "@/lib/exams";
import { isoToLocalInputs, localDateTimeToIso } from "@/lib/time";
import type { Exam } from "@/lib/types";
import { Modal } from "@/components/ui/Modal";

const MAX_SUBJECT = 80;

const field = "min-h-12 w-full rounded-xl border border-line bg-background px-4 text-base outline-none focus:border-accent";

type Props = {
  userId: string;
  exam?: Exam; // given = edit this exam, missing = add a new one
  onSaved: (exam: Exam) => void;
  onCancel: () => void;
};

export function ExamForm({ userId, exam, onSaved, onCancel }: Props) {
  const editing = Boolean(exam);
  const initial = exam ? isoToLocalInputs(exam.exam_at) : { date: "", time: "" };
  const [subject, setSubject] = useState(exam?.subject ?? "");
  const [date, setDate] = useState(initial.date);
  const [time, setTime] = useState(initial.time);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (saving) return; // no double submit

    const name = subject.trim();
    if (!name) return setError("اكتب اسم المادة");
    if (name.length > MAX_SUBJECT) return setError("اسم المادة لازم يكون ٨٠ حرف أو أقل");
    if (!date) return setError("اختار تاريخ الامتحان");
    if (!time) return setError("اختار ميعاد الامتحان");
    const examAt = localDateTimeToIso(date, time);
    if (!examAt) return setError("التاريخ أو الميعاد مش مظبوط");

    setError(null);
    setSaving(true);
    try {
      onSaved(exam ? await updateExam(exam.id, name, examAt) : await addExam(userId, name, examAt));
    } catch (err) {
      // the form keeps what the student typed
      setError(err instanceof ExamLockedError ? "الامتحان ده بدأ خلاص، ومينفعش يتعدل" : friendlyError(err));
      setSaving(false);
    }
  }

  return (
    <Modal title={editing ? "عدّل الامتحان" : "ضيف امتحان"} onClose={saving ? () => {} : onCancel}>
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">اسم المادة</span>
          <input
            className={field}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="مثلاً: رياضة"
            maxLength={MAX_SUBJECT}
            autoFocus
            required
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">تاريخ الامتحان</span>
            <input type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} required />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">ميعاد الامتحان</span>
            <input type="time" className={field} value={time} onChange={(e) => setTime(e.target.value)} required />
          </label>
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </p>
        )}

        <div className="mt-1 flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="min-h-12 flex-1 rounded-xl bg-accent font-bold text-white hover:bg-accent/90 disabled:opacity-60"
          >
            {saving ? "بنحفظ..." : editing ? "حفظ التعديل" : "حفظ الامتحان"}
          </button>
          <button type="button" onClick={onCancel} disabled={saving} className="min-h-12 rounded-xl bg-card-2 px-5 font-medium hover:bg-line disabled:opacity-60">
            إلغاء
          </button>
        </div>
      </form>
    </Modal>
  );
}

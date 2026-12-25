// All date/time logic lives here (spec 5.2).

// "2026-01-10" + "09:30" from the native inputs → ISO timestamp, read in the device's own timezone.
// Built from numbers (not by gluing strings), so the calendar day never shifts.
export function localDateTimeToIso(date: string, time: string): string | null {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const t = /^(\d{2}):(\d{2})/.exec(time);
  if (!d || !t) return null;
  const [year, month, day, hour, minute] = [+d[1], +d[2], +d[3], +t[1], +t[2]];
  const value = new Date(year, month - 1, day, hour, minute, 0, 0);
  if (Number.isNaN(value.getTime()) || value.getMonth() !== month - 1 || value.getDate() !== day) return null;
  return value.toISOString();
}

export function isFinished(examAt: string, now: number): boolean {
  return Date.parse(examAt) <= now;
}

export type Remaining = { days: number; hours: number; minutes: number; seconds: number };

// Time left, worked out from the real timestamp every time (never a stored counter). Never negative.
export function timeLeft(examAt: string, now: number): Remaining {
  let s = Math.max(0, Math.floor((Date.parse(examAt) - now) / 1000));
  const days = Math.floor(s / 86400);
  s -= days * 86400;
  const hours = Math.floor(s / 3600);
  s -= hours * 3600;
  const minutes = Math.floor(s / 60);
  return { days, hours, minutes, seconds: s - minutes * 60 };
}

// Upcoming: nearest first. Finished: most recent first. Ties broken by created_at, then id, so the order never jumps.
export function splitExams<T extends { id: string; exam_at: string; created_at: string }>(exams: T[], now: number) {
  const byTime = (a: T, b: T) =>
    Date.parse(a.exam_at) - Date.parse(b.exam_at) || Date.parse(a.created_at) - Date.parse(b.created_at) || a.id.localeCompare(b.id);
  const upcoming = exams.filter((e) => !isFinished(e.exam_at, now)).sort(byTime);
  const finished = exams.filter((e) => isFinished(e.exam_at, now)).sort((a, b) => byTime(b, a));
  return { upcoming, finished };
}

// Arabic numerals and dates everywhere (spec: "Arabic labels and numerals consistently").
const twoDigits = new Intl.NumberFormat("ar-EG", { minimumIntegerDigits: 2, useGrouping: false });
const plain = new Intl.NumberFormat("ar-EG");
const dateFmt = new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long" });
const timeFmt = new Intl.DateTimeFormat("ar-EG", { hour: "numeric", minute: "2-digit" });

export const pad2 = (n: number) => twoDigits.format(n);
export const num = (n: number) => plain.format(n);
export function formatExamDate(examAt: string): string {
  const d = new Date(examAt);
  return `${dateFmt.format(d)} · ${timeFmt.format(d)}`;
}

// The reverse of localDateTimeToIso: a stored timestamp → values for the native date/time inputs, in device time.
export function isoToLocalInputs(examAt: string): { date: string; time: string } {
  const d = new Date(examAt);
  const p = (n: number) => String(n).padStart(2, "0");
  return { date: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`, time: `${p(d.getHours())}:${p(d.getMinutes())}` };
}

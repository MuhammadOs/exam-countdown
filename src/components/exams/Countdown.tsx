import { pad2, type Remaining } from "@/lib/time";

const UNITS: { key: keyof Remaining; label: string }[] = [
  { key: "days", label: "يوم" },
  { key: "hours", label: "ساعة" },
  { key: "minutes", label: "دقيقة" },
  { key: "seconds", label: "ثانية" },
];

export function Countdown({ left }: { left: Remaining }) {
  const spoken = UNITS.map((u) => `${left[u.key]} ${u.label}`).join("، ");
  return (
    <div className="grid grid-cols-4 gap-2" aria-label={`فاضل ${spoken}`} role="timer">
      {UNITS.map((u) => (
        <div key={u.key} className="flex flex-col items-center rounded-xl bg-background py-2.5">
          <span className="text-2xl font-bold tabular-nums leading-none text-foreground sm:text-3xl" aria-hidden>
            {pad2(left[u.key])}
          </span>
          <span className="mt-1.5 text-xs text-muted" aria-hidden>
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line bg-card px-6 py-12 text-center">
      <div className="grid size-14 place-items-center rounded-full bg-accent/15 text-3xl" aria-hidden>
        📚
      </div>
      <p className="text-lg font-bold">لسه مفيش امتحانات عندك</p>
      <p className="max-w-xs text-sm text-muted">ضيف أول امتحان وهنفكرك فاضل عليه قد إيه</p>
      <button onClick={onAdd} className="mt-2 min-h-12 rounded-xl bg-accent px-6 font-bold text-white hover:bg-accent/90">
        + ضيف أول امتحان
      </button>
    </div>
  );
}

export function Header() {
  return (
    <header className="flex items-center gap-3">
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-soft" aria-hidden>
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4.5" width="18" height="16" rx="3" />
          <path d="M3 9.5h18M8 2.5v4M16 2.5v4M12 13v3l2 1.5" />
        </svg>
      </div>
      <div>
        <h1 className="text-2xl font-bold leading-tight">امتحاناتي</h1>
        <p className="text-sm text-muted">كل امتحاناتك في مكان واحد</p>
      </div>
    </header>
  );
}

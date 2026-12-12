interface SectionIndexProps {
  number: string;
  label: string;
  dark?: boolean;
}

export function SectionIndex({ number, label, dark = false }: SectionIndexProps) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`font-mono-label text-[11px] font-medium ${
          dark ? 'text-[var(--dark-accent-ice)]' : 'text-[var(--accent-blue)]'
        }`}
      >
        {number}
      </span>
      <span
        className={`h-px w-6 ${
          dark ? 'bg-[var(--dark-border)]' : 'bg-[var(--border-strong)]'
        }`}
        aria-hidden="true"
      />
      <span
        className={`font-mono-label text-[11px] font-medium ${
          dark ? 'text-[var(--dark-text-muted)]' : 'text-[var(--text-muted)]'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

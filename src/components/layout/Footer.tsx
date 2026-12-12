import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-label text-[11px] font-medium text-[var(--text-primary)]">
            <span>PULKIT DADHICH.</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              /
            </span>
            <span className="text-[var(--text-secondary)]">JAIPUR, INDIA.</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              /
            </span>
            <span className="text-[var(--text-secondary)]">
              FULL-STACK DEVELOPER.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] font-medium text-[var(--text-secondary)]">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent-blue)]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent-blue)]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="transition-colors hover:text-[var(--accent-blue)]"
            >
              Email
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            © {year} Pulkit Dadhich. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

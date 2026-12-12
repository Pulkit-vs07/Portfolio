import { SKILL_GROUPS } from '../../data/skills';
import { Reveal } from '../animations/Reveal';
import { SectionIndex } from '../ui/SectionIndex';

export function SkillsSection() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionIndex number="03" label="TECHNICAL CAPABILITIES" />
          <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display max-w-2xl text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[44px]">
              TOOLS, TECHNOLOGIES &amp; SYSTEMS I WORK WITH.
            </h2>
            <p className="font-mono-label text-[11px] font-medium text-[var(--text-muted)]">
              CORE DEVELOPMENT VS. ADDITIONAL EXPOSURE
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.index} delay={idx * 0.04}>
              <div className="group flex h-full flex-col justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-label text-[11px] font-medium text-[var(--accent-blue)]">
                        {group.index}
                      </span>
                      <h3 className="font-mono-label text-[11.5px] font-medium text-[var(--text-primary)]">
                        {group.category}
                      </h3>
                    </div>

                    <span
                      className={`rounded-[4px] border px-2 py-0.5 font-mono-label text-[9px] font-medium ${
                        group.tier === 'core'
                          ? 'border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                          : 'border-[var(--accent-blue)]/30 bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]'
                      }`}
                    >
                      {group.tierLabel}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1 font-display text-[13.5px] font-medium text-[var(--text-primary)] transition-colors group-hover:border-[var(--border-strong)]"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            group.tier === 'core'
                              ? 'bg-[var(--text-primary)]/50'
                              : 'bg-[var(--accent-blue)]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

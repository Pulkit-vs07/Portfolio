import { JOURNEY_ENTRIES } from '../../data/experience';
import { Reveal } from '../animations/Reveal';
import { SectionIndex } from '../ui/SectionIndex';

export function JourneySection() {
  return (
    <section
      id="journey"
      tabIndex={-1}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionIndex number="04" label="JOURNEY & EDUCATION" />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Summary */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <h2 className="font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[42px]">
              WHERE THE JOURNEY IS TAKING ME.
            </h2>
            <div className="mt-6 space-y-2 border-l-2 border-[var(--accent-blue)] pl-4">
              <p className="font-mono-label text-[11px] font-medium text-[var(--text-secondary)]">
                BCA // JECRC UNIVERSITY, JAIPUR
              </p>
              <p className="font-mono-label text-[12px] font-medium text-[var(--accent-blue)]">
                Current CGPA: 7.96
              </p>
            </div>
          </Reveal>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-10 border-l border-[var(--border-strong)] pl-6 sm:pl-8">
              {JOURNEY_ENTRIES.map((entry, idx) => (
                <li key={entry.period} className="relative">
                  <Reveal delay={idx * 0.06}>
                    {/* Timeline Node */}
                    <span
                      className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-elevated)] bg-[var(--accent-blue)] sm:-left-[37px]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-label text-[12px] font-medium text-[var(--accent-blue)]">
                        {entry.period}
                      </span>
                      <span
                        className="text-[var(--border-strong)]"
                        aria-hidden="true"
                      >
                        /
                      </span>
                      <span className="font-mono-label text-[10.5px] text-[var(--text-muted)]">
                        {entry.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[22px]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                      {entry.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

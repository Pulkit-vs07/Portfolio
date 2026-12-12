import portraitImg from '../../assets/pulkit-portrait.webp';
import { PROFILE } from '../../data/profile';
import { Reveal } from '../animations/Reveal';
import { SectionIndex } from '../ui/SectionIndex';

export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionIndex number="01" label="INTRODUCTION" />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Portrait with Subtle 3D Layered Backing */}
          <Reveal delay={0.05} className="lg:col-span-4">
            <div className="group relative mx-auto max-w-[300px] lg:mx-0">
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 inset-0 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-sm">
                <img
                  src={portraitImg}
                  alt="Portrait of Pulkit Dadhich, Full-Stack Developer"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                  <span className="font-mono-label text-[10px] font-medium text-[var(--text-primary)]">
                    PULKIT DADHICH
                  </span>
                  <span className="font-mono-label text-[10px] text-[var(--accent-blue)]">
                    JAIPUR, IN
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Concise Bio & Academic Metadata */}
          <Reveal delay={0.1} className="lg:col-span-8">
            <h2 className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[44px]">
              {PROFILE.aboutHeading}
            </h2>

            <p className="mt-6 max-w-2xl text-[16px] leading-[1.7] text-[var(--text-secondary)] sm:text-[17px]">
              {PROFILE.aboutSummary}
            </p>

            {/* Compact 4-Cell Academic Grid */}
            <div className="mt-10 grid grid-cols-2 divide-y divide-[var(--border-hairline)] rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {PROFILE.education.map((item) => (
                <div key={item.label} className="px-4 py-4 sm:px-5 sm:py-5">
                  <p className="font-mono-label text-[10px] font-medium text-[var(--text-muted)]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-[15px] font-semibold leading-[1.3] text-[var(--text-primary)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../../data/profile';
import { HeroArtifact } from '../hero/HeroArtifact';

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const itemMotion = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <section
      id="top"
      tabIndex={-1}
      className="archive-grid-bg relative border-b border-[var(--border-hairline)] pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8 sm:pb-14">
        {/* Top Masthead Bar */}
        <motion.div
          {...itemMotion(0)}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4"
        >
          <span className="font-mono-label text-[11px] font-medium text-[var(--accent-blue)]">
            {PROFILE.heroLabel}
          </span>
          <span className="font-mono-label text-[11px] font-medium text-[var(--text-muted)]">
            {PROFILE.heroYear}
          </span>
        </motion.div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 items-center gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              {...itemMotion(0.05)}
              className="font-mono-label mb-4 text-[11px] font-medium text-[var(--text-secondary)]"
            >
              {PROFILE.role} / {PROFILE.locationShort}
            </motion.p>

            <motion.h1
              {...itemMotion(0.1)}
              className="font-display text-[44px] font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text-primary)] sm:text-[62px] lg:text-[76px]"
            >
              I BUILD.
              <br />
              THINGS THAT
              <br />
              <span className="text-[var(--accent-blue)]">ACTUALLY WORK.</span>
            </motion.h1>

            <motion.p
              {...itemMotion(0.18)}
              className="mt-6 max-w-lg text-[16px] leading-[1.6] text-[var(--text-secondary)] sm:text-[17px]"
            >
              {PROFILE.heroIntro}
            </motion.p>

            <motion.div
              {...itemMotion(0.24)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-[6px] bg-[var(--text-primary)] px-5 py-3 text-[13px] font-medium text-[var(--bg-primary)] transition-all duration-200 hover:-translate-y-px hover:bg-[var(--accent-blue)] active:translate-y-0"
              >
                <span>Explore Selected Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-[13px] font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-px hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] active:translate-y-0"
              >
                <span>Get in Touch</span>
              </a>
            </motion.div>
          </div>

          <motion.div {...itemMotion(0.18)} className="lg:col-span-5">
            <HeroArtifact />
          </motion.div>
        </div>

        {/* Bottom Identity Strip */}
        <motion.div
          {...itemMotion(0.3)}
          className="flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-mono-label text-[11px] font-medium text-[var(--text-primary)]">
              {PROFILE.name}
            </span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              /
            </span>
            <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
              {PROFILE.studentBadge}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 sm:justify-end">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--text-secondary)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-status)] opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-status)]" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <a
              href="#about"
              className="font-mono-label inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-blue)]"
            >
              <span>SCROLL</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

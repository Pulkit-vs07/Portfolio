import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scrollspy with IntersectionObserver fallback & aria-current synchronization
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-[19px] font-bold tracking-[-0.03em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
        >
          {PROFILE.brandWordmark}
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="archive-nav-links hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'true' : 'false'}
                className={`archive-nav-link relative py-1 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-[var(--accent-blue)] after:transition-transform after:duration-200 ${
                  isActive
                    ? 'target-current text-[var(--accent-blue)] after:scale-x-100'
                    : 'text-[var(--text-secondary)] after:scale-x-0 hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-px hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] active:translate-y-0"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 pb-6 pt-3 shadow-sm md:hidden"
          >
            <ul className="flex flex-col divide-y divide-[var(--border-hairline)]">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'true' : 'false'}
                      className={`flex items-center justify-between py-3.5 text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'text-[var(--accent-blue)]'
                          : 'text-[var(--text-primary)] hover:text-[var(--accent-blue)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-[6px] bg-[var(--text-primary)] px-4 py-3 text-[13px] font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-blue)]"
            >
              <span>Email Pulkit</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

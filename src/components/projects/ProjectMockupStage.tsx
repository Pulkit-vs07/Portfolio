import { useState, type PointerEvent } from 'react';
import { useReducedMotion } from 'motion/react';
import type { ProjectScreen } from '../../types/portfolio';

interface ProjectMockupStageProps {
  screens: ProjectScreen[];
  projectTitle: string;
  theme: 'dark' | 'light';
  accentColor: 'ice' | 'emerald';
}

export function ProjectMockupStage({
  screens,
  projectTitle,
  theme,
  accentColor,
}: ProjectMockupStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const activeScreen = screens[activeIndex] ?? screens[0];
  const nextScreen = screens[(activeIndex + 1) % screens.length] ?? screens[0];

  const isDarkUi = theme === 'dark';
  const accentText =
    accentColor === 'ice'
      ? 'text-[var(--dark-accent-ice)]'
      : 'text-[var(--dark-accent-emerald)]';
  const accentActivePill =
    accentColor === 'ice'
      ? 'border-[var(--dark-accent-ice)]/60 bg-[var(--dark-accent-ice)]/15 text-[var(--dark-text)]'
      : 'border-[var(--dark-accent-emerald)]/60 bg-[var(--dark-accent-emerald)]/15 text-[var(--dark-text)]';

  // Parallax depth applied only to the backing layer, keeping the primary UI screenshot 100% crisp and unblurred
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setOffset({ x, y });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-5">
      {/* Screen Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={`${projectTitle} interface views`}
        >
          {screens.map((screen, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-[6px] border px-3 py-1.5 font-mono-label text-[10.5px] font-medium transition-all duration-200 ${
                  isActive
                    ? accentActivePill
                    : 'border-[var(--dark-border)] bg-[var(--dark-surface)] text-[var(--dark-text-muted)] hover:border-white/25 hover:text-[var(--dark-text)]'
                }`}
              >
                0{idx + 1} / {screen.label}
              </button>
            );
          })}
        </div>

        <span className={`font-mono text-[11px] ${accentText}`}>
          {activeScreen.caption}
        </span>
      </div>

      {/* Crisp Layered Browser Mockup Stage (capped at <= 920px so 1024x576 assets are never stretched) */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mx-auto max-w-[920px] py-2 sm:py-4"
      >
        {/* Background Depth Layer with Subtle Parallax */}
        {screens.length > 1 && (
          <div
            className="pointer-events-none absolute inset-0 hidden rounded-[10px] border border-[var(--dark-border)] bg-[var(--dark-surface)] opacity-50 transition-transform duration-300 ease-out sm:block"
            style={{
              transform: prefersReduced
                ? 'translate(14px, -12px)'
                : `translate(${14 - offset.x}px, ${-12 - offset.y}px)`,
            }}
            aria-hidden="true"
          >
            <img
              src={nextScreen.src}
              alt=""
              className="h-full w-full rounded-[10px] object-cover object-top opacity-15"
            />
          </div>
        )}

        {/* Primary Framed Browser Window — zero 3D rotation on the raster image so text stays pixel-sharp */}
        <div
          className={`relative overflow-hidden rounded-[10px] border shadow-[0_28px_60px_rgba(0,0,0,0.5)] ${
            isDarkUi
              ? 'border-white/15 bg-[#0E111A]'
              : 'border-white/25 bg-[#F7F5F0]'
          }`}
        >
          {/* Minimal Browser Top Chrome */}
          <div
            className={`flex items-center justify-between border-b px-4 py-2.5 ${
              isDarkUi
                ? 'border-white/10 bg-[#141824] text-[#9CA3AF]'
                : 'border-black/10 bg-[#EAE6DC] text-[#525866]'
            }`}
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-current opacity-35" />
              <span className="h-2.5 w-2.5 rounded-full bg-current opacity-35" />
              <span className="h-2.5 w-2.5 rounded-full bg-current opacity-35" />
            </div>
            <span className="font-mono text-[10.5px] tracking-[0.04em] opacity-80">
              {projectTitle.toLowerCase()} // {activeScreen.label.toLowerCase()}
            </span>
            <span className="font-mono-label text-[9px] opacity-60">
              {activeIndex + 1}/{screens.length}
            </span>
          </div>

          {/* Real Application Screenshot */}
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <img
              key={activeScreen.id}
              src={activeScreen.src}
              alt={activeScreen.alt}
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

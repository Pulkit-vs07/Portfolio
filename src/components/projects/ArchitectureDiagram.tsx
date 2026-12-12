import { useState } from 'react';
import { ArrowDown, ArrowRight, Cpu } from 'lucide-react';
import type { ArchitectureStage } from '../../types/portfolio';

interface ArchitectureDiagramProps {
  stages: ArchitectureStage[];
  accentColor: 'ice' | 'emerald';
}

export function ArchitectureDiagram({
  stages,
  accentColor,
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(stages[0]?.id ?? '');
  const activeStage = stages.find((s) => s.id === selectedId) ?? stages[0];

  const accentText =
    accentColor === 'ice'
      ? 'text-[var(--dark-accent-ice)]'
      : 'text-[var(--dark-accent-emerald)]';

  const accentBorder =
    accentColor === 'ice'
      ? 'border-[var(--dark-accent-ice)]/50 bg-[var(--dark-accent-ice)]/10'
      : 'border-[var(--dark-accent-emerald)]/50 bg-[var(--dark-accent-emerald)]/10';

  return (
    <div className="rounded-[8px] border border-[var(--dark-border)] bg-[var(--dark-surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dark-border)] pb-3.5">
        <div className="flex items-center gap-2">
          <Cpu className={`h-4 w-4 ${accentText}`} aria-hidden="true" />
          <span className={`font-mono-label text-[11px] font-medium ${accentText}`}>
            DATA &amp; EXECUTION FLOW
          </span>
        </div>
        <span className="font-mono-label text-[10px] text-[var(--dark-text-muted)]">
          CLICK ANY NODE
        </span>
      </div>

      {/* Stage Flow Nodes */}
      <div
        className="mt-5 flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-center"
        role="tablist"
        aria-label="System architecture stages"
      >
        {stages.map((stage, index) => {
          const isSelected = stage.id === activeStage?.id;
          return (
            <div
              key={stage.id}
              className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(stage.id)}
                className={`flex items-center justify-between gap-2 rounded-[6px] border px-3 py-2 text-left transition-all duration-200 focus-visible:outline-2 ${
                  isSelected
                    ? `${accentBorder} text-[var(--dark-text)]`
                    : 'border-[var(--dark-border)] bg-[var(--dark-surface-elevated)]/60 text-[var(--dark-text-secondary)] hover:border-white/30 hover:text-[var(--dark-text)]'
                }`}
              >
                <span className="font-mono-label text-[10px] text-[var(--dark-text-muted)]">
                  0{index + 1}
                </span>
                <span className="font-mono-label text-[10.5px] font-medium tracking-[0.06em]">
                  {stage.label}
                </span>
              </button>

              {index < stages.length - 1 && (
                <span
                  className="flex items-center justify-center text-[var(--dark-text-muted)]"
                  aria-hidden="true"
                >
                  <ArrowDown className="h-3.5 w-3.5 lg:hidden" />
                  <ArrowRight className="hidden h-3.5 w-3.5 lg:block" />
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Stage Inspector */}
      {activeStage && (
        <div
          role="tabpanel"
          className="mt-5 flex flex-col justify-between gap-4 rounded-[6px] border border-[var(--dark-border)] bg-[var(--dark-bg)]/80 p-4 sm:flex-row sm:items-center"
        >
          <div>
            <p className={`font-mono-label text-[10px] font-medium ${accentText}`}>
              {activeStage.label}
            </p>
            <p className="mt-1 text-[14px] leading-[1.6] text-[var(--dark-text-secondary)]">
              {activeStage.detail}
            </p>
          </div>
          <div className="shrink-0 rounded-[6px] border border-[var(--dark-border)] bg-[var(--dark-surface)] px-3.5 py-2">
            <p className="font-mono-label text-[9px] text-[var(--dark-text-muted)]">
              STACK
            </p>
            <p className="mt-0.5 font-mono text-[12px] font-medium text-[var(--dark-text)]">
              {activeStage.tech}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

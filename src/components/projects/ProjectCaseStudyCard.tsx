import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers, Cpu } from 'lucide-react';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { Reveal } from '../animations/Reveal';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ProjectMockupStage } from './ProjectMockupStage';

interface ProjectCaseStudyCardProps {
  project: ProjectCaseStudy;
}

export function ProjectCaseStudyCard({ project }: ProjectCaseStudyCardProps) {
  const [activePanel, setActivePanel] = useState<'architecture' | 'specs'>(
    'architecture'
  );

  const accentText =
    project.accentColor === 'ice'
      ? 'text-[var(--dark-accent-ice)]'
      : 'text-[var(--dark-accent-emerald)]';

  return (
    <article className="border-t border-[var(--dark-border)] pt-14 sm:pt-18">
      <Reveal>
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className={`font-mono-label text-[11px] font-medium ${accentText}`}>
              PROJECT {project.number}
            </span>
            <span className="text-[var(--dark-text-muted)]" aria-hidden="true">
              /
            </span>
            <span className="font-mono-label text-[11px] text-[var(--dark-text-muted)]">
              {project.category}
            </span>
          </div>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-[6px] border border-[var(--dark-border)] bg-[var(--dark-surface)] px-3.5 py-2 font-mono-label text-[11px] font-medium text-[var(--dark-text)] transition-all duration-200 hover:-translate-y-px hover:border-white/30 hover:text-[var(--dark-accent-ice)]"
          >
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GITHUB REPO</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Concise Header & Problem-Solution Split */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-[38px] font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--dark-text)] sm:text-[50px]">
              {project.title}
            </h3>
            <p className={`mt-2 text-[15px] font-medium ${accentText}`}>
              {project.subtitle}
            </p>

            {/* Clean Stack Badges */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[5px] border border-[var(--dark-border)] bg-[var(--dark-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--dark-text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <p className="text-[16px] leading-[1.65] text-[var(--dark-text)] sm:text-[17px]">
              {project.summary}
            </p>
            <p className="border-l-2 border-[var(--dark-border)] pl-4 text-[14px] leading-[1.6] text-[var(--dark-text-muted)]">
              {project.problem}
            </p>
          </div>
        </div>
      </Reveal>

      {/* Layered 3D Browser Mockup with Real Screenshots */}
      <Reveal delay={0.06} className="mt-10">
        <ProjectMockupStage
          screens={project.screens}
          projectTitle={project.title}
          theme={project.theme}
          accentColor={project.accentColor}
        />
      </Reveal>

      {/* Progressive Disclosure: Architecture Diagram OR Engineering Specs */}
      <Reveal delay={0.1} className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-[6px] border border-[var(--dark-border)] bg-[var(--dark-surface)] p-1">
            <button
              type="button"
              onClick={() => setActivePanel('architecture')}
              className={`inline-flex items-center gap-2 rounded-[4px] px-3.5 py-1.5 font-mono-label text-[10.5px] font-medium transition-colors ${
                activePanel === 'architecture'
                  ? 'bg-[var(--dark-surface-elevated)] text-[var(--dark-text)]'
                  : 'text-[var(--dark-text-muted)] hover:text-[var(--dark-text)]'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SYSTEM ARCHITECTURE</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePanel('specs')}
              className={`inline-flex items-center gap-2 rounded-[4px] px-3.5 py-1.5 font-mono-label text-[10.5px] font-medium transition-colors ${
                activePanel === 'specs'
                  ? 'bg-[var(--dark-surface-elevated)] text-[var(--dark-text)]'
                  : 'text-[var(--dark-text-muted)] hover:text-[var(--dark-text)]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ENGINEERING DETAILS ({project.highlights.length})</span>
            </button>
          </div>
        </div>

        {activePanel === 'architecture' ? (
          <ArchitectureDiagram
            stages={project.architecture}
            accentColor={project.accentColor}
          />
        ) : (
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[8px] border border-[var(--dark-border)] bg-[var(--dark-border)] sm:grid-cols-2 lg:grid-cols-3">
            {project.highlights.map((item) => (
              <div
                key={item.title}
                className="bg-[var(--dark-surface)] p-5 transition-colors duration-200 hover:bg-[var(--dark-surface-elevated)]"
              >
                <h4 className={`font-mono-label text-[11px] font-medium ${accentText}`}>
                  {item.title}
                </h4>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--dark-text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </article>
  );
}

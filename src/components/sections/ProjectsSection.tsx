import { PROJECTS } from '../../data/projects';
import { Reveal } from '../animations/Reveal';
import { SectionIndex } from '../ui/SectionIndex';
import { ProjectCaseStudyCard } from '../projects/ProjectCaseStudyCard';

export function ProjectsSection() {
  return (
    <section
      id="work"
      tabIndex={-1}
      className="dark-grid-bg bg-[var(--dark-bg)] py-20 text-[var(--dark-text)] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionIndex number="02" label="SELECTED WORK" dark />
          <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--dark-text)] sm:text-[48px]">
              Built to solve.
            </h2>
            <p className="font-mono-label text-[11px] font-medium text-[var(--dark-text-muted)]">
              TWO CASE STUDIES // VERIFIED IMPLEMENTATIONS
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-24">
          {PROJECTS.map((project) => (
            <ProjectCaseStudyCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

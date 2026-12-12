export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ArchitectureStage {
  id: string;
  label: string;
  detail: string;
  tech: string;
}

export interface TechnicalHighlight {
  title: string;
  description: string;
}

export interface ProjectScreen {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export interface ProjectCaseStudy {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  category: string;
  accentColor: 'ice' | 'emerald';
  theme: 'dark' | 'light';
  summary: string;
  problem: string;
  repoUrl: string;
  liveUrl?: string;
  stack: string[];
  screens: ProjectScreen[];
  highlights: TechnicalHighlight[];
  architecture: ArchitectureStage[];
}

export interface SkillGroup {
  index: string;
  category: string;
  tier: 'core' | 'exposure';
  tierLabel: string;
  items: string[];
}

export interface JourneyEntry {
  period: string;
  title: string;
  description: string;
  tag: string;
}

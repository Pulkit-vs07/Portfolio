import type { SkillGroup } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'FRONTEND',
    tier: 'core',
    tierLabel: 'CORE STACK',
    items: ['JavaScript', 'TypeScript', 'React.js', 'HTML', 'CSS'],
  },
  {
    index: '02',
    category: 'BACKEND & PROGRAMMING',
    tier: 'core',
    tierLabel: 'CORE STACK',
    items: ['Python', 'Java', 'C++'],
  },
  {
    index: '03',
    category: 'DATABASES',
    tier: 'core',
    tierLabel: 'CORE STACK',
    items: ['MongoDB', 'MySQL'],
  },
  {
    index: '04',
    category: 'TOOLS & VERSION CONTROL',
    tier: 'core',
    tierLabel: 'WORKFLOW',
    items: ['Git', 'GitHub'],
  },
  {
    index: '05',
    category: 'APIs & DEVELOPMENT CONCEPTS',
    tier: 'exposure',
    tierLabel: 'CONCEPTS & EXPOSURE',
    items: ['API Integration', 'Prompt Engineering', 'Generative AI'],
  },
];

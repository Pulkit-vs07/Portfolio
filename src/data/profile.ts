import type { NavItem } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE = {
  brandWordmark: 'PULKIT.',
  name: 'Pulkit Dadhich',
  role: 'Full-Stack Developer',
  supportingHeadline:
    'Building modern web applications with an interest in Generative AI.',
  heroLabel: 'THE DIGITAL ARCHIVE',
  heroYear: 'PORTFOLIO / 2026',
  heroIntro:
    'Computer Applications student crafting functional web products — from responsive React interfaces to FastAPI & database-backed systems.',
  locationShort: 'Jaipur, India',
  locationFull: 'Jaipur, Rajasthan, India',
  studentBadge: 'BCA (AI & ML) / 2027',
  availability: 'Open to Internship Opportunities',
  aboutHeading: 'CURIOUS ABOUT HOW THINGS WORK. DRIVEN TO BUILD THEM BETTER.',
  aboutSummary:
    "I'm Pulkit Dadhich, a BCA (Artificial Intelligence & Machine Learning) student at JECRC University, Jaipur. I focus on Full-Stack Web Development — designing clean frontend interfaces, building structured REST APIs, modeling databases, and integrating practical Generative AI workflows.",
  education: [
    { label: 'DEGREE', value: 'BCA — AI & ML' },
    { label: 'INSTITUTION', value: 'JECRC University, Jaipur' },
    { label: 'CGPA', value: '7.96' },
    { label: 'GRADUATION', value: '2027 (Expected)' },
  ],
  contact: {
    heading: "LET'S BUILD SOMETHING REAL.",
    description:
      'Open to Full-Stack Web Development internships and engineering teams where I can contribute, learn, and ship reliable software.',
    email: 'pulkitdadhichjob@gmail.com',
    phone: '+91-6376245400',
    github: 'https://github.com/Pulkit-vs07',
    linkedin: 'https://linkedin.com/in/pulkit-dadhich-300a8831b',
    resumePath: '/Pulkit_Dadhich_Resume.pdf',
  },
} as const;

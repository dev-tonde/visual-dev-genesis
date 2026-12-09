import { getSectionHref } from '@/hooks/useSectionNavigation';

export const SECTION_LABELS = {
  about: 'Skills & Expertise',
  experience: 'Experience',
  projects: 'Selected Work',
  certifications: 'Certifications & Education',
  contact: 'Work with me',
} as const;

export const NAVIGATION_LINKS = [
  ...Object.entries(SECTION_LABELS)
    .filter(([id]) => id !== 'contact')
    .map(([id, label]) => ({ to: getSectionHref(id), label })),
  { to: '/games', label: 'Demos' },
];

// Professional experience, kept in sync with the downloadable CV.
export interface ExperienceEntry {
  company: string;
  title: string;
  period: string;
  summary: string;
  highlights: readonly string[];
}

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    company: 'Retail Capital (TymeBank)',
    title: 'Senior Front-End Developer',
    period: 'Jul 2021 – Present',
    summary:
      'Build and maintain customer-facing web apps with React, Next.js, and TypeScript, using server-side rendering and static generation. Integrate the UI with REST and GraphQL services.',
    highlights: [
      'Manage six direct reports and build customer-facing web applications across the company’s fintech client portfolio.',
      'Improved load times by 40%+ through code-splitting, lazy loading, and Lighthouse analysis',
      'Build responsive interfaces to WCAG 2.1 and test across browsers',
      'Build reusable UI with Tailwind CSS and Storybook, and run Jest, React Testing Library, and Cypress tests in GitHub Actions',
    ],
  },
  {
    company: 'Bet.co.za',
    title: 'Front-End Developer',
    period: 'Sep 2019 – Jun 2021',
    summary:
      'Reworked betting platform interfaces with React and TypeScript and connected them to internal REST APIs.',
    highlights: [
      'Owned the WordPress theme project for central.bet.co.za from start to finish, including development and maintenance.',
      'Served as the sole front-end developer for the Bet.co.za app, responsible for building its user interface.',
      'Optimised mobile-first blog templates for search and page speed',
      'Instrumented analytics, supported A/B tests, and built cross-browser UI features for a high-traffic platform',
    ],
  },
  {
    company: 'Webaholics Digital Agency',
    title: 'Front-End Developer Intern',
    period: 'Sep 2017 – Aug 2019',
    summary:
      'Delivered pixel-perfect, responsive marketing sites and landing pages for clients across industries.',
    highlights: [
      'Built and customised WordPress themes/plugins with PHP, JavaScript, CSS/SASS, and Bootstrap',
      'Contributed to Drupal 8/9 theming with Twig templates and theme preprocessing',
      'Git-based workflows, translating wireframes into functional, performant interfaces',
    ],
  },
] as const;

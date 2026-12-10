import { PROFILE } from './profile';

export const CHECKOUT_EXPIRY_SOURCE =
  'https://github.com/dev-tonde/hosted-payment-page/blob/4c275a814c2cca8c329da8f2ae1e4147652deaf3/src/pages/payin/%5Buuid%5D/pay.tsx#L25-L69';
export const ACCESSIBILITY_EVIDENCE = `${PROFILE.portfolioRepoUrl}/pull/31`;
export const FIRST_LOAD_EVIDENCE = `${PROFILE.portfolioRepoUrl}/pull/32`;

export interface ProjectCaseStudy {
  slug: string;
  repoName: string;
  projectName: string;
  category: string;
  overview: string;
  findings: readonly string[];
  stack: readonly string[];
  repoUrl: string;
  liveUrl?: string;
  evidence?: { label: string; href: string };
}

export const PROJECT_CASE_STUDIES: readonly ProjectCaseStudy[] = [
  {
    slug: 'hosted-payment-page',
    repoName: 'hosted-payment-page',
    projectName: 'Hosted Payment Page',
    category: 'Checkout prototype',
    overview:
      'A Next.js and TypeScript prototype for a hosted crypto checkout using a sandbox API.',
    findings: [
      'The payment view redirects to “Payment Details Expired” if the API reports an expired payment or the countdown reaches zero. That gives visitors a clear explanation when the payment instructions are no longer current.',
    ],
    stack: ['Next.js', 'React', 'TypeScript'],
    repoUrl: 'https://github.com/dev-tonde/hosted-payment-page',
    evidence: { label: 'Inspect checkout expiry logic', href: CHECKOUT_EXPIRY_SOURCE },
  },
  {
    slug: 'waumbe-community-connect',
    repoName: 'waumbe-community-connect',
    projectName: 'Waumbe Community Connect',
    category: 'Live client delivery',
    overview:
      'A public website for Waumbe Youth Development, built with React, TypeScript and Vite.',
    findings: [
      'Visitors can learn about the organisation and find ways to get involved on the live site. The public repository shows how those pages are built.',
    ],
    stack: ['React', 'TypeScript', 'Vite'],
    repoUrl: 'https://github.com/dev-tonde/waumbe-community-connect',
    liveUrl: 'https://waumbe.org.za',
    evidence: {
      label: 'Inspect the volunteer page source',
      href: 'https://github.com/dev-tonde/waumbe-community-connect/blob/3b3a290dbb49ee66babd84e2c6cfe65e4ef5ba08/src/pages/Volunteer.tsx#L128-L152',
    },
  },
  {
    slug: 'visual-dev-genesis',
    repoName: 'visual-dev-genesis',
    projectName: 'Visual Dev Genesis',
    category: 'First-load investigation',
    overview: 'How this portfolio made its hero and selected work readable before JavaScript runs.',
    findings: [
      'Codex tested a static HTML shell that React replaced during startup. In one exploratory mobile run it painted at 0.77 s, but LCP reached 2.62 s, above the 2.14 s baseline median. Codex discarded that approach.',
      'Codex then rendered the homepage at build time and hydrated it in place. Chromium checks held back the entry script and verified that the same hero node stayed in the same position after hydration in light and dark themes. Selected Work remained readable with JavaScript disabled.',
      'Three cold local mobile Lighthouse runs per revision put median LCP at 2.14 s → 0.76 s and median CLS at 0.0016 → 0.0016.',
    ],
    stack: ['React', 'Vite', 'Lighthouse', 'Chromium'],
    repoUrl: PROFILE.portfolioRepoUrl,
    liveUrl: 'https://iamtonde.co.za',
    evidence: { label: 'Read the full first-load evidence', href: FIRST_LOAD_EVIDENCE },
  },
] as const;

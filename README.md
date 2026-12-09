# Tonderai Matanga Portfolio

Portfolio of Tonderai Matanga — Senior Front-End Developer & Team Lead (React, TypeScript, Next.js, WordPress, Drupal). Live at [iamtonde.co.za](https://iamtonde.co.za).

Built with React, TypeScript, Vite, Tailwind, and the GitHub API. No database, no auth, no analytics, no cookie banner.

## Requirements

- Node.js 18+
- npm 10+

With no environment variables, the portfolio offers WhatsApp and direct email for enquiries.

## Local Setup

1. Clone the repository and enter the project folder.

```bash
git clone <repo-url>
cd visual-dev-genesis
```

2. Install dependencies.

```bash
npm install
```

3. Optionally create an `.env.local` file to override the WhatsApp number or run in email-only mode.

4. Start the development server.

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Enquiries and selected work

The WhatsApp form defaults to the confirmed public number in `src/config/profile.ts`. An explicit `VITE_WHATSAPP_NUMBER` overrides it. Set the variable to an empty string for email-only mode. The form creates an editable draft and opens WhatsApp, where the visitor can choose to send it. Direct email uses a `mailto:` link. The existing `/api/contact` endpoint remains independent of the site enquiry flow.

The live repository showcase uses the case studies in `src/config/projectCaseStudies.ts` as its allowlist. Add only approved public projects and demo URLs there.

## Validation Commands

Run these before shipping changes:

```bash
npm run type-check
npm run lint
npm run test
npm run build
```

## Available Scripts

```bash
npm run dev         # Start the Vite dev server
npm run build       # Build the production bundle
npm run build:dev   # Build using Vite's development mode
npm run type-check  # Run TypeScript without emitting files
npm run lint        # Run ESLint
npm run test        # Run the Vitest suite once
npm run preview     # Preview the built app locally
```

## QA Coverage

The current tests focus on user-facing risk rather than broad coverage:

- WhatsApp draft text and destination, required fields, and email fallback
- Section navigation from `/` and from routed pages like `/games`
- Projects loading, GitHub failure, filter-empty, and verified-link states

These tests do not require live network access.

## Troubleshooting

### The projects section shows an unavailable state

The GitHub integration is intentionally honest. Common causes:

- GitHub is rate-limiting unauthenticated requests
- the network request failed

### The enquiry section only offers email

Check whether the build overrides the default number with a blank or invalid `VITE_WHATSAPP_NUMBER`. A valid override contains international digits without a plus sign or spaces.

### I want a clean install

Use `npm ci` when you want a lockfile-accurate install from scratch. Use `npm install` when updating dependencies locally.

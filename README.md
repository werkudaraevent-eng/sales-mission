# Sales Mission

Standalone Next.js shell for Sales Mission. Project owns mission scheduling, field results, reporting, dynamic mission types, and operational settings. LeadEngine remains separate and is not modified by this repository.

## Scope

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4
- Responsive application shell with sidebar navigation
- Tenant switcher placeholder for shared tenant context
- Supabase browser/server client and session middleware scaffold
- Protected dashboard route with Microsoft Entra OAuth login
- Placeholder dashboard only; no mission domain implementation yet

## Prerequisites

- Node.js 20+
- npm
- Separate Supabase project for Sales Mission

## Setup

```text
copy .env.example .env.local
npm install
npm run dev
```

Add real values to `.env.local` locally. Never commit secrets.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

`SUPABASE_SERVICE_ROLE_KEY` is optional and server-only. Never prefix it with `NEXT_PUBLIC_`, expose it to Client Components, or commit it. Sales Mission must not use LeadEngine's service-role key.

## Shared auth status

LeadEngine is the source of truth for identity and tenant membership. Both apps may use the same Microsoft Entra App Registration, but each keeps its own Supabase project, users, and session cookies. This app uses Azure OAuth through its own Supabase project and keeps a server-only adapter ready for the future `GET /api/v1/tenant-memberships` contract.

Local development uses port `3001` when LeadEngine already occupies `3000`:

```text
npm run dev -- -p 3001
```

Supabase Sales Mission URL Configuration must allow:

```text
http://localhost:3001/auth/callback
```

Azure provider callback in Entra remains the Supabase callback:

```text
https://lfudnmpcmgiopbtluuk.supabase.co/auth/v1/callback
```

Required future integration variables:

```env
LEADENGINE_API_BASE_URL=
LEADENGINE_API_KEY=
```

Do not fill these until LeadEngine exposes and secures the API contract. Do not use direct LeadEngine database access.

## Quality checks

```text
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Playwright browser install is required once for E2E work:

```text
npx playwright install chromium
```

## Boundaries

- No direct database access to LeadEngine.
- Company/contact data will use a LeadEngine API boundary.
- Sales Mission stores external IDs plus snapshots for operational history.
- Auth and tenant context are shared concepts, but credentials and business DB remain separate.

## Next slices

1. Connect shared auth and tenant context.
2. Add API contract for LeadEngine company/contact lookup.
3. Add mission scheduling domain and persistence.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Job Agent

Job Agent is a human-in-the-loop workspace for preparing and tracking job
applications. This repository currently contains the documentation baseline and
the initial Next.js dashboard scaffold.

## Read First

Agent and contributor instructions live in [docs/AGENTS.md](docs/AGENTS.md).
Start there before changing code. The core product and architecture context is:

- [docs/00-product-brief.md](docs/00-product-brief.md)
- [docs/01-system-overview.md](docs/01-system-overview.md)
- [docs/02-architecture.md](docs/02-architecture.md)
- [docs/08-coding-standards.md](docs/08-coding-standards.md)
- [docs/09-roadmap.md](docs/09-roadmap.md)
- [docs/10-decisions.md](docs/10-decisions.md)

## Current Scope

Included:

- Next.js App Router project scaffold.
- Landing page and dashboard route.
- Supabase client placeholders for future database-backed work.
- Lint and typecheck scripts.
- Environment variable example.

Not included yet:

- AI extraction, scoring, resume, or cover-letter features.
- Browser automation.
- Job scraping.

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The Supabase placeholders are inert until these values are set:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

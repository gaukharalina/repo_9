# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains a standalone Next.js App Router frontend in `/frontend`.

## Structure

```
frontend/           # Next.js App Router app (standalone, its own package.json)
  src/app/          # App Router pages and layouts
  package.json      # Self-contained — not part of the root pnpm workspace
artifacts/          # Existing Replit artifact packages
lib/                # Shared libraries
```

## Frontend (`/frontend`)

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Port**: 3000
- **Dev command**: `cd frontend && ./node_modules/.bin/next dev -p 3000`

### Key files

- `frontend/src/app/layout.tsx` — Root layout
- `frontend/src/app/page.tsx` — Home page
- `frontend/src/app/globals.css` — Global styles

### Running locally

The `Start application` workflow runs the Next.js dev server. To run manually:

```bash
cd frontend && ./node_modules/.bin/next dev -p 3000
```

## Monorepo (existing)

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM

### Key Commands

- `pnpm run typecheck` — full typecheck across workspace packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

# Хайде! - Bulgarian Learning PWA

Language Transfer-style Bulgarian course for reading/writing. React + Vite frontend served by a Cloudflare Worker (Hono), D1 for user progress, sign-in through login.finereli.com.

## Stack

- **Frontend**: React 18, React Router, Vite, TypeScript
- **Backend**: Cloudflare Worker with Hono
- **Database**: Cloudflare D1 (SQLite) - `hayde-db` (id: `bd98ff79-9514-48cb-be1a-7fbe95b4f7a4`)
- **Auth**: Google sign-in through login.finereli.com, then the course's own session cookie
- **TTS**: OpenAI `gpt-4o-mini-tts` (voice: marin), proxied through worker

## Commands

- `npm run dev` - local dev server (reads `.dev.vars` for secrets)
- `npm run check` - TypeScript type check (both client and worker tsconfigs)
- `npm test` - validate course content (scripts/validate-content.mjs)
- `./deploy.sh` - build and deploy to bulgarian.finereli.com
- `npm run db:migrate` - apply D1 migrations to remote
- `npm run db:migrate:local` - apply D1 migrations locally

## Project structure

- `../../kit/src/app/` - React frontend (shared kit)
- `../../kit/src/worker/` - Hono worker (shared kit)
- `src/language.ts`, `src/course.tsx` - language rules and branding for the kit
- `src/content/` - course content (8 modules, 34 lessons, 749 items)
- `migrations/` - D1 SQL migrations
- `public/` - PWA manifest, icons, service worker

## Secrets (production)

Set via `wrangler secret put <NAME>`:
- `SESSION_SECRET` - HMAC key for session JWTs
- `OPENAI_API_KEY` - TTS

Sign-in goes through login.finereli.com (the shared finereli login), so the course has no Google client or secret.

## Local dev

`.dev.vars` has all secrets for local dev. `DEV_LOGIN=1` enables a password-less login button at `/api/auth/dev`. Real sign-in also works locally: login.finereli.com allows localhost.

## Wording

Run the writing skill (`../../.claude/skills/writing/SKILL.md`) over any
lesson content or copy you write or edit, before you commit. See the root
CLAUDE.md.

## Monorepo

This course now lives in the languages monorepo. The React app, the worker
and the validator are in `../../kit`; this directory holds content,
`src/language.ts`, `src/course.tsx`, wrangler config and migrations. The
paid features (Stripe, paywall, unlock page) are gone. Kit changes affect
every course: run `npm run check` and `npm test` from the repo root.

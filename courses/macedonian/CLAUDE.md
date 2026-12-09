# Ајде! - Macedonian Learning PWA

Language Transfer-style Macedonian course for reading/writing. React + Vite frontend served by a Cloudflare Worker (Hono), D1 for user progress, sign-in through login.finereli.com.

## Stack

- **Frontend**: React 18, React Router, Vite, TypeScript
- **Backend**: Cloudflare Worker with Hono
- **Database**: Cloudflare D1 (SQLite) - `ajde-db` (id: `f112c0a8-0079-47f9-ab67-85f342aa503a`)
- **Auth**: Google sign-in through login.finereli.com, then the course's own session cookie
- **TTS**: Azure Neural TTS `mk-MK-MarijaNeural` via `TTS_PROVIDER=azure` (default), proxied through worker. OpenAI `gpt-4o-mini-tts` is available as a fallback provider (`TTS_PROVIDER=openai`). Azure resource: name `Macedonian-language-transfer`, region `eastus` (matches `AZURE_SPEECH_REGION` in wrangler.jsonc), endpoint `https://eastus.api.cognitive.microsoft.com/` (the TTS REST call itself goes to `https://eastus.tts.speech.microsoft.com/cognitiveservices/v1`, derived from the region var).

## Commands

- `npm run dev` - local dev server (reads `.dev.vars` for secrets)
- `npm run check` - TypeScript type check (both client and worker tsconfigs)
- `npm test` - validate course content (scripts/validate-content.mjs)
- `npm run stress:fetch` - refresh scripts/stress-wiktionary.json (Wiktionary stress for every course word) after adding vocabulary. `npm test` checks every written stress marking against the antepenult rule or this snapshot.
- `./deploy.sh` - build and deploy to macedonian.finereli.com
- `npm run db:migrate` - apply D1 migrations to remote
- `npm run db:migrate:local` - apply D1 migrations locally

## Project structure

- `../../kit/src/app/` - React frontend (shared kit)
- `../../kit/src/worker/` - Hono worker (shared kit)
- `src/language.ts`, `src/course.tsx` - language rules and branding for the kit
- `src/content/` - course content (8 modules, 36 lessons)
- `migrations/` - D1 SQL migrations
- `public/` - PWA manifest, icons, service worker
- `docs/macedonian-brief.md` - language design doc: what differs from the Bulgarian source course and what that does to the syllabus. Read this before editing course content.

## Secrets (production)

Set via `wrangler secret put <NAME>`:
- `SESSION_SECRET` - HMAC key for session JWTs
- `AZURE_SPEECH_KEY` - TTS (Azure Neural, default provider)
- `OPENAI_API_KEY` - TTS (OpenAI fallback provider)

Sign-in goes through login.finereli.com (the shared finereli login), so the course has no Google client or secret.

## Local dev

`.dev.vars` has all secrets for local dev. `DEV_LOGIN=1` enables a password-less login button at `/api/auth/dev`. Real sign-in also works locally: login.finereli.com allows localhost.

## Wording

Run the writing skill (`../../.claude/skills/writing/SKILL.md`) over any
lesson content or copy you write or edit, before you commit. See the root
CLAUDE.md.

## Standing order: fix the pattern, not the instance

Most bugs reported against one lesson item are a shared component or a
content pattern reused across many items, not a one-off. Before calling a
fix done, check whether it's a component bug (fix once in `../../kit/src/app/`, it's
already fixed everywhere that component renders) or a content bug (search
`src/content/` for the same shape - same wrong field, same phrasing
pattern, same missing tag - and fix every instance, not just the reported
one). Don't ship a fix that only covers the exact item the user hit.

## Monorepo

This course now lives in the languages monorepo. The React app, the worker
and the validator are in `../../kit`; this directory holds content,
`src/language.ts`, `src/course.tsx`, wrangler config and migrations. The
paid features (Stripe, paywall, unlock page) are gone. Kit changes affect
every course: run `npm run check` and `npm test` from the repo root.

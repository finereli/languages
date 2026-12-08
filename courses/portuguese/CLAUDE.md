# Bora! - European Portuguese PWA

Language Transfer-style course in the Portuguese of Portugal, for English
speakers (Eli, Yael and Tom, living near Coimbra). Part of the languages
monorepo: the app and worker live in `../../kit`, this directory holds the
content, language rules and branding.

Read `docs/portuguese-brief.md` before editing content. It explains what
differs from the Slavic courses (sound, address forms, verbs, clitics), the
lesson plan for all 8 modules, and the house rules for writers.

## Status

Module 1 (four sound lessons) is written. Modules 2-8 are planned in the
brief and in `src/content/concepts.ts`, not written yet. The validator's
warnings about concepts never introduced and words never used come from
those missing modules.

## Commands

- `npm run dev` - build and run locally (reads `.dev.vars`)
- `npm test` - validate content
- `npm run check` - typecheck
- `npm run icons` - re-render the PWA icons from `public/favicon.svg`
- `./deploy.sh` - build and deploy to portuguese.finereli.com
- `npm run db:migrate` / `npm run db:migrate:local` - D1 migrations

## Before the first deploy

- `npx wrangler d1 create bora-db` and put its id in `wrangler.jsonc`.
- Create a Google OAuth client for portuguese.finereli.com and put its
  client ID in `wrangler.jsonc`.
- `wrangler secret put` for `SESSION_SECRET`, `GOOGLE_CLIENT_SECRET` and
  `AZURE_SPEECH_KEY` (TTS voice pt-PT-RaquelNeural, region eastus).

## Standing order: fix the pattern, not the instance

Before calling a content fix done, search `src/content/` for the same shape
and fix every instance. Fix app bugs once in `../../kit`.

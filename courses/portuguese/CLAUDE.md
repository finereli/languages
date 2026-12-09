# Finer Portuguese

Language Transfer-style course in the Portuguese of Portugal, for English
speakers (Eli, Yael and Tom, living near Coimbra). Part of the languages
monorepo: the app and worker live in `../../kit`, this directory holds the
content, language rules and branding.

Read `docs/portuguese-brief.md` before editing content. It explains what
differs from the Slavic courses (sound, address forms, verbs, clitics), the
lesson plan for all 8 modules, and the house rules for writers.

## Status

Module 1 (eight sound lessons, one sound at a time) is written. Modules 2-8 are planned in the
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

## Pronunciation

Never write a pronunciation by hand. Lessons write `[[word]]` and the app
shows a respelling generated from Wiktionary's European Portuguese IPA
(`src/content/pronunciation.json`) through one table in
`src/pronunciation.ts`. `[[word@2]]` moves the stress to syllable 2, for
stress quizzes. Use `[[word]]` in notes about how a word sounds and in
afters that explain a sound, not as decoration after every answer; the
audio is always one tap away. To compare a sound with English,
name an English word in italics (*shoe*). `npm test` fails on a word with
no data and on anything shaped like a hand-written respelling.

- `npm run pron:fetch -- --missing` - fetch new words after adding
  vocabulary. When Wiktionary won't guess an open or closed e/o, add the
  word to `scripts/pronunciation-overrides.json` (mark only the vowel).
  When a Wiktionary page holds several words spelled alike (gosto, *taste*
  or *I like*), the fetch stops until you name the one the course means in
  `scripts/pronunciation-senses.json`.
- `npm run pron:check` - compare with eSpeak NG (`apt-get install
  espeak-ng`) and list words to review; the last run is in
  `docs/pronunciation-review.md`. A wrong respelling for one sound is a
  fix to one row of the table, not to the lessons.

## Setup

Live at portuguese.finereli.com: worker bora-portuguese, D1 bora-db.
Sign-in goes through login.finereli.com, so there is no Google client.
Secrets: `SESSION_SECRET` (set) and `AZURE_SPEECH_KEY` (TTS voice
pt-PT-RaquelNeural, region eastus; needed for audio).

## Wording

Run the writing skill (`../../.claude/skills/writing/SKILL.md`) over any
lesson content or copy you write or edit, before you commit. See the root
CLAUDE.md.

## Standing order: fix the pattern, not the instance

Before calling a content fix done, search `src/content/` for the same shape
and fix every instance. Fix app bugs once in `../../kit`.

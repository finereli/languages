# The kit

The app, worker and tooling every course shares. A course supplies
configuration and content; the kit supplies everything else.

## What a course provides

The kit imports these through `@course/*` aliases (`aliases.mjs`, mirrored
in each course's tsconfig `paths`):

- `src/course.tsx` - `CourseConfig`: app name, storage key, logo, login and
  Method copy, level names, praise phrases, which lesson nudges guests to
  sign in.
- `src/language.ts` - `LanguageSpec` (word pattern, answer folding, an
  optional "almost" fold for missing accents, optional Latin-to-script
  typing, helper letters), `parallels` (optional notes for learners who know
  another language) and `validation` (closed-class words, proper names,
  lessons exempt from vocabulary gating).
- `src/content/index.ts` - the modules, in order.
- `src/content/pedagogy-bundle.ts` - the concept graph, cognates and
  cross-language notes, for the validator.
- `scripts/checks.mjs` (optional) - extra validator checks only this course
  needs, like Macedonian stress.

Every field is documented in `src/course.ts` and `src/content/types.ts`.

## Starting a new course

1. Copy `courses/portuguese` (the smallest course) to `courses/<language>`.
2. Write a design brief in `docs/` first: what's different about the
   language for an English speaker, and the lesson plan that follows. Read
   `docs/concept-graph-design.md` and `docs/course-writing-principles.md`.
3. Write `src/content/concepts.ts` from the brief, then `language.ts` and
   `course.tsx`.
4. Set `APP_ID`, the TTS voice and the domain in `wrangler.jsonc` and
   `deploy.sh`, create a D1 database, and set the secrets (see a course's
   CLAUDE.md). Sign-in needs no setup: it goes through login.finereli.com.
5. Write module 1, run `npm test` and `npm run dev`, and try it before
   writing the rest.

## Item types

`note`, `exercise` (type the answer), `choice`, and `listen` (hear it, type
it: the app plays the answer, shows nothing else, and grades a missing
accent as "almost"). Use listen items for languages whose spelling you
can't work out from the sound.

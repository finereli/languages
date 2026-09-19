# Small things to handle later

Things noticed in passing that aren't worth interrupting the current task for.

- The Latin→Cyrillic typing helper's letter strip is missing ц, and it's not
  obvious that typing `c` produces it. Add ц to the strip (see `char-strip` /
  `BgInput.tsx`).

- Method page (`src/app/pages/Method.tsx`) accuracy audit, prompted by
  noticing it references a feature that was never built:
  - **"Use the AI explainer sparingly... ask 'why?'"** - this doesn't exist.
    No such button, endpoint, or API call anywhere in the app (checked
    `src/app` and `src/worker`, no matches for anything explain/ask-related).
    Either remove the line or build the feature - Eli's call.
  - **"Wrong answers cost nothing"** is imprecise. True for `choice` items
    (wrong = 0 XP, same as not answering). Not quite true for typed
    `exercise` items: a first-try correct answer earns `XP_FIRST_TRY` (10),
    but getting it wrong first and then correcting it only earns
    `XP_RETRY` (4) - a real, if modest, cost relative to nailing it first
    try (never a penalty below 0, just less upside). Worth rewording.
  - **"Every Macedonian phrase still has audio (tap the speaker)"** isn't
    fully true. Verified via a structural scan of the built content: all
    613 `exercise`-type items get audio (either an explicit `speak` field,
    or `ExerciseView` falls back to the Cyrillic answer text automatically).
    But 16 of 68 `choice`-type items (~24%) have no `speak` field at all -
    and `ChoiceView` has no fallback for that case (options are given in
    Latin transliteration, so there's no Cyrillic string to fall back to),
    so those 16 items show no speaker button whatsoever. Fix is almost
    certainly adding the missing `speak` fields to those 16 items, not a
    code change - find them with a query like the one used for this audit
    (filter content for `type === "choice" && !speak`).

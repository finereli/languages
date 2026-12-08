# Small things to handle later

Things noticed in passing that aren't worth interrupting the current task for.

## Soften claims about what the learner already knows

Eli's rule from the funnel copy review (Sep 24): don't declare what the
reader knows - "letters you *probably* recognize", not "letters you
recognize". It's a common AI-writing tic, so it will keep creeping back
in; worth a validator check, not just a one-time sweep.

- Sweep course content. Known instances:
  - module 1: "The letters you recognize" (m1l1 title), "Six letters you
    already know"
  - module 2: "2. You already speak some Macedonian" (module title),
    "You already own hundreds of Macedonian words"
  - Leave alone the ones that refer to what the *course* taught ("You
    already know this form" in m8, "You already knew this" in m4) -
    those are callbacks, not assumptions about the reader.
- Add a check to `scripts/validate-content.mjs`: flag titles and note
  bodies matching phrases like "you already know/speak/own", "you
  recognize", "you know" when the claim is about prior knowledge rather
  than an earlier lesson. Probably a warning with an allowlist for
  genuine callbacks, since the difference is semantic.
- Related rule from the same review, a candidate for the same check: no
  negatives in persuasion copy ("no signup", "not X but Y"). Lesson
  content legitimately teaches negation, so this one belongs in a copy
  lint for `src/app/` strings, not the content validator.

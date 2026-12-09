---
name: writing
description: The wording check for this repo. Use it whenever you write or edit lesson content (notes, prompts, hints, afters, choice options), app copy (course.tsx, kit pages), a design brief, a README or a CLAUDE.md. Do a pass for every rule below before committing.
---

# writing

Do a pass for every rule below before you commit anything you wrote: lesson
content, app copy, a brief, a README, a CLAUDE.md. `npm test` checks the
dashes; the rest is on you.

## Everywhere

- **A single spaced hyphen, never an em-dash, an en-dash or a double
  hyphen.** Often a colon, a comma or a full stop reads better than any dash.
  `npm test` fails on dashes in lesson content. A dash at the start of a
  line is dialogue punctuation in Bulgarian and Macedonian and stays.
- **Giving agency to inanimate things and abstractions.** "The contrast
  does the teaching", "the notes play the teacher", "the effort writes it
  into memory". Make a person the subject: "the learner works out the
  difference", "you read the teacher's explanations as notes". Keep one only
  when it's a plain idiom ("the accent wins").
- **Too much passive voice.** "Word availability is enforced by the
  validator". Say who does it: "the validator checks every word". A little
  passive is fine.
- **Bolded lead-ins on every section** ("**Why start here:** ..."). Explain
  it in a natural sentence instead. Bold lead-ins on the items of a short
  list are fine.
- **Mixed tenses in a story.** Tell what happened in the past, keep general
  truths in the present. Don't drift into a narrative present.
- **"The thing" as a placeholder noun.** Use the regular noun: the app, the
  course, the lesson.
- **Undefined metaphors repeated as terms.** Either define a metaphor once
  in plain words, or use the plain word throughout. ("Weaving" is defined in
  kit/docs/course-writing-principles.md; elsewhere say what you mean.)
- **Compression.** Piles of nouns, runs of aphorisms, whole ideas folded
  into asides. Pick one example and walk through it slowly. It's fine for
  the text to be longer.

## Lesson content

- **One thought per item.** If a note needs a second paragraph for a second
  idea, it's two notes.
- **Talk to the learner as "you".** Not "the student", not "we".
- **Don't claim what the learner knows** ("You already know this", "As you
  know"). Show it with a callback to something taught: "You met **não** in
  lesson 1."
- **Don't explain the joke**, and don't announce that something is easy,
  important or fun. Show it.
- **Afters confirm the learner's reasoning, not just the answer.** "Casa: one
  s between two vowels says z" beats "Correct! Casa."
- **Prompts are short and concrete.** A person, a place, a reason to say it:
  "Nine in the morning, at the bakery. Greet the woman behind the counter."
- **Course-specific rules** live in each course's brief and CLAUDE.md. In
  Portuguese, never write a pronunciation by hand: use `[[word]]`.

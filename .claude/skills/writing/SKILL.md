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

Read every note as the learner, who knows only what earlier items taught.

- **One step per note, and go slowly.** A step is one thing the learner
  could get wrong on its own: a sound, a form, a word, a word order. If you
  need "and" to say what a note teaches, it's two notes, each followed by at
  least two exercises. Every course so far went too fast, never too slow.
- **No untaught rules, not even in an aside.** "The c says s, as it always
  does before e or i" slips in a rule nobody taught. Teach it as its own
  step, or leave it out. Don't say "always" unless the course has shown it.
- **Describe what the learner hears or does, not what the letter does.**
  "Letters say" and "the stress falls" describe the system to someone who
  already knows it. "Play it and listen to the last a. It's short, like the
  a in about" teaches.
- **Start from what the learner expects.** A word that looks familiar
  (Spanish, Italian, English) sets up a wrong guess. Name the guess, play
  the word, then name the difference.
- **Italicize a letter or a sound you name**, in titles too: "ends in an
  *i* or a *u*", "the *s* sounds like *sh*". A bare "an i or a u" reads as
  a typo. Portuguese words stay bold or `[[word]]`.
- **Density.** Count the facts in a note. More than one new fact means the
  note is doing too much, however short it is.
- **Teach as "we", the teacher and the learner working it out together**,
  the way Language Transfer does: "Let's listen", "tap it and we'll hear it",
  "in English we'd say both a's the same way; in Portuguese we don't". Use
  "you" for what only the learner does ("you'd probably expect", "tap
  Play"). Never make the course or the app the subject ("the course writes
  it rr"). The Bulgarian and Macedonian courses predate this rule.
- **Don't claim what the learner knows** ("You already know this", "As you
  know"). Show it with a callback to something taught: "You met **não** in
  lesson 1."
- **Don't explain the joke**, and don't announce that something is easy,
  important or fun. Show it.
- **Afters confirm the learner's reasoning, not just the answer.** "Casa: the
  s is between two vowels, so you hear a z" beats "Correct! Casa."
- **Prompts are short and concrete.** A person, a place, a reason to say it:
  "Nine in the morning, at the bakery. Greet the woman behind the counter."
- **Course-specific rules** live in each course's brief and CLAUDE.md. In
  Portuguese, never write a pronunciation: use `[[word]]` for a word to
  tap and hear, and name an English word in italics to compare a sound.

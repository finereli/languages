# Хайде! - Learn Bulgarian

**https://bulgarian.finereli.com**

A free web app that teaches Bulgarian from scratch in the spirit of the
[Language Transfer](https://www.languagetransfer.org) *thinking method*,
adapted for reading and writing. You read the teacher's explanations as
notes, you type your answers, and every Bulgarian phrase has audio.

## What's in the course

8 modules, 34 lessons and 749 items, from international words to
reading a full passage. The course is written for English speakers, with
Hebrew parallels in the notes and optional Russian ones (turn them on in
Settings).

You type in Latin letters and they turn into Cyrillic as you go
(`zh→ж, ch→ч, sh→ш, sht→щ, y→ъ, j→й…`). A strip under the answer box has the letters that are hard to
type. A missing accent or a small typo counts as "almost", and the app
shows you the right spelling.

You don't need an account: progress saves in the browser, and signing in
with Google keeps it in sync across devices. You can install the app on
your phone, and audio you've already heard plays offline.

## The thinking method

The course follows the Language Transfer approach: you work each sentence
out from a few rules you understand, instead of memorizing phrases.
Mihalis Eleftheriou explains the method in
[the Thinking Method Guidebook](https://www.languagetransfer.org/guidebook),
which is free.

## Editing the course

The app and the content checker live in the shared kit (`../../kit`); see
the [root README](../../README.md). Lessons are typed data in
`src/content/module*.ts`, made of notes, typed exercises and multiple
choice questions. Run `npm test` after editing, and read
`../../kit/docs/course-writing-principles.md` before writing new lessons.

## Costs

It runs on Cloudflare's free tier. The app caches each phrase's audio the
first time someone plays it, so text-to-speech (OpenAI gpt-4o-mini-tts) costs well under a
dollar for the whole course.

## Credits

The method comes from Language Transfer by Mihalis Eleftheriou
([languagetransfer.org](https://www.languagetransfer.org), please support
it). This is an independent hobby project, not affiliated with Language
Transfer.

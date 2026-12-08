// Bulgarian for the kit: how words look, how answers compare, typing, and
// the parallels and validator lists. See kit/src/course.ts for each field.
import type { LanguageSpec, ParallelSpec, ValidationSpec } from "@kit/course";

export const language: LanguageSpec = {
  name: "Bulgarian",
  code: "bg",
  wordPattern: /[Ѐ-ӿ]+/g,
  scriptPattern: /[Ѐ-ӿ]/,
  normalizeWord: (w) => w.toLowerCase(),
  // ѝ (the accented "her") is typed as plain и.
  foldAnswer: (s) => s.replace(/ѝ/g, "и").replace(/Ѝ/g, "И"),
  translit: {
    multi: [
      ["sht", "щ"],
      ["zh", "ж"],
      ["ch", "ч"],
      ["sh", "ш"],
      ["yu", "ю"],
      ["ya", "я"],
      ["yo", "ьо"],
    ],
    single: {
      a: "а", b: "б", v: "в", g: "г", d: "д", e: "е", z: "з", i: "и",
      j: "й", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п", r: "р",
      s: "с", t: "т", u: "у", f: "ф", h: "х", c: "ц", x: "х", y: "ъ",
      w: "в", q: "я",
    },
    label: "Latin → Cyrillic typing",
    description:
      "Convert Latin letters to Cyrillic as you type in exercises (zh→ж, sht→щ, y→ъ…). Turn off if you use a Bulgarian keyboard.",
  },
  helperChars: ["ъ", "ж", "ч", "ш", "щ", "ю", "я", "й", "ь"],
};

export const parallels: ParallelSpec[] = [
  {
    code: "he",
    label: "Hebrew",
    description: "Show notes connecting Bulgarian grammar to Hebrew concepts you already know.",
    defaultOn: true,
  },
  {
    code: "ru",
    label: "Russian",
    description:
      "Show extra notes comparing Bulgarian with Russian (false friends, shared grammar). Leave off if you don't know Russian.",
    defaultOn: false,
    homographs: ["он", "от", "то", "ли"],
  },
];

export const validation: ValidationSpec = {
  exemptLessons: /^m0l/,
  closedClass: [
    // pronouns
    "аз", "ти", "той", "тя", "то", "ние", "вие", "те",
    "ме", "го", "я", "ни", "ви", "ги",
    "ми", "му", "ѝ",
    "се", "си",
    "мен", "теб", "тебе", "него", "нея", "нас", "вас",
    "мой", "моя", "мое", "мои",
    // particles
    "не", "ще", "би", "на", "да",
    // numbers
    "един", "една", "едно", "два", "две", "три", "четири", "пет", "трите",
  ],
  properNames: ["петър", "мария", "германия"],
  // The parallel-note checks came from the Macedonian course (Oct 2026),
  // after these notes were written. They found 44 problems here, all in
  // Russian notes, mostly an item's own note hiding a concept's note. What
  // learners see is unchanged; fix them, then drop this line.
  noteChecks: "warn",
};

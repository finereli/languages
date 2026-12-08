// Macedonian for the kit: how words look, how answers compare, typing, and
// the parallels and validator lists. See kit/src/course.ts for each field.
import type { LanguageSpec, ParallelSpec, ValidationSpec } from "@kit/course";

// Fold the grave-accented letters (нѐ, сѐ, ѝ) to their plain forms so
// learners can type without accents. Never NFD-decompose the whole string:
// ќ and ѓ would split into к/г + a combining acute.
const foldGraves = (s: string) =>
  s.replace(/̀/g, "").replace(/ѐ/g, "е").replace(/ѝ/g, "и");

export const language: LanguageSpec = {
  name: "Macedonian",
  code: "mk",
  // Includes the combining grave accent (U+0300) so accented tokens like
  // "нѐ" stay one word instead of splitting at the accent.
  wordPattern: /[Ѐ-ӿ̀]+/g,
  scriptPattern: /[Ѐ-ӿ]/,
  normalizeWord: (w) => foldGraves(w).toLowerCase(),
  foldAnswer: foldGraves,
  translit: {
    multi: [
      ["dzh", "џ"],
      ["gj", "ѓ"],
      ["kj", "ќ"],
      ["lj", "љ"],
      ["nj", "њ"],
      ["dz", "ѕ"],
      ["zh", "ж"],
      ["ch", "ч"],
      ["sh", "ш"],
    ],
    single: {
      a: "а", b: "б", v: "в", g: "г", d: "д", e: "е", z: "з", i: "и",
      j: "ј", y: "ј", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п",
      r: "р", s: "с", t: "т", u: "у", f: "ф", h: "х", x: "х", c: "ц",
      w: "в", q: "ќ",
    },
    label: "Latin → Cyrillic typing",
    description:
      "Convert Latin letters to Cyrillic as you type in exercises (gj→ѓ, kj→ќ, dzh→џ, j→ј…). Turn off if you use a Macedonian keyboard.",
  },
  helperChars: ["ѓ", "ќ", "ѕ", "џ", "љ", "њ", "ј", "ж", "ч", "ш", "ц"],
};

export const parallels: ParallelSpec[] = [
  {
    code: "he",
    label: "Hebrew",
    description: "Show notes connecting Macedonian grammar to Hebrew concepts you already know.",
    defaultOn: true,
  },
  {
    code: "ru",
    label: "Russian",
    description:
      "Show extra notes comparing Macedonian with Russian (false friends, shared grammar). Leave off if you don't know Russian.",
    defaultOn: false,
    homographs: ["он", "от", "то", "ли"],
  },
  {
    code: "bg",
    label: "Bulgarian",
    description:
      "Show notes contrasting Macedonian with Bulgarian - what carries over and what doesn't. Leave off if you don't know Bulgarian.",
    defaultOn: false,
    homographs: ["те", "то", "са", "от", "ли"],
  },
];

export const validation: ValidationSpec = {
  exemptLessons: /^m1l/,
  closedClass: [
    // pronouns
    "јас", "ти", "тој", "таа", "тоа", "ние", "вие", "тие",
    "ме", "те", "го", "ја", "нѐ", "не", "ве", "ги",
    "ми", "му", "ѝ", "ни", "ви", "им",
    "се", "си",
    "мене", "тебе", "него", "неа", "нас", "вас", "нив",
    "мој", "моја", "мое", "мои",
    "твој", "твоја", "твое", "твои",
    // particles
    "не", "ќе", "би", "на", "да", "дали", "ли", "нели", "ова", "тоа", "и", "а",
    // numbers
    "еден", "една", "едно", "два", "две", "три", "четири", "пет",
  ],
  properNames: [
    "марко", "марија", "петар", "ана", "никола", "елена",
    "македонија", "скопје", "охрид", "битола",
    "бугарија", "србија", "грција", "германија", "израел", "англија", "америка", "русија",
  ],
};

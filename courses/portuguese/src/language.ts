// European Portuguese for the kit: how words look, how answers compare,
// typing, and the validator lists. See kit/src/course.ts for each field.
import type { LanguageSpec, ParallelSpec, ValidationSpec } from "@kit/course";
import { respell } from "./pronunciation";

// Strip accents and the cedilla: "informaçao", "informacao" and "informação"
// all fold to the same thing. Only used to grade a near miss as "almost":
// the learner still sees the spelling with its accents.
const stripMarks = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC");

export const language: LanguageSpec = {
  name: "Portuguese",
  code: "pt-PT",
  // Latin letters plus the accented ones. No hyphen: chamo-me is two
  // words to the validator, chamo and me.
  wordPattern: /[A-Za-zÀ-ÖØ-öø-ÿ]+/g,
  normalizeWord: (w) => w.normalize("NFC").toLowerCase(),
  foldAnswer: (s) => s.normalize("NFC"),
  looseFold: stripMarks,
  helperChars: ["ã", "õ", "á", "é", "í", "ó", "ú", "â", "ê", "ô", "à", "ç"],
  // [[word]] in content shows the word, to tap and hear. The respelling
  // (generated from Wiktionary's IPA, see src/pronunciation.ts) is only for
  // scripts/checks.mjs, which uses it to tell which sounds a word has.
  pronounce: { respell, display: "word" },
};

// English only. Eli, Yael and Tom don't speak Spanish, French or Italian.
export const parallels: ParallelSpec[] = [];

export const validation: ValidationSpec = {
  // Module 1 teaches sounds with sample words, like the Slavic script modules.
  exemptLessons: /^m1l/,
  closedClass: [
    // articles
    "o", "a", "os", "as", "um", "uma", "uns", "umas",
    // contractions
    "do", "da", "dos", "das", "no", "na", "nos", "nas", "ao", "à", "aos", "às",
    "num", "numa", "dum", "duma", "pelo", "pela",
    // subject and object pronouns
    "eu", "tu", "ele", "ela", "nós", "eles", "elas", "vocês",
    "me", "te", "se", "lhe", "lhes", "vos", "mim", "ti", "comigo", "contigo",
    "isto", "isso", "aquilo", "este", "esta", "esse", "essa",
    // possessives
    "meu", "minha", "meus", "minhas", "teu", "tua", "teus", "tuas",
    "seu", "sua", "nosso", "nossa", "dele", "dela", "deles", "delas",
    // small prepositions
    "em", "por", "sem", "até", "sobre",
    // numbers
    "dois", "duas", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez",
  ],
  properNames: [
    "eli", "yael", "tom", "ana", "joão", "maria", "pedro", "rita", "miguel", "inês",
    "portugal", "lisboa", "porto", "coimbra", "tábua", "canadá", "israel",
    "espanha", "frança", "inglaterra", "brasil",
  ],
};

// European Portuguese pronunciation: the respelling the app shows for a word,
// generated from Wiktionary's IPA in content/pronunciation.json. Nobody types
// a respelling: a lesson writes [[Portugal]] and the app renders
// "poor-too-GAHŁ", generated from the IPA [puɾ.tuˈɣaɫ].
//
// The table below is the whole system: one respelling per sound, applied
// mechanically. If a respelling reads wrong, fix its row here and every
// word with that sound changes with it. The key the learner sees is
// RESPELLING_KEY; keep it in step with the table.
import data from "./content/pronunciation.json";

export interface Pronunciation {
  /** Respelled syllables, the stressed one in capitals. */
  syllables: string[];
  /** Index of the stressed syllable. */
  stress: number;
  /** Wiktionary's narrow IPA for Portugal, e.g. [puɾ.tuˈɣaɫ]. */
  ipa: string;
}

const entries = data as Record<string, { ipa: string; phonemic: string | null; source: string }>;

const NASAL = "̃"; // combining tilde
const NON_SYLLABIC = "̯";

// One row per sound. Vowels first, then consonants.
const SOUNDS: Record<string, string> = {
  a: "ah", ɐ: "uh", ɛ: "eh", e: "ay", i: "ee", ɔ: "aw", o: "oh", u: "oo",
  ɨ: "'", // the vanishing e: barely said, or not at all
  ɪ: "ee", ʊ: "oo", // only as glides, see below
  j: "y", w: "w",
  p: "p", b: "b", β: "b", t: "t", d: "d", ð: "dh", k: "k", g: "g", ɡ: "g", ɣ: "g",
  f: "f", v: "v", s: "s", z: "z", ʃ: "sh", ʒ: "zh",
  m: "m", n: "n", ɲ: "ny", ŋ: "ng",
  l: "l", ɫ: "ł", // dark l, said with the back of the tongue; can sound like a w
  ʎ: "ly",
  ɾ: "r", // a quick tap, as in Spanish
  ʁ: "rr", ʀ: "rr", χ: "rr", // the throat r, as in French
};
const GLIDES: Record<string, string> = { i: "y", ɪ: "y", u: "w", ʊ: "w", j: "y", w: "w" };
// Glides: j and w, or i/u marked non-syllabic (ɪ̯, ʊ̯).
const VOWELS = new Set(["a", "ɐ", "ɛ", "e", "i", "ɔ", "o", "u", "ɨ"]);

export const RESPELLING_KEY = [
  ["ah", "as in father"], ["uh", "as in about"], ["eh", "as in bed"],
  ["ay", "as in day, without the glide at the end"], ["ee", "as in see"], ["aw", "as in law"],
  ["oh", "a tight o: as in go, but with no glide, so it can sound close to oo"], ["oo", "as in food"],
  ["'", "a vowel so short it's often not said at all"],
  ["ⁿ", "say the vowel before it through your nose, and don't say an n"],
  ["y, w", "as in yes, wet"], ["sh", "as in shoe"], ["zh", "the s in pleasure"],
  ["dh", "a soft d, close to the th in this"], ["ny", "as in canyon"], ["ly", "the lli in million"],
  ["r", "a quick tap of the tongue, as in Spanish"], ["rr", "in the throat, like a French r"],
  ["ł", "a dark l, said with the back of the tongue; it can sound like a w"],
  ["CAPITALS", "the stressed syllable"],
] as const;

// Split one IPA syllable into sounds: a base letter plus any combining marks.
// NFD first, so a precomposed nasal like ẽ splits into e + tilde.
function sounds(syllable: string): string[] {
  return syllable.normalize("NFD").match(/\P{M}\p{M}*/gu) ?? [];
}

function respellSyllable(syllable: string): string {
  let out = "";
  let afterVowel = false;
  const list = sounds(syllable);
  for (const [k, s] of list.entries()) {
    const base = s[0];
    const nasal = s.includes(NASAL);
    const glide: boolean = s.includes(NON_SYLLABIC) || base === "j" || base === "w" || (afterVowel && (base === "ɪ" || base === "ʊ"));
    let r: string | undefined = glide ? GLIDES[base] : SOUNDS[base];
    if (r === undefined) throw new Error(`no respelling for IPA "${s}" in [${syllable}]`);
    // Every l that ends a syllable is dark in Portugal, whether or not the
    // transcription is narrow enough to say so.
    if (base === "l" && !list.slice(k + 1).some((x) => VOWELS.has(x[0]))) r = SOUNDS["ɫ"];
    // A nasal vowel gets ⁿ; a nasal glide after it is already covered.
    if (nasal && !glide) r += "ⁿ";
    out += r;
    afterVowel = VOWELS.has(base) && !glide;
  }
  return out;
}

// A broad /.../ transcription doesn't show the soft d that a narrow [...]
// one writes as ð. Portugal softens d everywhere except at the start of a
// word and after a nasal or an l, so apply that here: the same sound gets
// the same respelling whichever kind of transcription a word has.
function softenD(body: string): string {
  const list = body.normalize("NFD").match(/\P{M}\p{M}*/gu) ?? [];
  let prev = "";
  return list
    .map((s) => {
      const out = s[0] === "d" && prev && !/[nmlɫ]/.test(prev[0]) && !prev.includes(NASAL) ? "ð" + s.slice(1) : s;
      if (s !== "." && s !== "ˈ") prev = s;
      return out;
    })
    .join("")
    .normalize("NFC");
}

function parse(word: string): Pronunciation | undefined {
  const entry = entries[word.normalize("NFC").toLowerCase()];
  if (!entry) return undefined;
  const ipa = entry.ipa;
  // Optional sounds in parentheses are dropped; the respelling shows the
  // usual form. Linking ties and secondary stress don't change a syllable.
  let body = ipa.replace(/^[[/]|[\]/]$/g, "").replace(/\([^)]*\)|[⁽][^⁾]*[⁾]/g, "").replace(/[‿ˌ]/g, ".");
  if (ipa.startsWith("/")) body = softenD(body);
  const syllables: string[] = [];
  let stress = 0;
  for (const chunk of body.split(".")) {
    if (!chunk) continue;
    const parts = chunk.split("ˈ");
    if (parts[0]) syllables.push(respellSyllable(parts[0]));
    if (parts.length > 1) { stress = syllables.length; syllables.push(respellSyllable(parts[1])); }
  }
  return { syllables, stress, ipa };
}

const upper = (s: string) => s.toUpperCase().replace(/ⁿ/g, "ⁿ");

/** Respelling of one word or a phrase, e.g. "pur-too-GAHŁ". stressAt moves the capitals (for stress quizzes). */
export function respell(text: string, stressAt?: number): string | undefined {
  const out: string[] = [];
  for (const word of text.trim().split(/\s+/)) {
    const p = parse(word);
    if (!p) return undefined;
    const at = stressAt === undefined ? p.stress : stressAt - 1;
    out.push(p.syllables.map((s, i) => (i === at && p.syllables.length > 1 ? upper(s) : s)).join("-"));
  }
  return out.join(" ");
}

export function syllableCount(word: string): number | undefined {
  return parse(word)?.syllables.length;
}

// Stress helpers shared by the content validator and fetch-stress.mjs.
//
// Macedonian native words stress the third syllable from the end (the first
// in two-syllable words). Loanwords often keep their source stress, so the
// validator accepts a marked stress if it matches the rule OR a form that
// English Wiktionary marks (snapshot in stress-wiktionary.json).

const VOWELS = "аеиоуѐѝ";
const ACUTE = "́";

// Indexes of syllable nuclei in a lowercase word: vowels, plus syllabic р
// (no vowel on either side, as in прст, црква).
export function nuclei(word) {
  const out = [];
  for (let i = 0; i < word.length; i++) {
    const c = word[i];
    if (VOWELS.includes(c)) out.push(i);
    else if (c === "р" && !VOWELS.includes(word[i - 1] ?? "") && !VOWELS.includes(word[i + 1] ?? "")) out.push(i);
  }
  return out;
}

// Syllable the rule stresses, counted from the end (1 = last).
export function ruleFromEnd(n) {
  return Math.min(n, 3);
}

// Stress written with a combining acute after the stressed vowel (телефо́н).
// Returns { word, syllables, fromEnd } or null.
export function parseAcute(form) {
  const k = form.indexOf(ACUTE);
  if (k < 1) return null;
  const word = form.replaceAll(ACUTE, "").toLowerCase();
  const ns = nuclei(word);
  const idx = ns.indexOf(k - 1);
  if (idx < 0) return null;
  return { word, syllables: ns.length, fromEnd: ns.length - idx };
}

const UPPER = /[А-ЯЀ-Џ]/;
const LETTER = /[А-яЀ-џ]/;

// Stress written in capitals, the way course text does it: Ма-ке-ДО-ни-ја,
// бла-**ГО**-да-рам, ЗБОрувам, збоРУваме. Returns { word, syllables, fromEnd }
// or null when the token carries no stress marking (plain words, a single
// sentence-initial capital, all-caps abbreviations).
export function parseCaps(token) {
  const t = token.replaceAll("*", "");
  if (!LETTER.test(t)) return null;
  const letters = [...t].filter((c) => c !== "-");
  if (letters.every((c) => UPPER.test(c))) return null;
  // Mark which characters of the joined word are capitalised as stress, i.e.
  // ignoring a lone leading capital (sentence start or proper name).
  const word = letters.join("").toLowerCase();
  const caps = letters.map((c) => UPPER.test(c));
  if (caps[0] && !caps[1]) caps[0] = false;
  if (!caps.some(Boolean)) return null;
  const ns = nuclei(word);
  const stressed = ns.filter((i) => caps[i]);
  if (stressed.length !== 1) return null;
  return { word, syllables: ns.length, fromEnd: ns.length - ns.indexOf(stressed[0]) };
}

// Every stress marking in a piece of text.
export function stressMarkings(text) {
  const out = [];
  for (const m of text.matchAll(/[*А-яЀ-џ́]+(?:-[*А-яЀ-џ́]+)*/g)) {
    const tok = m[0];
    const parsed = tok.includes(ACUTE) ? parseAcute(tok.replaceAll("*", "")) : parseCaps(tok);
    if (parsed && parsed.syllables >= 2) out.push({ token: tok.replaceAll("*", ""), ...parsed });
  }
  return out;
}

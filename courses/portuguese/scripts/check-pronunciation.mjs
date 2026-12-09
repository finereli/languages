// Second opinion on src/content/pronunciation.json: npm run pron:check
//
// Compares each word with eSpeak NG's European Portuguese voice, which
// works from its own rules and dictionary, independent of Wiktionary:
//   - which syllable is stressed
//   - whether a stressed e or o is open (ɛ, ɔ) or closed (e, o), the one
//     thing Portuguese spelling often leaves out
// and lists every word whose IPA came from our own overrides rather than
// a Wiktionary editor. Words a lesson shows with
// [[word]] come first: those are the ones to put in front of a native
// speaker. Needs espeak-ng (apt-get install espeak-ng).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { loadCourse, strings } from "../../../kit/scripts/load-course.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const data = JSON.parse(fs.readFileSync(path.join(root, "src/content/pronunciation.json"), "utf8"));
const course = await loadCourse(root);
const shown = new Set();
for (const s of strings(course.modules)) for (const [, t] of s.matchAll(/\[\[([^\]@]+)/g)) t.split(/\s+/).forEach((w) => shown.add(w.toLowerCase()));

const words = Object.keys(data).filter((w) => !w.startsWith("_"));
const espeak = words.map((w) => execFileSync("espeak-ng", ["-v", "pt", "-q", "--ipa", w], { encoding: "utf8" }).trim());

const VOWEL = /[aɐɛeiɔouɨəɑʊɪæ]/;
// The stressed nucleus, counted from the end of the word (a vowel run is
// one nucleus), and the stressed vowel itself.
function stressOf(ipa) {
  // eSpeak adds helper vowels (ə) between consonants and writes diphthong
  // glides as ɪ/ʊ after a vowel; neither is a syllable. Each remaining
  // vowel letter is one syllable nucleus.
  const s = ipa.normalize("NFD").replace(/[\[\]\/().ˌ‿\u0303\u032f\u02d0ə]/g, "").replace(/([aɐɛeiɔouɨɑæ])[ɪʊ]/g, "$1");
  const at = s.indexOf("ˈ");
  const nuclei = (t) => (t.match(/[aɐɛeiɔouɨɑʊɪæ]/g) ?? []).length;
  if (at < 0) return { fromEnd: nuclei(s) <= 1 ? 1 : null, vowel: (s.match(VOWEL) ?? [])[0] };
  const after = s.slice(at + 1);
  return { fromEnd: nuclei(after), vowel: (after.match(VOWEL) ?? [])[0] };
}
const quality = (v) => (v === "ɛ" ? "open e" : v === "e" ? "closed e" : v === "ɔ" ? "open o" : v === "o" ? "closed o" : null);

const rows = [];
words.forEach((w, i) => {
  const wk = stressOf(data[w].ipa), es = stressOf(espeak[i]);
  const issues = [];
  if (wk.fromEnd && es.fromEnd && wk.fromEnd !== es.fromEnd) issues.push(`stress: Wiktionary ${wk.fromEnd} from the end, eSpeak ${es.fromEnd}`);
  const q1 = quality(wk.vowel), q2 = quality(es.vowel);
  if (q1 && q2 && q1 !== q2 && q1[q1.length - 1] === q2[q2.length - 1]) issues.push(`stressed vowel: Wiktionary ${q1}, eSpeak ${q2}`);
  // The generator refuses a word it can't be sure of, so a generated word
  // only needs a look when eSpeak disagrees. Overrides are ours: always list.
  if (issues.length && data[w].source === "generated") issues.push("no Wiktionary entry");
  if (data[w].source === "override") issues.push("our override");
  if (w.length > 1 && issues.length) rows.push({ w, shown: shown.has(w), issues, wk: data[w].ipa, es: espeak[i] });
});

rows.sort((a, b) => Number(b.shown) - Number(a.shown) || a.w.localeCompare(b.w));
const print = (r) => console.log(`  ${r.w.padEnd(14)} ${r.wk.padEnd(22)} eSpeak ${r.es.padEnd(20)} ${r.issues.join("; ")}`);
const inLessons = rows.filter((r) => r.shown);
console.log(`${words.length} words, ${rows.length} to review, ${inLessons.length} of them shown in lessons.\n`);
console.log("Shown in lessons:");
inLessons.forEach(print);
console.log("\nNot shown yet:");
rows.filter((r) => !r.shown).forEach(print);

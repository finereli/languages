// Portuguese-only content checks, run by the kit validator (npm test).
//
// Pronunciation is generated, never typed (see src/pronunciation.ts):
// 1. Every [[word]] and [[word@n]] must resolve in content/pronunciation.json,
//    and n must be a real syllable. A missing word: npm run pron:fetch.
// 2. No hand-written pronunciation anywhere else. These shapes fail:
//    "u-bri-GA-du", Por-tu-GAL, CA-sa (a hyphenated word with a capitalized
//    syllable), and any single quoted token like "maish" or "KA-za". To show
//    how something sounds, write [[word]]; to compare with English, name an
//    English word in italics (*now*).
export default async function ({ course, errors, strings }) {
  const { respell } = course.language.pronounce;
  const shown = new Set();
  for (const mod of course.modules) {
    for (const lesson of mod.lessons) {
      lesson.items.forEach((item, i) => {
        const where = `${lesson.id}[${i}]`;
        for (const text of strings(item)) {
          if (typeof text !== "string") continue;
          for (const [, token] of text.matchAll(/\[\[(.+?)\]\]/g)) {
            const [word, at] = token.split("@");
            const r = respell(word, at ? Number(at) : undefined);
            if (r === undefined) errors.push(`${where}: no pronunciation for [[${word}]] (run npm run pron:fetch)`);
            else if (at && !r.split(/[\s-]/).some((s) => s !== s.toLowerCase())) errors.push(`${where}: [[${token}]] has no syllable ${at}`);
            shown.add(word);
          }
          const rest = text.replace(/\[\[.+?\]\]/g, "");
          for (const [m] of rest.matchAll(/\b[\p{L}']*\p{Ll}?[\p{L}']*(?:-[\p{L}']+)+\b/gu)) {
            const syllables = m.split("-");
            if (syllables.length > 1 && syllables.some((s) => s.length > 1 && s === s.toUpperCase()) && syllables.some((s) => s !== s.toUpperCase())) {
              errors.push(`${where}: hand-written stress "${m}" - use [[word]] or [[word@n]]`);
            }
          }
          for (const [m, q] of rest.matchAll(/"([\p{L}'ⁿ-]+)"/gu)) {
            errors.push(`${where}: hand-written pronunciation ${m} - use [[${q.toLowerCase()}]] or an English word in italics`);
          }
        }
      });
    }
  }
}

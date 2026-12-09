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
// 3. A respelling may only use sounds the course has taught. Each symbol an
//    English speaker can't read off (uh, ', sh, ⁿ, r, rr, ł, dh, ny, ly, zh)
//    belongs to a sound concept, and a [[word]] that shows one fails until a
//    note has introduced that concept (the same note counts).
// 4. Pace: a note introduces at most one concept, and every concept gets at
//    least two exercises reviewing it before the next one is introduced.
//    One concept is one thing a learner could get wrong on its own.
const SOUND_OF = {
  uh: "sound-reduced-a", "'": "sound-vanishing-e", sh: "sound-s-sh", "ⁿ": "sound-nasal",
  rr: "sound-throat-r", r: "sound-tap-r", "ł": "sound-dark-l", dh: "sound-soft-d",
  ny: "sound-nh", ly: "sound-lh", zh: "sound-zh", oh: "sound-closed-o", ay: "sound-closed-e",
};
const SYMBOLS = /rr|sh|zh|ny|ly|dh|uh|oh|ay|ⁿ|ł|'|r/g;

export default async function ({ course, errors, strings }) {
  const taught = new Set();
  for (const mod of course.modules) {
    for (const lesson of mod.lessons) {
      let pending = null; // { concept, where, practice }
      lesson.items.forEach((item, i) => {
        const where = `${lesson.id}[${i}]`;
        const intro = item.introduces ?? [];
        if (item.type === "note" && intro.length > 1) errors.push(`${where}: a note introduces ${intro.length} concepts (${intro.join(", ")}); split it so each note teaches one thing`);
        if (intro.length && pending && pending.practice < 2) errors.push(`${where}: introduces ${intro[0]} after only ${pending.practice} exercise(s) on ${pending.concept} (${pending.where}); give each concept at least two`);
        if (item.type !== "note" && pending && (item.reviews ?? []).includes(pending.concept)) pending.practice++;
        if (intro.length) pending = { concept: intro[intro.length - 1], where, practice: 0 };
        intro.forEach((c) => taught.add(c));
        for (const text of strings(item)) {
          if (typeof text !== "string") continue;
          for (const [, token] of text.matchAll(/\[\[(.+?)\]\]/g)) {
            const [word, at] = token.split("@");
            const r = course.language.pronounce.respell(word, at ? Number(at) : undefined);
            if (!r) continue;
            const missing = [...new Set((r.toLowerCase().match(SYMBOLS) ?? []).filter((sym) => !taught.has(SOUND_OF[sym])))];
            if (missing.length) errors.push(`${where}: [[${token}]] shows ${r}, which uses ${missing.map((m) => `"${m}" (${SOUND_OF[m]})`).join(", ")} before a note teaches it`);
          }
        }
      });
    }
  }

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

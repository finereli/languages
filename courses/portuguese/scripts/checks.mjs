// Portuguese-only content checks, run by the kit validator (npm test).
//
// Lessons don't show pronunciations: [[word]] shows the word, to tap and
// hear. But every word has a generated respelling (src/pronunciation.ts,
// from Wiktionary's IPA), and these checks use it:
// 1. Every [[word]] must resolve in content/pronunciation.json. A missing
//    word: npm run pron:fetch.
// 2. No hand-written pronunciation: "u-bri-GA-du", Por-tu-GAL, or a quoted
//    token like "maish" fails. To compare with English, name an English word
//    in italics (*now*).
// 3. A lesson may only show words whose sounds the course has taught. Each
//    sound an English speaker wouldn't expect (uh, oh, ay, ', sh, ⁿ, r, rr,
//    ł, dh, ny, ly, zh in the respelling) belongs to a sound concept, and a
//    word that has one fails until a note has introduced that concept (the
//    whole lesson that introduces it counts). This covers [[word]], speak
//    and answer fields.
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
      // A lesson may play a word before the note that names its sound
      // (listen first, then name it), so a sound counts as taught for the
      // whole lesson that introduces it.
      for (const item of lesson.items) (item.introduces ?? []).forEach((c) => taught.add(c));
      let pending = null; // { concept, where, practice }
      lesson.items.forEach((item, i) => {
        const where = `${lesson.id}[${i}]`;
        const intro = item.introduces ?? [];
        if (item.type === "note" && intro.length > 1) errors.push(`${where}: a note introduces ${intro.length} concepts (${intro.join(", ")}); split it so each note teaches one thing`);
        if (intro.length && pending && pending.practice < 2) errors.push(`${where}: introduces ${intro[0]} after only ${pending.practice} exercise(s) on ${pending.concept} (${pending.where}); give each concept at least two`);
        if (item.type !== "note" && pending && (item.reviews ?? []).includes(pending.concept)) pending.practice++;
        if (intro.length) pending = { concept: intro[intro.length - 1], where, practice: 0 };
        intro.forEach((c) => taught.add(c));
        // Words the item shows or plays: [[word]] in any text, plus the
        // Portuguese in speak and answer fields.
        const shownWords = new Set();
        for (const text of strings(item)) {
          if (typeof text !== "string") continue;
          for (const [, token] of text.matchAll(/\[\[(.+?)\]\]/g)) shownWords.add(token.split("@")[0]);
        }
        for (const t of [item.speak, item.answer].flat()) {
          if (typeof t === "string") shownWords.add(t.replace(/[.,!?]/g, "").trim());
        }
        for (const word of shownWords) {
          const r = course.language.pronounce.respell(word);
          if (!r) continue;
          const missing = [...new Set((r.toLowerCase().match(SYMBOLS) ?? []).filter((sym) => !taught.has(SOUND_OF[sym])))];
          if (missing.length) errors.push(`${where}: ${word} (${r}) has ${missing.map((m) => `"${m}" (${SOUND_OF[m]})`).join(", ")} before a note teaches it`);
        }
      });
    }
  }

  // 5. A listen item plays words and the learner types them, so every word
  //    in its answer must have been written somewhere earlier: a note, a
  //    prompt, an option or an earlier answer. Otherwise the learner can
  //    only guess the spelling (É incrível, before incrível was shown).
  {
    const seen = new Set();
    const W = /[A-Za-zÀ-ÖØ-öø-ÿ]+/g;
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        lesson.items.forEach((item, i) => {
          if (item.type === "listen") {
            const unseen = (item.answer.match(W) ?? []).map((w) => w.toLowerCase()).filter((w) => !seen.has(w));
            if (unseen.length) errors.push(`${lesson.id}[${i}]: listen item plays ${unseen.join(", ")} before the learner has seen it written`);
          }
          for (const t of [item.body, item.prompt, item.answer, item.after, ...(item.options ?? []), ...[].concat(item.speak ?? [])]) {
            if (typeof t === "string") for (const w of t.match(W) ?? []) seen.add(w.toLowerCase());
          }
        });
      }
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

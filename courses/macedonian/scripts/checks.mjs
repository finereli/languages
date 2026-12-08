// Macedonian-only content checks, run by the kit validator after its own.
//
// Stress markings: any stress written into the text (бла-ГО-да-рам,
// ЗБОрувам, телефо́н) must match the antepenult rule or a stress English
// Wiktionary marks for that word. Refresh the snapshot with
// `npm run stress:fetch` after adding words.
import fs from "node:fs";
import path from "node:path";
import { stressMarkings, ruleFromEnd } from "./stress.mjs";

export default async function checks({ course, errors, strings }) {
  const { root, modules, crossLanguage } = course;
  const stressSnapshot = JSON.parse(fs.readFileSync(path.join(root, "scripts/stress-wiktionary.json"), "utf8"));

  function checkStress(text, where) {
    for (const m of stressMarkings(text)) {
      const allowed = new Set([ruleFromEnd(m.syllables), ...(stressSnapshot[m.word]?.fromEnd ?? [])]);
      if (!allowed.has(m.fromEnd)) {
        errors.push(
          `${where}: stress "${m.token}" puts it ${m.fromEnd} syllable(s) from the end; the rule and Wiktionary allow ${[...allowed].join(" or ")}`
        );
      }
    }
  }

  for (const mod of modules) {
    strings([mod.title, mod.blurb]).forEach((t) => checkStress(t, mod.id));
    for (const lesson of mod.lessons) {
      strings([lesson.title, lesson.subtitle]).forEach((t) => checkStress(t, lesson.id));
      lesson.items.forEach((item, i) => {
        // Wrong choice options are wrong on purpose (Ма-КЕ-до-ни-ја), and
        // ru/bg notes quote stress in those languages (водА), so skip both.
        const { options, correct, ru, bg, ...rest } = item;
        const texts = strings(rest);
        if (options) texts.push(options[correct]);
        texts.forEach((t) => checkStress(t, `${lesson.id}[${i}]`));
      });
    }
  }
  for (const [cid, langs] of Object.entries(crossLanguage)) {
    if (langs.he) strings(langs.he).forEach((t) => checkStress(t, `cross-language ${cid}`));
  }
  checkStress(fs.readFileSync(path.join(root, "docs/macedonian-brief.md"), "utf8"), "docs/macedonian-brief.md");
}

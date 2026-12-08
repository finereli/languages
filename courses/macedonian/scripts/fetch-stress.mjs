// Snapshot the stress English Wiktionary marks for every course word into
// scripts/stress-wiktionary.json, which the content validator checks stress
// markings against. Run after adding vocabulary: npm run stress:fetch
//
// Wiktionary's Macedonian entries mark stress with an acute (телефо́н) in the
// mk-IPA template or the headword; an unmarked entry follows the rule. Many
// entries carry native-speaker audio (Lingua Libre).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { nuclei, parseAcute } from "./stress.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "scripts/stress-wiktionary.json");
const UA = "AjdeStressCheck/1.0 (https://macedonian.finereli.com; course content validation)";

const sources = [
  ...fs.readdirSync(path.join(root, "src/content")).filter((f) => f.endsWith(".ts")).map((f) => path.join(root, "src/content", f)),
  path.join(root, "docs/macedonian-brief.md"),
];
const words = new Set();
for (const f of sources) {
  for (const [w] of fs.readFileSync(f, "utf8").replaceAll("\u0301", "").matchAll(/[А-яЀ-џ]+/g)) {
    const lower = w.toLowerCase();
    if (nuclei(lower).length >= 2) words.add(lower);
  }
}
const list = [...words].sort();
console.log(`${list.length} course words with 2+ syllables`);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const entries = {};
for (let i = 0; i < list.length; i += 50) {
  const params = new URLSearchParams({
    action: "query", prop: "revisions", rvprop: "content", rvslots: "main",
    format: "json", formatversion: "2", titles: list.slice(i, i + 50).join("|"),
  });
  let data;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://en.wiktionary.org/w/api.php?${params}`, { headers: { "User-Agent": UA } });
    if (res.ok) { data = await res.json(); break; }
    if (res.status !== 429 || attempt > 6) throw new Error(`Wiktionary ${res.status}`);
    await sleep(10000 * attempt);
  }
  for (const page of data.query.pages) {
    const text = page.revisions?.[0]?.slots?.main?.content;
    const mk = text?.match(/==Macedonian==([\s\S]*?)(?:\n==[^=]|$)/)?.[1];
    if (!mk) continue;
    const forms = new Set();
    for (const [, args] of mk.matchAll(/\{\{mk-IPA\|?([^}]*)\}\}/g)) {
      for (const a of args.split("|")) if (a && !a.includes("=")) forms.add(a.split(",")[0].trim());
    }
    for (const [, h] of mk.matchAll(/head=([^|}]+)/g)) forms.add(h.trim());
    const fromEnd = [...new Set([...forms].map(parseAcute).filter((p) => p?.word === page.title).map((p) => p.fromEnd))].sort();
    entries[page.title] = { fromEnd, audio: /\{\{audio\|mk/.test(mk) };
  }
  await sleep(3000);
}

const sorted = Object.fromEntries(Object.keys(entries).sort().map((k) => [k, entries[k]]));
fs.writeFileSync(out, JSON.stringify(sorted, null, 1) + "\n");
const exceptions = Object.entries(sorted).filter(([w, e]) => e.fromEnd.some((f) => f !== Math.min(nuclei(w).length, 3)));
console.log(`${Object.keys(sorted).length} have Macedonian entries; ${exceptions.length} mark a stress that breaks the rule`);

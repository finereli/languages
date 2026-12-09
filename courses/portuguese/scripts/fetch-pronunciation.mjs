// Snapshot the European Portuguese pronunciation of every course word from
// English Wiktionary into src/content/pronunciation.json. The app builds every
// respelling from this file (src/pronunciation.ts), so nobody types a
// pronunciation by hand. Run after adding vocabulary: npm run pron:fetch -- --missing
// (without --missing it refetches every word, which takes a few minutes)
//
// Wiktionary's {{pt-IPA}} template generates IPA from the spelling, and an
// entry can pass it a respelling to fix what the spelling leaves open (open
// or closed e and o, mostly). Each word records where its IPA came from:
//   "entry"     - the word's own entry, with an editor's respelling
//   "default"   - the word's own entry, which accepts the generated IPA
//   "generated" - no entry with pt-IPA; the template ran on the bare word.
//   "override"  - the template refused the bare word, so it ran on our
//                 respelling in scripts/pronunciation-overrides.json.
// npm run pron:check lists the generated and override words for review.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadCourse, strings } from "../../../kit/scripts/load-course.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "src/content/pronunciation.json");
const UA = "FinerPortuguesePronunciationCheck/1.0 (https://portuguese.finereli.com; course content validation)";
const API = "https://en.wiktionary.org/w/api.php";

const course = await loadCourse(root);
const words = new Set();
const add = (w) => { const s = w.normalize("NFC").toLowerCase().trim(); if (s) words.add(s); };
// Every word the course teaches, and every word a lesson asks to pronounce.
for (const c of course.concepts) {
  if (c.kind === "word") for (const forms of Object.values(c.forms)) for (const f of forms) f.split(/\s+/).forEach(add);
  if (c.kind === "function-word") c.words.forEach(add);
}
[...course.cognates, ...course.cognateForms, ...course.validation.closedClass, ...course.validation.properNames].forEach(add);
for (const s of strings(course.modules)) for (const [, w] of s.matchAll(/\[\[([^\]@|]+)/g)) w.split(/\s+/).forEach(add);
// --missing: fetch only words the snapshot lacks, and keep the rest as is.
const onlyMissing = process.argv.includes("--missing");
const existing = onlyMissing && fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : {};
const list = [...words].sort().filter((w) => !existing[w]);
console.log(`${list.length} words${onlyMissing ? " missing from the snapshot" : ""}`);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function api(params, method = "GET") {
  const body = new URLSearchParams({ format: "json", formatversion: "2", ...params });
  for (let attempt = 1; ; attempt++) {
    const res = method === "GET"
      ? await fetch(`${API}?${body}`, { headers: { "User-Agent": UA } })
      : await fetch(API, { method, body, headers: { "User-Agent": UA } });
    if (res.ok) return res.json();
    if (res.status !== 429 || attempt > 8) throw new Error(`Wiktionary ${res.status}`);
    await sleep(15000 * attempt);
  }
}

// 1. Each word's own {{pt-IPA}} call, if its entry has one. A page can hold
//    several words spelled alike (gosto, taste / gosto, I like), each with its
//    own call. scripts/pronunciation-senses.json names the one the course
//    means, by the call's arguments; a page with several calls and no entry
//    there stops the fetch, so nobody gets the first sense by accident.
const sensesFile = path.join(root, "scripts/pronunciation-senses.json");
const senses = fs.existsSync(sensesFile) ? JSON.parse(fs.readFileSync(sensesFile, "utf8")) : {};
const unresolved = {};
function pickSense(word, pt) {
  const calls = [...new Set([...(pt ?? "").matchAll(/\{\{pt-IPA(\|[^}]*)?\}\}/g)].map((m) => m[1] ?? ""))];
  if (calls.length <= 1) return calls[0];
  const want = senses[word];
  if (want !== undefined) {
    const call = calls.find((c) => c.replace(/^\|/, "") === want);
    if (call !== undefined) return call;
  }
  unresolved[word] = calls.map((c) => c.replace(/^\|/, ""));
  return calls[0];
}
const templates = {};
for (let i = 0; i < list.length; i += 50) {
  const data = await api({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", titles: list.slice(i, i + 50).join("|") });
  const back = Object.fromEntries((data.query.normalized ?? []).map((n) => [n.to, n.from]));
  for (const page of data.query.pages) {
    const word = back[page.title] ?? page.title;
    const text = page.revisions?.[0]?.slots?.main?.content;
    const pt = text?.match(/==Portuguese==([\s\S]*?)(?:\n==[^=]|$)/)?.[1];
    const call = pickSense(word, pt);
    if (call !== undefined) templates[word] = call;
  }
  await sleep(2000);
}

// 1b. Proper nouns live on capitalized pages (Portugal, not portugal). Only
//     the course's proper names: a capitalized page for an ordinary word is
//     usually another word (Moro, a surname, is not moro, I live).
const titleOf = {};
const capitalize = (w) => w[0].toUpperCase() + w.slice(1);
const properNames = new Set(course.validation.properNames.map((w) => w.toLowerCase()));
const untemplated = list.filter((w) => templates[w] === undefined && properNames.has(w));
for (let i = 0; i < untemplated.length; i += 50) {
  const batch = untemplated.slice(i, i + 50);
  const data = await api({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", titles: batch.map(capitalize).join("|") });
  for (const page of data.query.pages) {
    const text = page.revisions?.[0]?.slots?.main?.content;
    const pt = text?.match(/==Portuguese==([\s\S]*?)(?:\n==[^=]|$)/)?.[1];
    const word = batch.find((w) => capitalize(w) === page.title);
    const call = word && pickSense(word, pt);
    if (call !== undefined && word) { templates[word] = call; titleOf[word] = page.title; }
  }
  await sleep(2000);
}

if (Object.keys(unresolved).length) {
  console.error("These pages hold several words spelled alike. Add the one the course means to scripts/pronunciation-senses.json (copy its arguments):");
  for (const [w, calls] of Object.entries(unresolved)) console.error(`  ${w}: ${calls.map((c) => JSON.stringify(c)).join(" | ")}`);
  process.exit(1);
}

// 2. Expand the template for every word. An entry's own call can use
//    shorthand tied to its page ("+", "[er:êr]"), so it expands one at a time
//    with the page title set. Bare calls and words with no entry expand 20 to
//    a request, with the word spelled out. When the template refuses (a
//    stressed e or o whose quality the spelling doesn't show), the word's
//    respelling in pronunciation-overrides.json is tried instead: it only
//    marks the vowel (móro), and the template still makes the IPA.
const overridesFile = path.join(root, "scripts/pronunciation-overrides.json");
const overrides = fs.existsSync(overridesFile) ? JSON.parse(fs.readFileSync(overridesFile, "utf8")) : {};
const entries = {};
const failed = [];

function portugalIpa(html) {
  const line = html.split("\n").find((l) => l.includes("European_Portuguese|Portugal]]"));
  const ipa = [...(line ?? "").matchAll(/class="IPA[^"]*">([^<]+)</g)].map((m) => m[1]);
  const narrow = ipa.find((s) => s.startsWith("["));
  const phonemic = ipa.find((s) => s.startsWith("/"));
  return narrow || phonemic ? { ipa: narrow ?? phonemic, phonemic: phonemic ?? null } : null;
}
const expand = (text, title) =>
  api({ action: "expandtemplates", prop: "wikitext", text, ...(title ? { title } : {}) }, "POST").then((d) => d.expandtemplates.wikitext);

const own = list.filter((w) => templates[w]?.replace(/^\|/, "") || titleOf[w]);
const plain = list.filter((w) => !own.includes(w));
for (const w of own) {
  const got = portugalIpa(await expand(`{{pt-IPA${templates[w]}}}`, titleOf[w] ?? w));
  if (got) entries[w] = { ...got, source: templates[w].replace(/^\|\+?/, "") ? "entry" : "default" };
  else failed.push(w);
  await sleep(1000);
}
for (let i = 0; i < plain.length; i += 20) {
  const batch = plain.slice(i, i + 20);
  const parts = (await expand(batch.map((w) => `@@${w}@@{{pt-IPA|${w}}}`).join("\n"))).split(/@@([^@]+)@@/).slice(1);
  for (let j = 0; j < parts.length; j += 2) {
    const got = portugalIpa(parts[j + 1]);
    if (got) entries[parts[j]] = { ...got, source: templates[parts[j]] === undefined ? "generated" : "default" };
    else failed.push(parts[j]);
  }
  await sleep(2000);
}
const missing = [];
for (const w of failed) {
  const got = overrides[w] && portugalIpa(await expand(`{{pt-IPA|${overrides[w]}}}`, w));
  if (got) entries[w] = { ...got, source: "override" };
  else missing.push(w);
  if (overrides[w]) await sleep(1000);
}
if (missing.length) console.warn(`no IPA for ${missing.length} words (add them to scripts/pronunciation-overrides.json if a lesson needs them):\n  ${missing.join(" ")}`);

Object.assign(entries, { ...existing, ...entries });
const sorted = Object.fromEntries(Object.keys(entries).sort().map((k) => [k, entries[k]]));
fs.writeFileSync(out, JSON.stringify(sorted, null, 1) + "\n");
const by = (s) => Object.values(entries).filter((e) => e.source === s).length;
console.log(`wrote ${Object.keys(entries).length} words to ${path.relative(root, out)}: ${by("entry")} entry, ${by("default")} default, ${by("generated")} generated, ${by("override")} override`);

// Which Hebrew/Russian/Bulgarian parallel notes show under which item.
// Shared by the lesson page (ItemFooter) and the content validator, so the
// validator checks exactly what learners see.
//
// An item shows, per locale:
// - its own he/ru/bg field, if set; otherwise
// - the cross-language note of each concept it introduces; plus
// - the false-friend note of each lesson word, on the first item whose own
//   text uses that word (so the warning lands where the word does).
import type { Item, Lesson } from "./types";
import { crossLanguage } from "./cross-language";
import { concepts, type WordConcept } from "./concepts";

export type NoteLocale = "he" | "ru" | "bg";
export const NOTE_LOCALES: NoteLocale[] = ["he", "ru", "bg"];

export interface LangNoteEntry {
  text: string;
  /** "item", "concept <id>" or "false-friend <id>" - for validator messages. */
  source: string;
}

const cyrillicWord = /[Ѐ-ӿ\u0300]+/g;

export function normalizeWord(w: string): string {
  return w.replace(/\u0300/g, "").replace(/\u0450/g, "\u0435").replace(/\u045d/g, "\u0438").toLowerCase();
}

/** Everything an item shows except its language parallels. */
export function itemOwnText(item: Item): string {
  const parts: (string | undefined)[] = [];
  if (item.type === "note") parts.push(item.title, item.body, ...(item.speak ?? []));
  if (item.type === "exercise") parts.push(item.prompt, item.answer, item.hint, item.after, item.speak, ...(item.accept ?? []));
  if (item.type === "choice") parts.push(item.prompt, item.after, item.speak, ...item.options);
  return parts.filter(Boolean).join("\n");
}

export function cyrillicWords(text: string): string[] {
  return (text.match(cyrillicWord) ?? []).map(normalizeWord);
}

const falseFriendWords = concepts.filter(
  (c): c is WordConcept =>
    c.kind === "word" && NOTE_LOCALES.some((l) => crossLanguage[c.id]?.[l]?.relation === "false-friend")
);

const placementCache = new Map<string, Map<number, WordConcept[]>>();

function falseFriendPlacement(lesson: Lesson): Map<number, WordConcept[]> {
  let placed = placementCache.get(lesson.id);
  if (placed) return placed;
  placed = new Map();
  const texts = lesson.items.map((item) => ` ${cyrillicWords(itemOwnText(item)).join(" ")} `);
  // Items that already carry a parallel note of their own or a concept's.
  const busy = lesson.items.map(
    (item) => NOTE_LOCALES.some((l) => item[l]) || (item.introduces ?? []).some((id) => crossLanguage[id])
  );
  for (const wc of falseFriendWords) {
    if (wc.lesson !== lesson.id) continue;
    const forms = Object.values(wc.forms).flat().map((f) => ` ${cyrillicWords(f).join(" ")} `);
    const uses = (i: number) => forms.some((f) => texts[i].includes(f));
    // The first item using the word, skipping ones that already have a note
    // so warnings don't stack; failing that, the first use; failing that, 0.
    const indexes = texts.map((_, i) => i);
    const at = indexes.find((i) => uses(i) && !busy[i]) ?? indexes.find(uses) ?? 0;
    placed.set(at, [...(placed.get(at) ?? []), wc]);
  }
  placementCache.set(lesson.id, placed);
  return placed;
}

export function langNotes(lesson: Lesson, index: number): Record<NoteLocale, LangNoteEntry[]> {
  const item = lesson.items[index];
  const out: Record<NoteLocale, LangNoteEntry[]> = { he: [], ru: [], bg: [] };
  for (const l of NOTE_LOCALES) {
    const own = item[l];
    if (own) {
      out[l].push({ text: own, source: "item" });
      continue;
    }
    for (const id of item.introduces ?? []) {
      const note = crossLanguage[id]?.[l]?.note;
      if (note) out[l].push({ text: note, source: `concept ${id}` });
    }
  }
  for (const wc of falseFriendPlacement(lesson).get(index) ?? []) {
    for (const l of NOTE_LOCALES) {
      const p = crossLanguage[wc.id]?.[l];
      if (p?.relation === "false-friend" && !item[l]) out[l].push({ text: p.note, source: `false-friend ${wc.id}` });
    }
  }
  return out;
}

// Cross-language notes. Finer Portuguese has no parallel languages: Eli, Yael and Tom
// learn from English only (see docs/portuguese-brief.md). The map stays so
// the kit's shape holds; if a parallel is ever added, list it in
// src/language.ts and fill this in.

export type Relation = "shared" | "false-friend" | "divergent" | "absent";

export interface LangParallel {
  relation: Relation;
  note: string;
}

export type CrossLanguageMap = Record<string, Partial<Record<"he" | "ru" | "bg", LangParallel>>>;

export const crossLanguage: CrossLanguageMap = {};

// The course's modules, in order. Lookups and lesson order live in the kit
// (kit/src/content/index.ts). Modules 2-8 follow docs/portuguese-brief.md.
import type { Module } from "@kit/content/types";
import { module1 } from "./module1";
import { module2 } from "./module2";

export const modules: Module[] = [module1, module2];

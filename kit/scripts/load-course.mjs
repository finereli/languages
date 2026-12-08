// Loads a course's content for the validator and report scripts. Run them
// from the course directory (npm scripts do): the course is process.cwd().
//
//   const course = await loadCourse();
//   course.modules, course.concepts, course.language, course.root ...
import { build } from "vite";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { courseAliases, kitRoot } from "../aliases.mjs";

export async function loadCourse(root = process.cwd()) {
  if (!fs.existsSync(path.join(root, "src/language.ts"))) {
    throw new Error(`${root} is not a course directory (no src/language.ts). Run this from courses/<name>.`);
  }
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "course-content-"));
  await build({
    root,
    logLevel: "error",
    configFile: false,
    resolve: { alias: courseAliases(root) },
    build: {
      lib: { entry: path.join(kitRoot, "scripts/course-bundle.ts"), formats: ["es"], fileName: "course" },
      outDir,
      emptyOutDir: true,
      minify: false,
    },
  });
  const course = await import(path.join(outDir, "course.js"));
  return { root, kitRoot, ...course };
}

/** Every string in a value, recursively. */
export function strings(value, out = []) {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

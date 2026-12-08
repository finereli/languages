// The whole contract between the kit and a course: the kit imports
// `@course/...`, and these aliases point it at one course's files. Used by
// vite.ts (app builds) and scripts/load-course.mjs (content scripts); each
// course's tsconfig.json mirrors them as paths.
import path from "node:path";
import { fileURLToPath } from "node:url";

export const kitRoot = path.dirname(fileURLToPath(import.meta.url));

export function courseAliases(courseRoot) {
  const src = path.join(courseRoot, "src");
  return {
    "@course/course": path.join(src, "course.tsx"),
    "@course/language": path.join(src, "language.ts"),
    "@course/content": path.join(src, "content/index.ts"),
    "@course/pedagogy": path.join(src, "content/pedagogy-bundle.ts"),
    "@kit": path.join(kitRoot, "src"),
  };
}

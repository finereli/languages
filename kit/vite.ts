// Shared Vite setup for a course. A course's vite.config.ts is just:
//
//   import { courseVite } from "../../kit/vite";
//   export default courseVite(import.meta.dirname);
import react from "@vitejs/plugin-react";
import type { UserConfig } from "vite";
import { courseAliases } from "./aliases.mjs";

export function courseVite(courseRoot: string): UserConfig {
  return {
    root: courseRoot,
    plugins: [react()],
    resolve: { alias: courseAliases(courseRoot) },
    build: { outDir: "dist/client" },
  };
}

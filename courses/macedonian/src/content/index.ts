import type { Lesson, Module } from "./types";
import { module1 } from "./module1";
import { module2 } from "./module2";
import { module3 } from "./module3";
import { module4 } from "./module4";
import { module5 } from "./module5";
import { module6 } from "./module6";
import { module7 } from "./module7";
import { module8 } from "./module8";

export * from "./types";

export const modules: Module[] = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
];

export const lessonsById = new Map<string, Lesson>();
export const moduleByLessonId = new Map<string, Module>();
const orderedLessons: Lesson[] = [];

for (const mod of modules) {
  for (const lesson of mod.lessons) {
    lessonsById.set(lesson.id, lesson);
    moduleByLessonId.set(lesson.id, mod);
    orderedLessons.push(lesson);
  }
}

export const allLessons = orderedLessons;

export const lessonOrder = new Map<string, number>(
  orderedLessons.map((l, i) => [l.id, i])
);

// The course is meant to be done in order - concepts and vocabulary are
// gated lesson-by-lesson by the validator, so jumping ahead isn't just a
// pedagogy nicety to skip, it breaks the "you already know these words"
// premise. This finds how far a learner has actually gotten: the index of
// the first lesson they haven't completed. Everything before it is a
// finished lesson open for replay; everything after it is out of reach
// regardless of payment - the paywall only ever shows up right at this
// frontier, never further out.
export function firstIncompleteIndex(isCompleted: (lessonId: string) => boolean): number {
  for (let i = 0; i < orderedLessons.length; i++) {
    if (!isCompleted(orderedLessons[i].id)) return i;
  }
  return orderedLessons.length;
}

export function nextLessonAfter(lessonId: string): Lesson | null {
  const idx = orderedLessons.findIndex((l) => l.id === lessonId);
  if (idx === -1 || idx === orderedLessons.length - 1) return null;
  return orderedLessons[idx + 1];
}

// Modules 1-2 (letters + first grammar) are free; modules 3-8 require the
// one-time unlock. Mirrors the server-side check in POST /api/progress.
export function isFreeLesson(lessonId: string): boolean {
  return /^m[12]l/.test(lessonId);
}

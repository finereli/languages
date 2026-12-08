// Everything the content scripts need from a course, in one bundle.
// Built by load-course.mjs with the course's @course aliases.
export { modules } from "@course/content";
export * from "@course/pedagogy";
export { language, parallels, validation } from "@course/language";
export { langNotes, itemOwnText, targetWords, NOTE_LOCALES } from "@kit/content/lang-notes";

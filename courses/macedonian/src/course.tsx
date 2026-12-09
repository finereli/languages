// Finer Macedonian: branding and copy for the kit app. See kit/src/course.ts.
import type { CourseConfig } from "@kit/course";

// The Macedonian sun: a gold disc with eight rays on a red field.
function Sun({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" fill="#D20000" />
      <g fill="#FFE600">
        <circle cx="32" cy="32" r="11" />
        <path d="M32 0h9L36 20h-8zM32 64h-9l5-20h8zM0 32v-9l20 5v8zM64 32v9l-20-5v-8zM5 5l7-5 12 17-6 6zM59 59l-7 5-12-17 6-6zM59 5l5 7-17 12-6-6zM5 59l-5-7 17-12 6 6z" />
      </g>
    </svg>
  );
}

export const course: CourseConfig = {
  appName: "Finer Macedonian",
  storageKey: "ajde",
  Logo: Sun,
  tagline: "Learn Macedonian by thinking, not memorizing",
  loginIntro: (
    <>
      A complete beginner's course in the spirit of the <em>Language Transfer</em> thinking method,
      adapted for reading and writing, with audio for every phrase. Built for English speakers;
      optional Hebrew, Russian and Bulgarian parallels throughout.
    </>
  ),
  loginPoints: [
    "Short lessons that build real sentences from minute one",
    "Type answers in Latin letters and they turn into Cyrillic",
    "Tap any phrase to hear it pronounced",
    "Your progress syncs across devices",
  ],
  methodNotes: (
    <>
      <p>
        Language Transfer has no Macedonian course either, and it's audio-first. This app adapts
        the approach to <strong>reading and writing</strong>: you read the teacher's
        explanations as notes, and you type your answers instead of saying them. Every Macedonian phrase still
        has audio (tap the speaker), so your ear develops alongside your hands.
      </p>
      <p>
        The course draws parallels from <strong>English</strong> and <strong>Hebrew</strong>, and
        optionally <strong>Russian</strong> and <strong>Bulgarian</strong> (toggle them in
        Settings), which share much of Macedonian's vocabulary while differing in surprising,
        useful ways.
      </p>
    </>
  ),
  phrases: { correct: "Правилно!", bravo: "Браво!", courseEnd: "Неверојатно!" },
  levels: [
    { title: "Почетник", titleEn: "Newcomer", floor: 0 },
    { title: "Ученик", titleEn: "Student", floor: 300 },
    { title: "Пријател", titleEn: "Friend", floor: 700 },
    { title: "Патник", titleEn: "Traveler", floor: 1200 },
    { title: "Раскажувач", titleEn: "Storyteller", floor: 2000 },
    { title: "Мудрец", titleEn: "Sage", floor: 3000 },
  ],
  // "Instant Macedonian", first lesson of module 2: early enough that losing
  // this browser's progress would sting.
  signinNudgeLesson: "m2l1",
};

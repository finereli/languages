// Finer Bulgarian: branding and copy for the kit app. See kit/src/course.ts.
import type { CourseConfig } from "@kit/course";

// The Bulgarian tricolour: white, green, red.
function Flag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="22" fill="#ffffff" />
      <rect y="21" width="64" height="22" fill="#00966e" />
      <rect y="42" width="64" height="22" fill="#d62612" />
    </svg>
  );
}

export const course: CourseConfig = {
  appName: "Finer Bulgarian",
  storageKey: "hayde",
  Logo: Flag,
  tagline: "Learn Bulgarian by thinking, not memorizing",
  loginIntro: (
    <>
      A complete beginner's course in the spirit of the <em>Language Transfer</em> thinking method,
      adapted for reading and writing, with audio for every phrase. Built for English speakers;
      optional Hebrew and Russian parallels throughout.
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
        Language Transfer has no Bulgarian course, and it's audio-first. This app adapts the
        approach to <strong>reading and writing</strong>: you read the teacher's explanations
        as notes, and you type your answers instead of saying them. Every Bulgarian phrase still has
        audio (tap the speaker), so your ear develops alongside your hands.
      </p>
      <p>
        The course draws parallels from <strong>English</strong> and <strong>Hebrew</strong>, and
        optionally <strong>Russian</strong> (toggle it in Settings), which shares much of
        Bulgarian's vocabulary while differing in surprising, useful ways.
      </p>
    </>
  ),
  phrases: { correct: "Правилно!", bravo: "Браво!", courseEnd: "Невероятно!" },
  levels: [
    { title: "Новак", titleEn: "Newcomer", floor: 0 },
    { title: "Ученик", titleEn: "Student", floor: 300 },
    { title: "Приятел", titleEn: "Friend", floor: 700 },
    { title: "Пътешественик", titleEn: "Traveler", floor: 1200 },
    { title: "Разказвач", titleEn: "Storyteller", floor: 2000 },
    { title: "Мъдрец", titleEn: "Sage", floor: 3000 },
  ],
  signinNudgeLesson: "m1l1",
};

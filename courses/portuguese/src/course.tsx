// Bora!: branding and copy for the kit app. See kit/src/course.ts.
import type { CourseConfig } from "@kit/course";
import { RESPELLING_KEY } from "./pronunciation";

// An azulejo: a blue-and-white tile, a quarter of a pattern in each corner.
function Tile({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" fill="#F7F4EC" />
      <g fill="none" stroke="#1F4E9C" strokeWidth="4">
        <rect x="2" y="2" width="60" height="60" />
        <circle cx="32" cy="32" r="12" />
        <path d="M2 18A16 16 0 0 0 18 2M46 2a16 16 0 0 0 16 16M62 46a16 16 0 0 0-16 16M18 62A16 16 0 0 0 2 46" />
      </g>
      <g fill="#1F4E9C">
        <path d="M32 14l4 10h-8zM32 50l-4-10h8zM14 32l10-4v8zM50 32l-10 4v-8z" />
        <circle cx="32" cy="32" r="4" />
      </g>
    </svg>
  );
}

export const course: CourseConfig = {
  appName: "Bora!",
  storageKey: "bora",
  Logo: Tile,
  tagline: "Learn European Portuguese by thinking, not memorizing",
  loginIntro: (
    <>
      A beginner's course in European Portuguese, the Portuguese of Portugal, in the spirit of
      the <em>Language Transfer</em> thinking method. You build sentences instead of memorizing
      them, and you hear every one.
    </>
  ),
  loginPoints: [
    "Short lessons that build real sentences from the first day",
    "Hear it, type it: train your ear for the vowels people in Portugal swallow",
    "Tap any phrase to hear it said",
    "Your progress syncs across devices",
  ],
  methodNotes: (
    <>
      <p>
        Language Transfer teaches by audio. This app adapts the approach to{" "}
        <strong>reading and writing</strong>: you read the teacher's explanations as notes, and
        you type your answers instead of saying them. Every Portuguese phrase has audio (tap the speaker).
      </p>
      <p>
        Portuguese is written more clearly than it's spoken. Once you know the rules you can say
        almost any word you read, but you often can't write a word you hear. So some exercises
        play a phrase and ask you to type it. That's the hard direction, and it's the one you
        need when a neighbour talks to you.
      </p>
      <p>
        Everything here is the Portuguese of Portugal: <strong>tu</strong> with friends,{" "}
        <strong>estou a falar</strong>, <strong>autocarro</strong>, <strong>pequeno-almoço</strong>.
        If you've heard Brazilian Portuguese, expect it to sound different.
      </p>
      <h3>How the course writes sounds</h3>
      <p>
        The green respellings come from the European Portuguese pronunciations in Wiktionary,
        turned into English letters by one fixed table, so the same sound is always written the
        same way. Tap one to see the original in the International Phonetic Alphabet.
      </p>
      <table className="respelling-key">
        <tbody>
          {RESPELLING_KEY.map(([symbol, sound]) => (
            <tr key={symbol}>
              <td><strong>{symbol}</strong></td>
              <td>{sound}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  ),
  phrases: { correct: "Certo!", bravo: "Muito bem!", courseEnd: "Parabéns!" },
  levels: [
    { title: "Novato", titleEn: "Newcomer", floor: 0 },
    { title: "Aluno", titleEn: "Student", floor: 300 },
    { title: "Vizinho", titleEn: "Neighbour", floor: 700 },
    { title: "Amigo", titleEn: "Friend", floor: 1200 },
    { title: "Conversador", titleEn: "Talker", floor: 2000 },
    { title: "Sábio", titleEn: "Sage", floor: 3000 },
  ],
  // First lesson of module 2, where real sentences start: early enough that
  // losing this browser's progress would sting.
  signinNudgeLesson: "m2l1",
};

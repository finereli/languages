// What a course hands the kit. Two files in each course implement it:
//
// - src/language.ts exports `language` (LanguageSpec), `parallels` and
//   `validation`. Plain TypeScript, no JSX: the content validator and the
//   report scripts load it too.
// - src/course.tsx exports `course` (CourseConfig): branding, copy and the
//   few target-language words the UI uses.
//
// The kit imports both through the `@course` alias (see kit/vite.ts), so the
// app reads them as plain module constants.

import type { ComponentType, ReactNode } from "react";

export interface TranslitSpec {
  /** Multi-letter Latin sequences, longest first: ["dzh", "џ"], ["sh", "ш"]. */
  multi: [string, string][];
  /** Single Latin letters. */
  single: Record<string, string>;
  /** Settings toggle title, e.g. "Latin → Cyrillic typing". */
  label: string;
  /** Settings toggle description. */
  description: string;
}

export interface LanguageSpec {
  /** English name: "Macedonian". */
  name: string;
  /** BCP 47 tag for lang attributes: "mk", "bg", "pt-PT". */
  code: string;
  /**
   * Matches one target-language word (must have the g flag). Used to pull
   * target words out of answers and notes. For a Latin-script language it
   * also matches English words, so only apply it to target-language text.
   */
  wordPattern: RegExp;
  /**
   * Matches a character that can only be the target language (Cyrillic).
   * Latin-script languages leave it out, and the kit then never guesses
   * which text is target language from its script.
   */
  scriptPattern?: RegExp;
  /** Lowercase and fold a word for vocabulary lookups. */
  normalizeWord(word: string): string;
  /**
   * Fold applied to answers before comparing them. Keep anything the
   * learner must get right (Macedonian ќ vs к); drop what they needn't
   * type (Macedonian grave accents).
   */
  foldAnswer(text: string): string;
  /**
   * A looser fold, for languages where a missing diacritic is a real
   * mistake but a small one (Portuguese nao for não). An answer that only
   * matches after this fold counts as "almost", and the reveal shows the
   * correct spelling.
   */
  looseFold?(text: string): string;
  /** Latin-to-target typing, for non-Latin scripts. */
  translit?: TranslitSpec;
  /** Buttons under the answer box for letters a phone keyboard lacks. */
  helperChars: string[];
  /**
   * Generated pronunciation, for languages whose spelling doesn't show how a
   * word sounds. Content writes [[word]] and the app shows respell(word);
   * [[word@2]] shows the respelling
   * with the stress moved to syllable 2 (for stress quizzes). Without this
   * field, [[word]] renders as the plain word.
   */
  pronounce?: {
    respell(text: string, stressAt?: number): string | undefined;
    /**
     * What [[word]] shows. "respelling" (the default) shows respell(word).
     * "word" shows the word itself, in green, and plays it when tapped: the
     * respelling is then only used by the course's own checks.
     */
    display?: "respelling" | "word";
  };
}

export interface ParallelSpec {
  /** Code used in content fields and the settings store: "he", "ru", "bg". */
  code: "he" | "ru" | "bg";
  /** "Hebrew". */
  label: string;
  /** Settings toggle description. */
  description: string;
  /** On for learners who never touched the toggle. */
  defaultOn: boolean;
  /**
   * Short words of this language spelled like target-language words the
   * course teaches later (Russian он, от). The validator lets notes quote
   * them before the course teaches the target-language homograph.
   */
  homographs?: string[];
}

export interface ValidationSpec {
  /**
   * Lessons exempt from vocabulary gating and note-quoting checks, like a
   * script module where learners type letters, not words: /^m1l/.
   */
  exemptLessons?: RegExp;
  /**
   * Closed-class words always available once their grammar is taught:
   * pronouns, particles, small numbers.
   */
  closedClass: string[];
  /** Names of people and places, always allowed in answers. */
  properNames: string[];
  /**
   * How parallel-note problems count: a note hidden by another, two notes
   * on one item, a note quoting forms not taught yet. "error" (default)
   * fails the suite; "warn" reports them for a course whose notes predate
   * these checks.
   */
  noteChecks?: "error" | "warn";
}

export interface Level {
  /** Target-language title: "Почетник". */
  title: string;
  /** English gloss: "Newcomer". */
  titleEn: string;
  floor: number;
}

export interface CourseConfig {
  /** "Finer Macedonian" - app name in the header, splash and login. */
  appName: string;
  /**
   * Prefix for localStorage and IndexedDB keys ("ajde"). Match the worker's
   * APP_ID, and never change it on a deployed course: learners would lose
   * cached audio and preferences.
   */
  storageKey: string;
  /**
   * Bump to make devices fetch audio again instead of replaying what they
   * cached (after a change to how the worker makes it). Unset keeps the
   * cache as it is.
   */
  audioCacheVersion?: string;
  /** Header, splash and login logo. */
  Logo: ComponentType<{ className?: string }>;
  /** Under the app name on the login page. */
  tagline: string;
  /** Login page paragraph. */
  loginIntro: ReactNode;
  /** Login page bullet points. */
  loginPoints: string[];
  /** Course-specific paragraphs for the Method page, after the shared intro. */
  methodNotes: ReactNode;
  /** The few target-language words the UI uses. */
  phrases: {
    /** Exercise verdict: "Правилно!" */
    correct: string;
    /** Lesson complete: "Браво!" */
    bravo: string;
    /** Last lesson complete: "Неверојатно!" */
    courseEnd: string;
  };
  levels: Level[];
  /**
   * Lesson after which a guest is nudged to sign in with Google: early
   * enough that losing this browser's progress would sting.
   */
  signinNudgeLesson?: string;
}

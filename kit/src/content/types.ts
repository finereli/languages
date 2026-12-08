// Course content model.
//
// Note bodies and exercise prompts support a small markdown subset:
// **bold**, *italic*, `- ` bullet lines, and blank-line paragraph breaks.
// Target-language text in **bold** inside notes is what the learner should
// focus on.
//
// All notes and after-text are written in English (primary language).
// The `he`, `ru` and `bg` fields hold optional parallels for Hebrew,
// Russian and Bulgarian speakers; each shows only when the course offers
// that parallel (language.ts) and the learner has it turned on.

/** Optional parallel-language notes. */
export interface ParallelNotes {
  he?: string;
  ru?: string;
  bg?: string;
}

/** Concept-graph tags, checked by the validator (see kit/docs). */
export interface ConceptTags {
  introduces?: string[];
  requires?: string[];
  reviews?: string[];
}

export interface NoteItem extends ParallelNotes, ConceptTags {
  type: "note";
  title?: string;
  body: string;
  /** Target-language phrases to render as tappable audio chips under the note. */
  speak?: string[];
}

export interface ExerciseItem extends ParallelNotes, ConceptTags {
  type: "exercise";
  /** e.g. "How would you say: **I want to speak Macedonian**?" */
  prompt: string;
  /** Canonical answer, shown after checking. */
  answer: string;
  /** Alternative answers accepted as fully correct. */
  accept?: string[];
  /** Shown on demand before answering. */
  hint?: string;
  /** Teaching comment shown after the reveal. */
  after?: string;
  /**
   * Text to speak after the reveal. Defaults to the answer: in a course
   * with a scriptPattern (Cyrillic), only when the answer is in that
   * script. Set false when the answer is English.
   */
  speak?: string | false;
}

export interface ChoiceItem extends ParallelNotes, ConceptTags {
  type: "choice";
  prompt: string;
  options: string[];
  correct: number;
  after?: string;
  speak?: string;
}

/**
 * Hear it, type it: the app plays `answer` and the learner types what they
 * heard. For languages whose spelling doesn't follow from the sound
 * (Portuguese, French, English), this trains the ear and the spelling
 * together. Nothing about the answer is shown until it's checked.
 */
export interface ListenItem extends ParallelNotes, ConceptTags {
  type: "listen";
  /** Target-language text that is spoken, and that the learner types. */
  answer: string;
  /** Other spellings accepted as fully correct. */
  accept?: string[];
  /** Defaults to "Type what you hear." */
  prompt?: string;
  /** Shown on demand before answering. */
  hint?: string;
  /** Teaching comment shown after the reveal; often the meaning. */
  after?: string;
}

export type Item = NoteItem | ExerciseItem | ChoiceItem | ListenItem;

export interface Lesson {
  id: string;
  title: string;
  subtitle?: string;
  items: Item[];
}

export interface Module {
  id: string;
  title: string;
  blurb: string;
  lessons: Lesson[];
}

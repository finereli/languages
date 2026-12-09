import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { course } from "@course/course";
import {
  firstIncompleteIndex,
  lessonOrder,
  lessonsById,
  nextLessonAfter,
  type ChoiceItem,
  type ExerciseItem,
  type ListenItem,
  type NoteItem,
} from "../../content";
import { emptyNotes, langNotes, NOTE_LOCALES } from "../../content/lang-notes";
import { IconArrowRight, IconChevronLeft, IconLightbulb, IconSparkles, IconVolume, IconX } from "../components/Icons";
import { checkAnswer, exerciseSpeakText, finalizeTranslit, type CheckResult } from "../check";
import { AnswerInput, useTranslitPref } from "../components/AnswerInput";
import { Rich, renderInline } from "../components/Rich";
import { SpeakButton } from "../components/SpeakButton";
import { playTTS } from "../audio";
import { useApp } from "../store";

const SIGNIN_PROMPT_DISMISSED_KEY = `${course.storageKey}-signin-prompt-dismissed`;

const XP_FIRST_TRY = 10;
const XP_ALMOST = 7;
const XP_RETRY = 4;
const XP_CHOICE = 5;
const XP_LESSON_COMPLETE = 20;

interface ItemOutcome {
  xp: number;
  correct: number;
  wrong: number;
  attempts?: number;
  hintUsed?: boolean;
}

export function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const lesson = id ? lessonsById.get(id) : undefined;
  const { user, config, progress, recordProgress, resetLesson } = useApp();

  const [index, setIndex] = useState(0);
  const [session, setSession] = useState({ correct: 0, wrong: 0, xp: 0 });
  const [finished, setFinished] = useState(false);
  const [pendingReset, setPendingReset] = useState(false);
  const [signinDismissed, setSigninDismissed] = useState(() => {
    try {
      return localStorage.getItem(SIGNIN_PROMPT_DISMISSED_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!lesson) return;
    const saved = progress.get(lesson.id);
    const canResume =
      saved && !saved.completedAt && saved.nextItem > 0 && saved.nextItem < lesson.items.length;
    setIndex(canResume ? saved.nextItem : 0);
    setSession({ correct: 0, wrong: 0, xp: 0 });
    setFinished(false);
    setPendingReset(!!(saved && saved.completedAt));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id]);

  if (!lesson || !user) {
    return (
      <div className="page">
        <p>Lesson not found.</p>
        <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><IconChevronLeft size={16} /> Back home</Link>
      </div>
    );
  }

  // Mirrors Home.tsx's row logic: a completed lesson (however it was
  // reached) stays open for replay; anything not yet reached is off
  // limits, so a bookmarked or typed-in URL can't skip ahead either.
  const completed = Boolean(progress.get(lesson.id)?.completedAt);
  const idx = lessonOrder.get(lesson.id) ?? -1;
  const frontier = firstIncompleteIndex((lid) => Boolean(progress.get(lid)?.completedAt));
  if (!completed && idx > frontier) {
    return <Navigate to="/" replace />;
  }

  const isDev = location.hostname === "localhost";
  const total = lesson.items.length;
  const item = lesson.items[Math.min(index, total - 1)];
  const isPracticeAgain = pendingReset && index === 0;

  const goBack = () => {
    if (index > 0) {
      setIndex(index - 1);
      window.scrollTo({ top: 0 });
    }
  };

  const advance = (outcome: ItemOutcome) => {
    if (isPracticeAgain) {
      resetLesson(lesson.id);
      setPendingReset(false);
    }
    const nextIndex = index + 1;
    const isLast = nextIndex >= total;
    const xpDelta = outcome.xp + (isLast ? XP_LESSON_COMPLETE : 0);
    recordProgress({
      lessonId: lesson.id,
      nextItem: nextIndex,
      totalItems: total,
      correctDelta: outcome.correct,
      wrongDelta: outcome.wrong,
      xpDelta,
      completed: isLast,
      item: {
        index,
        type: item.type,
        outcome: outcome.correct ? "correct" : outcome.wrong ? "wrong" : "skipped",
        attempts: outcome.attempts ?? 1,
        hintUsed: outcome.hintUsed ?? false,
      },
    });
    setSession((s) => ({
      correct: s.correct + outcome.correct,
      wrong: s.wrong + outcome.wrong,
      xp: s.xp + xpDelta,
    }));
    if (isLast) setFinished(true);
    else setIndex(nextIndex);
    window.scrollTo({ top: 0 });
  };

  if (finished) {
    const next = nextLessonAfter(lesson.id);
    const showSigninNudge =
      lesson.id === course.signinNudgeLesson &&
      user.isGuest &&
      config?.googleConfigured &&
      !signinDismissed;
    const dismissNudge = () => {
      try {
        localStorage.setItem(SIGNIN_PROMPT_DISMISSED_KEY, "1");
      } catch {
        // Best-effort; worst case the nudge shows again on a replay.
      }
      setSigninDismissed(true);
    };
    return (
      <div className="page lesson-done">
        <div className="done-card">
          <div className="done-icon" aria-hidden><IconSparkles size={48} /></div>
          <h1>{course.phrases.bravo} Lesson complete</h1>
          <p className="done-stats">
            {session.correct} right · {session.wrong} slips · <b>+{session.xp} XP</b>
          </p>
          {showSigninNudge && (
            <div className="signin-nudge">
              <p>
                Sign in with Google to keep this progress saved - right now it only lives in
                this browser.
              </p>
              <a className="btn btn-primary btn-google" href="/api/auth/login">
                Sign in with Google
              </a>
              <button className="btn btn-ghost btn-small" onClick={dismissNudge}>
                Not now
              </button>
            </div>
          )}
          <div className="done-actions">
            {next ? (
              <Link className="btn btn-primary" to={`/lesson/${next.id}`}>
                Next: {renderInline(next.title, "next")} <IconArrowRight size={16} />
              </Link>
            ) : (
              <p>You've reached the end of the course. {course.phrases.courseEnd}</p>
            )}
            <Link className="btn btn-ghost" to="/">
              Back home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page lesson">
      <header className="lesson-header">
        <Link to="/" className="lesson-back" aria-label="Back to lessons"><IconX size={18} /></Link>
        <div className="progress-track" role="progressbar" aria-valuenow={index} aria-valuemax={total}>
          <div className="progress-fill" style={{ width: `${(index / total) * 100}%` }} />
        </div>
        <button
          className="step-back-btn"
          onClick={goBack}
          disabled={index === 0}
          aria-label="Previous step"
        >
          <IconChevronLeft size={18} />
        </button>
        <span className="lesson-counter">
          {index + 1}/{total}
        </span>
        {isDev && (
          <button
            className="btn btn-ghost"
            style={{ padding: "2px 8px", fontSize: 12, marginLeft: 4 }}
            onClick={() => advance({ xp: 0, correct: 0, wrong: 0 })}
          >
            Skip
          </button>
        )}
      </header>

      <h1 className="lesson-name">{renderInline(lesson.title, "lt")}</h1>

      {item.type === "note" && (
        <NoteView
          key={`${lesson.id}-${index}`}
          item={item}
          lessonId={lesson.id}
          itemIndex={index}
          onContinue={() => advance({ xp: 0, correct: 0, wrong: 0 })}
          continueLabel={isPracticeAgain ? "Practice again" : undefined}
        />
      )}
      {(item.type === "exercise" || item.type === "listen") && (
        <ExerciseView
          key={`${lesson.id}-${index}`}
          item={item}
          lessonId={lesson.id}
          itemIndex={index}
          onComplete={advance}
          continueLabel={isPracticeAgain ? "Practice again" : undefined}
        />
      )}
      {item.type === "choice" && (
        <ChoiceView
          key={`${lesson.id}-${index}`}
          item={item}
          lessonId={lesson.id}
          itemIndex={index}
          onComplete={advance}
          continueLabel={isPracticeAgain ? "Practice again" : undefined}
        />
      )}
    </div>
  );
}

function ItemFooter({
  item,
  lessonId,
  itemIndex,
  onContinue,
  continueLabel,
}: {
  item: { type: string; after?: string };
  lessonId: string;
  itemIndex: number;
  onContinue: () => void;
  continueLabel?: string;
}) {
  const { parallelOn } = useApp();
  const notes = useMemo(() => {
    const lesson = lessonsById.get(lessonId);
    return lesson ? langNotes(lesson, itemIndex) : emptyNotes();
  }, [lessonId, itemIndex]);
  return (
    <>
      {item.after && <Rich text={item.after} className="after-note" />}
      {NOTE_LOCALES.filter(parallelOn).map((code) =>
        notes[code].map((n, i) => <LangNote key={`${code}-${i}`} badge={code.toUpperCase()} text={n.text} />)
      )}
      <button className="btn btn-primary btn-continue" onClick={onContinue}>
        {continueLabel ?? "Continue"}
      </button>
    </>
  );
}

function LangNote({ badge, text }: { badge: string; text: string }) {
  return (
    <div className="lang-note">
      <span className={`lang-badge lang-badge-${badge.toLowerCase()}`}>{badge}</span>
      <Rich text={text} />
    </div>
  );
}

function NoteView({
  item,
  lessonId,
  itemIndex,
  onContinue,
  continueLabel,
}: {
  item: NoteItem;
  lessonId: string;
  itemIndex: number;
  onContinue: () => void;
  continueLabel?: string;
}) {
  useEnterKey(onContinue);
  return (
    <div className="card item-card">
      {item.title && <h2 className="note-title">{renderInline(item.title, "nt")}</h2>}
      <Rich text={item.body} className="note-body" />
      {item.speak && item.speak.length > 0 && (
        <div className="speak-row">
          {item.speak.map((s) => (
            <SpeakButton key={s} text={s} label={s} />
          ))}
        </div>
      )}
      <ItemFooter item={item} lessonId={lessonId} itemIndex={itemIndex} onContinue={onContinue} continueLabel={continueLabel} />
    </div>
  );
}

function useEnterKey(handler: () => void) {
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Enter") return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      handler();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handler]);
}

type ExercisePhase =
  | { kind: "answering"; attempted: boolean }
  | { kind: "solved"; result: CheckResult; attempted: boolean }
  | { kind: "revealed" };

// Exercises and listen items share everything but the prompt: a listen
// item plays its answer instead of showing a prompt, and speaks it again
// on the reveal.
function ExerciseView({
  item,
  lessonId,
  itemIndex,
  onComplete,
  continueLabel,
}: {
  item: ExerciseItem | ListenItem;
  lessonId: string;
  itemIndex: number;
  onComplete: (outcome: ItemOutcome) => void;
  continueLabel?: string;
}) {
  const [translit] = useTranslitPref();
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<ExercisePhase>({ kind: "answering", attempted: false });
  const [showHint, setShowHint] = useState(false);

  const isListen = item.type === "listen";
  const speakText = item.type === "listen" ? item.answer : exerciseSpeakText(item);
  const settled = phase.kind === "solved" ? phase.result === "correct" : phase.kind === "revealed";

  const attempted = phase.kind !== "revealed" && phase.attempted;

  const check = () => {
    if (settled) return;
    const cleaned = finalizeTranslit(value);
    setValue(cleaned);
    if (!cleaned.trim()) return;
    const result = checkAnswer(cleaned, item.answer, item.accept);
    if (result === "wrong") {
      if (!attempted) {
        setPhase({ kind: "answering", attempted: true });
        setShowHint(true);
      } else {
        setPhase({ kind: "revealed" });
      }
    } else {
      setPhase({ kind: "solved", result, attempted });
    }
  };

  const outcome = (): ItemOutcome => {
    if (phase.kind === "solved") {
      const xp = phase.attempted ? XP_RETRY : phase.result === "correct" ? XP_FIRST_TRY : XP_ALMOST;
      return { xp, correct: 1, wrong: phase.attempted ? 1 : 0, attempts: phase.attempted ? 2 : 1, hintUsed: showHint };
    }
    return { xp: 0, correct: 0, wrong: 1, attempts: 2, hintUsed: showHint };
  };

  useEnterKey(() => {
    if (settled) onComplete(outcome());
  });

  return (
    <div className="card item-card">
      {isListen ? (
        <ListenPrompt text={item.answer} prompt={item.prompt} />
      ) : (
        <Rich text={item.prompt} className="exercise-prompt" />
      )}

      <AnswerInput
        value={value}
        onChange={(v) => setValue(v)}
        onSubmit={settled ? () => onComplete(outcome()) : check}
        translit={translit}
        disabled={settled}
      />

      {!settled && (
        <div className="exercise-actions">
          <button className="btn btn-primary" onClick={check} disabled={!value.trim()}>
            Check
          </button>
          {item.hint && !showHint && phase.kind === "answering" && (
            <button className="btn btn-ghost" onClick={() => setShowHint(true)}>
              Hint
            </button>
          )}
          {phase.kind === "answering" && phase.attempted && (
            <button className="btn btn-ghost" onClick={() => setPhase({ kind: "revealed" })}>
              Show answer
            </button>
          )}
        </div>
      )}

      {item.hint && showHint && phase.kind === "answering" && (
        <div className="hint-box"><IconLightbulb size={16} /> {item.hint}</div>
      )}
      {phase.kind === "answering" && phase.attempted && (
        <div className="verdict verdict-wrong">Not quite. Try once more.</div>
      )}

      {phase.kind === "solved" && (
        <div className={`verdict ${phase.result === "correct" ? "verdict-correct" : "verdict-almost"}`}>
          <div className="verdict-line">
            {phase.result === "correct" ? `${course.phrases.correct} Correct.` : "Almost. Compare:"}
          </div>
          <div className="answer-reveal">
            <span className="answer-target">{item.answer}</span>
            {speakText && <SpeakButton text={speakText} />}
          </div>
        </div>
      )}

      {phase.kind === "revealed" && (
        <div className="verdict verdict-wrong">
          <div className="verdict-line">The answer is:</div>
          <div className="answer-reveal">
            <span className="answer-target">{item.answer}</span>
            {speakText && <SpeakButton text={speakText} />}
          </div>
        </div>
      )}

      {settled && (
        <ItemFooter item={item} lessonId={lessonId} itemIndex={itemIndex} onContinue={() => onComplete(outcome())} continueLabel={continueLabel} />
      )}
    </div>
  );
}

function ChoiceView({
  item,
  lessonId,
  itemIndex,
  onComplete,
  continueLabel,
}: {
  item: ChoiceItem;
  lessonId: string;
  itemIndex: number;
  onComplete: (outcome: ItemOutcome) => void;
  continueLabel?: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const settled = picked !== null;
  const gotIt = picked === item.correct;

  const choiceOutcome = (): ItemOutcome =>
    gotIt ? { xp: XP_CHOICE, correct: 1, wrong: 0, attempts: 1 } : { xp: 0, correct: 0, wrong: 1, attempts: 1 };

  useEnterKey(() => {
    if (settled) onComplete(choiceOutcome());
  });

  return (
    <div className="card item-card">
      <Rich text={item.prompt} className="exercise-prompt" />
      <div className="choices">
        {item.options.map((opt, i) => {
          let cls = "choice-btn";
          if (settled && i === item.correct) cls += " choice-correct";
          else if (settled && i === picked) cls += " choice-wrong";
          return (
            <button key={i} className={cls} disabled={settled} onClick={() => setPicked(i)}>
              {renderInline(opt, `o${i}`)}
            </button>
          );
        })}
      </div>
      {settled && (
        <div className={`verdict ${gotIt ? "verdict-correct" : "verdict-wrong"}`}>
          <div className="verdict-line">
            {gotIt ? course.phrases.correct : `Right answer: ${item.options[item.correct]}`}
          </div>
          {item.speak && (
            <div className="answer-reveal">
              <span className="answer-target">{item.speak}</span>
              <SpeakButton text={item.speak} />
            </div>
          )}
        </div>
      )}
      {settled && (
        <ItemFooter
          item={item}
          lessonId={lessonId}
          itemIndex={itemIndex}
          onContinue={() => onComplete(choiceOutcome())}
          continueLabel={continueLabel}
        />
      )}
    </div>
  );
}

// Plays the phrase once on arrival (when the browser allows it), with
// buttons to replay at normal and slow speed. Deliberately no text and no
// title attribute: the point is to hear it, not read it.
function ListenPrompt({ text, prompt }: { text: string; prompt?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");

  const play = async (rate: number) => {
    setState("loading");
    try {
      await playTTS(text, rate);
      setState("idle");
    } catch {
      setState("error");
    }
  };

  useEffect(() => {
    // Autoplay can be refused before the first tap; the buttons cover that.
    playTTS(text).catch(() => {});
  }, [text]);

  return (
    <div className="listen-prompt">
      <Rich text={prompt ?? "Type what you hear."} className="exercise-prompt" />
      <div className="listen-buttons">
        <button type="button" className="btn btn-primary listen-play" onClick={() => void play(1)} aria-label="Play again">
          <IconVolume size={22} /> {state === "loading" ? "…" : "Play"}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => void play(0.7)} aria-label="Play slowly">
          Slow
        </button>
      </div>
      {state === "error" && <div className="hint-box">Couldn't play the audio. Check your connection and try again.</div>}
    </div>
  );
}

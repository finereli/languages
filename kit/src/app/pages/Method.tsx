import { course } from "@course/course";
import { PageHeader } from "../components/PageHeader";

export function Method() {
  return (
    <div className="page method">
      <PageHeader title="About the method" />
      <section className="card prose">
        <p>
          This course is inspired by <strong>Language Transfer</strong>, the free audio courses
          created by Mihalis Eleftheriou. The heart of that approach, often called the{" "}
          <em>thinking method</em>, is that you never memorize lists. Instead, a teacher shows
          you how the language works, connects it to what you already know, and immediately asks
          you to <em>build</em> something with it. Working out each answer takes a little effort, and
          that effort is what makes you remember it.
        </p>
        {course.methodNotes}
        <h2>How to use it</h2>
        <ul>
          <li>
            <strong>Guess before you check.</strong> Being almost right and getting corrected
            beats reading the answer. Wrong answers cost nothing.
          </li>
          <li>
            <strong>Work in short sessions.</strong> One lesson at a time. The streak is there to
            reward showing up, not bingeing.
          </li>
          <li>
            <strong>Say it out loud.</strong> Type the answer, then play the audio and repeat it.
          </li>
          <li>
            <strong>Replay old lessons</strong> whenever answers stop feeling automatic.
            Lessons you've finished stay open.
          </li>
        </ul>
        <p className="method-credit">
          If you enjoy this way of learning, check out{" "}
          <a href="https://www.languagetransfer.org" target="_blank" rel="noreferrer">
            languagetransfer.org
          </a>{" "}
          and support the original project.
        </p>
      </section>
    </div>
  );
}

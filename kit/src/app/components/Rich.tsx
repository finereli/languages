import { Fragment, useState, type ReactNode } from "react";
import { language } from "@course/language";

// Renders the mini-markdown used in course content:
// paragraphs (blank line), bullet lists ("- "), **bold**, *italic*, and
// [[word]] pronunciation chips (see LanguageSpec.pronounce).

// A generated respelling; tap to see the IPA it came from.
function Pron({ text, inert }: { text: string; inert?: boolean }) {
  const [showIpa, setShowIpa] = useState(false);
  const [word, at] = text.split("@");
  const p = language.pronounce;
  if (!p) return <>{word}</>;
  const respelling = p.respell(word, at ? Number(at) : undefined) ?? word;
  if (at || inert) return <span className="pron pron-static">{respelling}</span>;
  return (
    <button
      type="button"
      className="pron"
      onClick={(e) => {
        e.stopPropagation();
        setShowIpa((v) => !v);
      }}
      title={showIpa ? "Show the respelling" : "Show the IPA"}
    >
      {showIpa ? p.ipa(word) ?? word : respelling}
    </button>
  );
}

// inert: render [[word]] as text, for places a button can't go (inside a
// choice button).
export function renderInline(text: string, keyPrefix: string, inert = false): ReactNode[] {
  const nodes: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[\[(.+?)\]\]/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      nodes.push(<strong key={`${keyPrefix}b${i}`}>{renderInline(match[1], `${keyPrefix}b${i}`, inert)}</strong>);
    } else if (match[3] !== undefined) {
      nodes.push(<Pron key={`${keyPrefix}p${i}`} text={match[3]} inert={inert} />);
    } else {
      nodes.push(<em key={`${keyPrefix}i${i}`}>{match[2]}</em>);
    }
    last = match.index + match[0].length;
    i++;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function renderLines(block: string, keyPrefix: string): ReactNode {
  const lines = block.split("\n");
  const out: ReactNode[] = [];
  let bullets: string[] = [];

  const flushBullets = (key: string) => {
    if (!bullets.length) return;
    out.push(
      <ul key={key}>
        {bullets.map((b, j) => (
          <li key={j}>{renderInline(b, `${key}l${j}`)}</li>
        ))}
      </ul>
    );
    bullets = [];
  };

  lines.forEach((line, i) => {
    if (line.startsWith("- ")) {
      bullets.push(line.slice(2));
    } else {
      flushBullets(`${keyPrefix}u${i}`);
      if (line.trim()) {
        out.push(
          <Fragment key={`${keyPrefix}t${i}`}>
            {i > 0 && out.length > 0 ? <br /> : null}
            {renderInline(line, `${keyPrefix}t${i}`)}
          </Fragment>
        );
      }
    }
  });
  flushBullets(`${keyPrefix}uend`);
  return out;
}

export function Rich({ text, className }: { text: string; className?: string }) {
  const blocks = text.split(/\n\n+/);
  return (
    <div className={className}>
      {blocks.map((block, i) =>
        block.trim().startsWith("- ") || block.includes("\n- ") ? (
          <div key={i} className="rich-block">
            {renderLines(block, `b${i}`)}
          </div>
        ) : (
          <p key={i}>{renderLines(block, `b${i}`)}</p>
        )
      )}
    </div>
  );
}

import { Fragment } from "react";

/**
 * Server-renderable ports of the reference site's runtime text-splitting.
 * The original splits text nodes into spans on mount; we precompute the
 * same markup + per-item transition-delay at render time so there is no
 * client-side DOM rewrite (and no hydration mismatch).
 */

const CHAR_STEP = 0.032;
const WORD_STEP = 0.05;

/** Mirrors data-split="char": wraps each character, treats \n as <br>. */
export function SplitChars({ text }: { text: string }) {
  const lines = text.split("\n");
  let idx = 0;
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {[...line].map((ch, i) => {
            if (ch === " ") return " ";
            const delay = `${(idx++ * CHAR_STEP).toFixed(3)}s`;
            return (
              <span className="sp-l" key={i}>
                <span className="sp-i" style={{ transitionDelay: delay }}>
                  {ch}
                </span>
              </span>
            );
          })}
        </Fragment>
      ))}
    </>
  );
}

/** Mirrors data-split="word": wraps each whitespace-delimited word. */
export function SplitWords({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span
            className="sp-w"
            style={{ transitionDelay: `${(i * WORD_STEP).toFixed(3)}s` }}
          >
            {w}
          </span>
        </Fragment>
      ))}
    </>
  );
}

/** Mirrors data-split="word" applied to existing element children (hero meta). */
export function SplitWordItems({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item, i) => (
        <span
          className="sp-w"
          key={item}
          style={{ transitionDelay: `${(i * WORD_STEP).toFixed(3)}s` }}
        >
          {item}
        </span>
      ))}
    </>
  );
}

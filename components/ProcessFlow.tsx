"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { Step } from "@/lib/content";

/** Hover intent: a short wait before a hovered row opens, so sweeping the pointer across rows doesn't flicker them. */
const HOVER_DELAY = 110;

/**
 * The four steps in the homepage "How it works" section (#process), as full-width rows.
 *
 * Every step and item is rendered as HTML, so the content is readable without JavaScript
 * (the closed drawer only applies under `@media (scripting: enabled)`, see globals.css).
 * Hovering a row (mouse), focusing its button (keyboard) or clicking/tapping it fills the row green
 * and opens its drawer, which pushes the rows below down. A click pins it open; Escape or a
 * click elsewhere closes it. Motion is CSS transitions; nothing runs while idle.
 */
export default function ProcessFlow({ steps }: { steps: Step[] }) {
  const [pinned, setPinned] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const active = preview ?? pinned;
  const uid = useId();
  const root = useRef<HTMLOListElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (active === null) return;
    const close = () => {
      setPinned(null);
      setPreview(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [active]);

  const hoverIn = (i: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPreview(i), HOVER_DELAY);
  };
  const hoverOut = (i: number) => {
    window.clearTimeout(timer.current);
    setPreview((p) => (p === i ? null : p));
  };
  const toggle = (i: number) => {
    window.clearTimeout(timer.current);
    if (active === i && pinned === i) {
      setPinned(null);
      setPreview(null);
    } else {
      setPinned(i);
      setPreview(i);
    }
  };

  return (
    <ol className="prows" ref={root}>
      {steps.map((s, i) => {
        const on = active === i;
        const panel = `${uid}-step-${i}`;
        return (
          <li
            key={s.title}
            className={`prow${on ? " is-on" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && hoverIn(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && hoverOut(i)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hoverOut(i);
            }}
            onClick={(e) => {
              // The whole row is a click target, except the open drawer (so its text can be selected).
              if ((e.target as Element).closest(".prow-drawer")) return;
              toggle(i);
            }}
          >
            <h3 className="prow-h">
              <button
                type="button"
                className="prow-btn"
                aria-expanded={on}
                aria-controls={panel}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPreview(i)}
              >
                <span className="num">Step {i + 1}</span>{" "}
                <span className="prow-name">{s.title}</span>
              </button>
            </h3>
            <div className="prow-body">
              <p>{s.text}</p>
              <p className="prow-areas">{s.areas.join(" · ")}</p>
            </div>
            <div className="prow-drawer">
              <div className="prow-clip">
                <ul className="prow-items" id={panel}>
                  {s.items.map((it, j) => (
                    <li key={it.name} style={{ "--j": j } as CSSProperties}>
                      <h4>{it.name}</h4>
                      <p>{it.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

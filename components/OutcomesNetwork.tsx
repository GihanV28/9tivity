"use client";

import gsap from "gsap";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

type Outcome = { name: string; text: string };
type Line = { d: string; x1: number; y1: number; x2: number; y2: number };

/** Grid positions, in the order of `outcomes` in lib/content.ts: Visibility, Customers, Efficiency, Revenue. */
const POS = ["tl", "tr", "bl", "br"] as const;
/** Per-node float: vertical and horizontal travel (px) and period (s). Different periods keep them out of step. */
const FLOAT = [
  { y: 14, x: 8, d: 3.6 },
  { y: -12, x: -9, d: 4.1 },
  { y: -14, x: 7, d: 3.9 },
  { y: 12, x: -8, d: 4.4 },
];
const DESKTOP = "(min-width: 900px)";
const MOTION = `${DESKTOP} and (prefers-reduced-motion: no-preference)`;
const R = 18; // elbow corner radius
const GAP = 18; // space between a label and the end of its line

/** Position of `n` inside `root` from layout offsets, so float transforms don't skew it. */
function posIn(n: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  let cur: HTMLElement | null = n;
  while (cur && cur !== root) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  return { x, y, w: n.offsetWidth, h: n.offsetHeight };
}

/**
 * "Measurable outcomes" as a small mind map: the hub heading in the middle, four outcomes around it,
 * each joined to the hub by an elbow line with a dot at both ends.
 *
 * Desktop with full motion: the nodes float gently (paused off-screen). Hovering, focusing or tapping a node stops it, turns its
 * line green and shows its description. Phone, tablet and reduced motion: the finished map (or a
 * stacked list below 900px) with no float. Everything is HTML, so it reads without JavaScript.
 */
export default function OutcomesNetwork({ outcomes, headingId }: { outcomes: Outcome[]; headingId: string }) {
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLHeadingElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const groups = useRef<(SVGGElement | null)[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [lines, setLines] = useState<Line[]>([]);
  const [pinned, setPinned] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const active = preview ?? pinned;
  const ready = lines.length > 0;

  // Lines: measured from layout positions, redrawn on resize.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      if (!window.matchMedia(DESKTOP).matches || !hub.current) return setLines([]);
      const hb = posIn(hub.current, el);
      const hy = hb.y + hb.h / 2;
      setBox({ w: el.offsetWidth, h: el.offsetHeight });
      setLines(
        labels.current.map((lab, i) => {
          if (!lab) return { d: "", x1: 0, y1: 0, x2: 0, y2: 0 };
          const l = posIn(lab, el);
          const left = POS[i][1] === "l";
          const d = left ? 1 : -1; // direction of travel towards the hub
          const x1 = left ? l.x + l.w + GAP : l.x - GAP;
          const y1 = l.y + l.h / 2;
          const x2 = left ? hb.x - GAP : hb.x + hb.w + GAP;
          // The two lines on each side end a little apart, so their dots never overlap while floating.
          const y2 = hy + (POS[i][0] === "t" ? -18 : 18);
          const xe = x1 + (x2 - x1) * 0.45;
          const s = Math.sign(y2 - y1) || 1;
          const path =
            Math.abs(y2 - y1) < R * 2
              ? `M${x1},${y1} H${xe} V${y2} H${x2}`
              : `M${x1},${y1} H${xe - d * R} Q${xe},${y1} ${xe},${y1 + s * R} V${y2 - s * R} Q${xe},${y2} ${xe + d * R},${y2} H${x2}`;
          return { d: path, x1, y1, x2, y2 };
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  // Close on Escape or a tap elsewhere.
  useEffect(() => {
    if (active === null) return;
    const close = () => {
      setPinned(null);
      setPreview(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => !nodes.current.some((n) => n?.contains(e.target as Node)) && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [active]);

  // Float: one yoyo tween pair per node, moving the node and its line together.
  const floats = useRef<gsap.core.Tween[][]>([]);
  const floatOn = useRef(false);
  const visible = useRef(false);
  const prevActive = useRef<number | null>(null);

  const targets = (i: number) => [nodes.current[i], groups.current[i]].filter(Boolean) as Element[];
  const startFloat = (i: number) => {
    floats.current[i]?.forEach((t) => t.kill());
    if (!targets(i).length) return void (floats.current[i] = []);
    const f = FLOAT[i];
    const common = { ease: "sine.inOut", yoyo: true, repeat: -1, paused: !visible.current } as const;
    floats.current[i] = [
      gsap.to(targets(i), { y: f.y, duration: f.d, ...common }),
      gsap.to(targets(i), { x: f.x, duration: f.d * 1.35, ...common }),
    ];
  };

  useEffect(() => {
    if (!ready) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      floatOn.current = true;
      FLOAT.forEach((_, i) => prevActive.current !== i && startFloat(i));
      const io = new IntersectionObserver(([e]) => {
        visible.current = e.isIntersecting;
        floats.current.forEach((pair) => pair?.forEach((t) => (e.isIntersecting ? t.play() : t.pause())));
      });
      if (root.current) io.observe(root.current);
      return () => {
        floatOn.current = false;
        io.disconnect();
        floats.current.forEach((pair) => pair?.forEach((t) => t.kill()));
        floats.current = [];
        FLOAT.forEach((_, i) => {
          const t = targets(i);
          if (!t.length) return; // already unmounted
          gsap.killTweensOf(t);
          gsap.set(t, { clearProps: "transform" });
        });
      };
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // Hold the active node still (ease back to its resting place); let the others keep floating.
  useEffect(() => {
    if (!floatOn.current) return void (prevActive.current = active);
    const prev = prevActive.current;
    if (prev !== null && prev !== active) startFloat(prev);
    if (active !== null && active !== prev) {
      floats.current[active]?.forEach((t) => t.kill());
      floats.current[active] = [];
      const t = targets(active);
      if (t.length) gsap.to(t, { x: 0, y: 0, duration: 0.45, ease: "power3.out", overwrite: true });
    }
    prevActive.current = active;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const clearPreview = (i: number) => setPreview((p) => (p === i ? null : p));

  return (
    <div className={`onet${active !== null ? " has-on" : ""}`} ref={root}>
      <svg className="onet-lines" width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`} aria-hidden="true">
        {lines.map((l, i) => (
          <g key={i} ref={(g) => { groups.current[i] = g; }} className={active === i ? "is-on" : undefined}>
            <path d={l.d} className="onet-line" />
            <path d={l.d} className="onet-line is-hi" />
            <circle className="onet-dot" cx={l.x1} cy={l.y1} r={4.5} />
            <circle className="onet-dot" cx={l.x2} cy={l.y2} r={4.5} />
          </g>
        ))}
      </svg>

      <h2 id={headingId} ref={hub} className="onet-hub display">
        Measurable <span>outcomes</span>
      </h2>

      {outcomes.map((o, i) => {
        const on = active === i;
        const panel = `${uid}-o-${i}`;
        return (
          <div
            key={o.name}
            ref={(n) => { nodes.current[i] = n; }}
            className={`onode${on ? " is-on" : ""}`}
            data-pos={POS[i]}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && clearPreview(i)}
          >
            <h3 className="onode-h">
              <button
                ref={(b) => { labels.current[i] = b; }}
                type="button"
                className="onode-btn"
                aria-expanded={on}
                aria-controls={panel}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPreview(i)}
                onBlur={() => clearPreview(i)}
                onClick={() => {
                  if (pinned === i) {
                    setPinned(null);
                    setPreview(null);
                  } else {
                    setPinned(i);
                  }
                }}
              >
                {o.name}
              </button>
            </h3>
            <p className="onode-text" id={panel}>{o.text}</p>
          </div>
        );
      })}
    </div>
  );
}

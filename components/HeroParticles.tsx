"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { INTRO_KEY } from "@/components/IntroGate";

gsap.registerPlugin(useGSAP);

/**
 * Decorative particle version of the 9tivity banner for the empty right side of the hero,
 * lined up with the call-to-action buttons:
 * - a cloud of green particles that keeps floating on its own (the banner's green glow), and
 * - grain that assembles into the 9tivity wordmark on top of it (sampled from the logo image).
 * Both scatter away from the pointer and flow back.
 *
 * First visit in a session (see IntroGate): the same particles play the intro. They assemble in the
 * centre of a full-screen overlay, hold, then loosen into a trail and travel to their place in the
 * hero while the overlay fades. One canvas, one particle system, no hand-off jump.
 * Below 1000px (no hero particles) the intro is a shorter assemble in the centre, then a fade.
 *
 * Hidden below 1000px wide or when the free space is too narrow; static with reduced motion;
 * paused while the hero is off screen.
 */

const WORD = "9TIVITY";
const MIN_REGION = 340; // px of free space needed to show the effect
const INK = "242, 242, 237"; // --paper
const GREENS = ["106, 191, 46", "132, 214, 70", "84, 160, 31"]; // accent, lighter, darker
const GREEN_FILLS = GREENS.map((g) => `rgb(${g})`);
const FONT_TIMEOUT = 1000; // ms to wait for the display font before sampling letters
const INTRO_SAFETY = 4000; // ms; force the intro to finish if anything stalls

type Letter = {
  x: number; y: number; vx: number; vy: number;
  tx: number; ty: number; // home in the hero (hero coordinates)
  rx: number; ry: number; // position inside the word
  sx: number; sy: number; cx: number; cy: number; // intro start and centre (viewport coordinates)
  da: number; dt: number; jx: number; jy: number; // intro stagger and trail offset
  ph: number; start: number; a: number; g: boolean;
};
type Cloud = { x: number; y: number; vx: number; vy: number; bx: number; by: number; ph: number; amp: number; a: number; s: number; c: number };

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut3 = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut3 = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function fontReady(family: string) {
  return Promise.race([
    document.fonts.load(`900 100px ${family}`).catch(() => undefined),
    new Promise((r) => setTimeout(r, FONT_TIMEOUT)),
  ]);
}

/** The real logo (trimmed white wordmark), so the particles match its letter shapes and spacing. */
const LOGO_SRC = "/brand/9tivity-wordmark-white.png";
let logoImg: HTMLImageElement | null = null;
function loadLogo() {
  if (logoImg) return Promise.resolve();
  return Promise.race([
    new Promise<void>((r) => {
      const img = new Image();
      img.onload = () => {
        logoImg = img;
        r();
      };
      img.onerror = () => r(); // fall back to the font
      img.src = LOGO_SRC;
    }),
    new Promise<void>((r) => setTimeout(r, FONT_TIMEOUT)),
  ]);
}

/** Rasterises the wordmark at a width and returns its filled points, relative to its top-left. */
function sampleWord(family: string, maxW: number) {
  const off = document.createElement("canvas");
  const o = off.getContext("2d", { willReadFrequently: true })!;
  if (logoImg) {
    const tw = Math.round(maxW);
    const th = Math.round((logoImg.naturalHeight * tw) / logoImg.naturalWidth);
    off.width = tw + 4;
    off.height = th + 4;
    o.drawImage(logoImg, 2, 2, tw, th);
    // Same density as the font version: about 35 rows of points across the letter height.
    const step = Math.max(3, Math.round(th / 35));
    const data = o.getImageData(0, 0, off.width, off.height).data;
    const pts: { x: number; y: number }[] = [];
    for (let y = 0; y < off.height; y += step)
      for (let x = 0; x < off.width; x += step)
        if (data[(y * off.width + x) * 4 + 3] > 128) pts.push({ x, y });
    return { pts, tw, th };
  }
  // Fallback when the logo image can not load: the display font with normal spacing, so letters stay apart.
  const setFont = (s: number) => {
    o.font = `900 ${s}px ${family}`;
    if ("letterSpacing" in o) (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
  };
  setFont(200);
  const size = Math.floor((200 * maxW) / o.measureText(WORD).width);
  setFont(size);
  const m = o.measureText(WORD);
  const tw = Math.ceil(m.width);
  const th = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
  off.width = tw + 4;
  off.height = th + 4;
  setFont(size); // resizing a canvas resets its state
  o.fillStyle = "#fff";
  o.fillText(WORD, 2, 2 + m.actualBoundingBoxAscent);
  const step = Math.max(3, Math.round(size / 48));
  const data = o.getImageData(0, 0, off.width, off.height).data;
  const pts: { x: number; y: number }[] = [];
  for (let y = 0; y < off.height; y += step)
    for (let x = 0; x < off.width; x += step)
      if (data[(y * off.width + x) * 4 + 3] > 128) pts.push({ x, y });
  return { pts, tw, th };
}

function makeLetter(rx: number, ry: number, tx: number, ty: number): Letter {
  return {
    x: tx, y: ty, vx: 0, vy: 0, tx, ty, rx, ry,
    sx: 0, sy: 0, cx: 0, cy: 0, da: 0, dt: 0, jx: 0, jy: 0,
    ph: Math.random() * Math.PI * 2, start: 0,
    a: 0.75 + Math.random() * 0.25,
    g: Math.random() < 0.08,
  };
}

export default function HeroParticles() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const box = wrap.current;
      const canvas = canvasRef.current;
      const glow = glowRef.current;
      const hero = box?.parentElement;
      const ctx = canvas?.getContext("2d");
      if (!box || !canvas || !glow || !hero || !ctx) return;

      const root = document.documentElement;
      const overlay = document.getElementById("intro");
      let reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const wide = window.matchMedia("(min-width: 1000px)");
      const intro = root.classList.contains("intro-pending") && !!overlay && !reduced;

      let mode: "idle" | "intro" | "hero" = "idle";
      let family = "";
      let heroOK = false;
      let W = 0, H = 0, cw = 0, ch = 0, wordW = 0, wordH = 0;
      let letters: Letter[] = [];
      let cloud: Cloud[] = [];
      let raf = 0, running = false, visible = true, introAt = 0, alive = true;
      let tl: gsap.core.Timeline | null = null;
      let safety = 0, resizeTimer = 0, lastW = 0, lastH = 0;
      const state = { a: 0, t: 0, cloud: 1 };
      const mouse = { x: -9999, y: -9999 };

      function sizeCanvas(w: number, h: number) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        cw = w; ch = h;
        canvas!.width = Math.round(w * dpr);
        canvas!.height = Math.round(h * dpr);
        canvas!.style.width = `${w}px`;
        canvas!.style.height = `${h}px`;
        ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      /** Lays out the wordmark and cloud in the hero. Returns false when there is no room for it. */
      function computeHero(animateIn: boolean) {
        heroOK = false;
        if (!wide.matches) return false;
        const h1 = hero!.querySelector("h1");
        const cta = hero!.querySelector(".hero-cta");
        if (!h1 || !cta) return false;

        const hr = hero!.getBoundingClientRect();
        const cr = cta.getBoundingClientRect();
        const cy = (cr.top + cr.bottom) / 2 - hr.top; // line up with the buttons

        // Free space: right of any text that shares the wordmark's vertical band.
        const band = [cy - 90, cy + 90];
        let textRight = 0;
        for (const el of hero!.querySelectorAll(":scope > :not(.hero-fx)")) {
          const range = document.createRange();
          range.selectNodeContents(el);
          for (const r of range.getClientRects()) {
            const top = r.top - hr.top, bottom = r.bottom - hr.top;
            if (bottom > band[0] && top < band[1]) textRight = Math.max(textRight, r.right - hr.left);
          }
        }
        const padR = parseFloat(getComputedStyle(hero!).paddingRight) || 0;
        const right = hr.width - padR;
        const left = textRight + 64;
        const regionW = right - left;
        if (regionW < MIN_REGION) return false;

        W = hr.width; H = hr.height;
        lastW = W; lastH = H;
        const { pts, tw, th } = sampleWord(family, Math.min(regionW, 760));
        wordW = tw; wordH = th;
        const ox = right - tw; // right-aligned with the content edge
        const oy = cy - th / 2;

        // Green cloud: an ellipse behind the wordmark, kept inside the hero and clear of the text.
        const cx = ox + tw / 2;
        const rx = Math.min(tw * 0.68, cx - left);
        const ry = Math.max(th, Math.min(th * 2.2, cy - 10, H - cy - 10));
        glow!.style.cssText = `left:${cx - rx}px;top:${cy - ry * 1.15}px;width:${rx * 2}px;height:${ry * 2.3}px`;

        letters = pts.map((p) => {
          const l = makeLetter(p.x, p.y, ox + p.x, oy + p.y);
          if (animateIn) {
            // Without the intro: start scattered around the cloud, assemble left to right.
            l.x = cx + (Math.random() * 2 - 1) * rx;
            l.y = cy + (Math.random() * 2 - 1) * ry;
            l.start = (p.x / tw) * 900 + Math.random() * 350;
          }
          return l;
        });

        const n = Math.round(Math.min(2600, Math.max(900, (rx * ry) / 55)));
        cloud = Array.from({ length: n }, () => {
          // Denser towards the middle, like a glow.
          const r = Math.min(1, Math.sqrt(-2 * Math.log(Math.random() || 1e-6)) * 0.42);
          const ang = Math.random() * Math.PI * 2;
          const bx = cx + Math.cos(ang) * r * rx;
          const by = cy + Math.sin(ang) * r * ry;
          return {
            x: bx, y: by, vx: 0, vy: 0, bx, by,
            ph: Math.random() * Math.PI * 2,
            amp: 10 + Math.random() * 28,
            a: (0.22 + Math.random() * 0.4) * (1 - r * 0.6),
            s: 1.4 + Math.random() * 1.6,
            c: Math.floor(Math.random() * GREENS.length),
          };
        });
        heroOK = true;
        return true;
      }

      function push(p: { x: number; y: number; vx: number; vy: number }, radius: number, strength: number) {
        const mx = p.x - mouse.x, my = p.y - mouse.y;
        const d2 = mx * mx + my * my;
        if (d2 < radius * radius) {
          const d = Math.sqrt(d2) || 1;
          const f = ((radius - d) / radius) * strength;
          p.vx += (mx / d) * f;
          p.vy += (my / d) * f;
        }
      }

      /** Intro positions, from the GSAP-tweened progress values. Stored in hero coordinates. */
      function updateIntro(offX: number, offY: number) {
        for (const p of letters) {
          const e1 = easeOut3(clamp01((state.a - p.da) / 0.7));
          let x = p.sx + (p.cx - p.sx) * e1;
          let y = p.sy + (p.cy - p.sy) * e1;
          if (heroOK) {
            const e2 = easeInOut3(clamp01((state.t - p.dt) / 0.65));
            const loose = Math.sin(Math.PI * e2); // grains drift apart mid-flight, re-form on arrival
            x += (p.tx + offX - x) * e2 + p.jx * loose;
            y += (p.ty + offY - y) * e2 + p.jy * loose;
          }
          p.x = x - offX;
          p.y = y - offY;
        }
      }

      function draw(now: number, animate: boolean, offX: number, offY: number) {
        ctx!.clearRect(0, 0, cw, ch);
        const t = now - introAt;

        // Floating green cloud (additive, so overlapping grain glows).
        const fade = mode === "intro" ? state.cloud : animate ? Math.min(1, t / 1400) : 1;
        if (fade > 0 && cloud.length) {
          const swayX = Math.sin(now * 0.00023) * 30;
          const swayY = Math.cos(now * 0.00031) * 18;
          if (animate) {
            for (const c of cloud) {
              const hx = c.bx + swayX + Math.sin(now * 0.0005 + c.ph) * c.amp;
              const hy = c.by + swayY + Math.cos(now * 0.0004 + c.ph * 1.3) * c.amp * 0.6;
              c.vx = (c.vx + (hx - c.x) * 0.012) * 0.92;
              c.vy = (c.vy + (hy - c.y) * 0.012) * 0.92;
              if (mode === "hero") push(c, 130, 1.6);
              c.x += c.vx;
              c.y += c.vy;
            }
          }
          // One fillStyle per colour instead of one per particle (up to 2600 string parses a frame).
          ctx!.globalCompositeOperation = "lighter";
          for (let k = 0; k < GREENS.length; k++) {
            ctx!.fillStyle = GREEN_FILLS[k];
            for (const c of cloud) {
              if (c.c !== k) continue;
              ctx!.globalAlpha = c.a * fade;
              ctx!.fillRect(c.x + offX, c.y + offY, c.s, c.s);
            }
          }
          ctx!.globalCompositeOperation = "source-over";
        }

        // Wordmark (the intro positions are already set by updateIntro).
        if (animate && mode === "hero") {
          for (const p of letters) {
            if (t < p.start) {
              p.x += Math.sin(p.y * 0.01 + now * 0.001) * 0.5;
              p.y += Math.cos(p.x * 0.01 - now * 0.001) * 0.5;
              continue;
            }
            const dx = p.tx + Math.sin(now * 0.0011 + p.ph) * 0.9 - p.x;
            const dy = p.ty + Math.cos(now * 0.0013 + p.ph) * 0.9 - p.y;
            p.vx = (p.vx + dx * 0.045) * 0.86;
            p.vy = (p.vy + dy * 0.045) * 0.86;
            push(p, 90, 2.4);
            p.x += p.vx;
            p.y += p.vy;
          }
        }
        ctx!.fillStyle = `rgb(${INK})`;
        for (const p of letters) if (!p.g) { ctx!.globalAlpha = p.a; ctx!.fillRect(p.x + offX, p.y + offY, 1.8, 1.8); }
        ctx!.fillStyle = GREEN_FILLS[1];
        for (const p of letters) if (p.g) { ctx!.globalAlpha = p.a; ctx!.fillRect(p.x + offX, p.y + offY, 1.8, 1.8); }
        ctx!.globalAlpha = 1;
      }

      function frame(now: number) {
        if (mode === "intro") {
          let offX = 0, offY = 0;
          if (heroOK) {
            // Read every frame so scrolling mid-intro cannot make the word land in the wrong place.
            const r = hero!.getBoundingClientRect();
            offX = r.left; offY = r.top;
          }
          updateIntro(offX, offY);
          draw(now, true, offX, offY);
        } else {
          draw(now, true, 0, 0);
        }
        raf = requestAnimationFrame(frame);
      }
      function start() {
        if (running || reduced) return;
        if (mode === "hero" && (!visible || box!.dataset.on !== "1")) return;
        running = true;
        raf = requestAnimationFrame(frame);
      }
      function stop() {
        running = false;
        cancelAnimationFrame(raf);
      }

      function showHero(animateIn: boolean) {
        mode = "hero";
        if (!heroOK) { box!.dataset.on = "0"; stop(); return; }
        box!.dataset.on = "1";
        sizeCanvas(W, H);
        if (reduced) { draw(0, false, 0, 0); return; }
        if (animateIn) introAt = performance.now();
        start();
      }

      // ---------- Intro ----------
      const skipEvents = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
      function skip() { tl?.timeScale(6); }
      function onIntroResize() { tl?.progress(1); }

      function runIntro() {
        mode = "intro";
        try { sessionStorage.setItem(INTRO_KEY, "1"); } catch {}
        overlay!.style.animation = "none"; // the script now owns the overlay; see the safety timer
        box!.classList.add("is-intro");
        box!.dataset.on = "1";
        const vw = window.innerWidth, vh = window.innerHeight;
        sizeCanvas(vw, vh);

        if (!heroOK) {
          // Narrow screens: centre-only wordmark, no hero target.
          const s = sampleWord(family, Math.min(vw * 0.82, 560));
          wordW = s.tw; wordH = s.th;
          letters = s.pts.map((p) => makeLetter(p.x, p.y, 0, 0));
          cloud = [];
        }
        const x0 = vw / 2 - wordW / 2, y0 = vh / 2 - wordH / 2;
        for (const p of letters) {
          p.cx = x0 + p.rx;
          p.cy = y0 + p.ry;
          p.sx = vw / 2 + (Math.random() * 2 - 1) * vw * 0.46;
          p.sy = vh / 2 + (Math.random() * 2 - 1) * vh * 0.46;
          p.da = (p.rx / wordW) * 0.25 + Math.random() * 0.05; // assemble left to right
          p.dt = (1 - p.rx / wordW) * 0.25 + Math.random() * 0.1; // the right end leaves first
          const ang = Math.random() * Math.PI * 2, mag = 20 + Math.random() * 70;
          p.jx = Math.cos(ang) * mag;
          p.jy = Math.sin(ang) * mag;
        }
        state.a = 0; state.t = 0; state.cloud = 0;

        tl = gsap.timeline({ onComplete: finishIntro });
        if (heroOK) {
          tl.to(state, { a: 1, duration: 1.0, ease: "none" })
            .to(state, { t: 1, duration: 1.0, ease: "none" }, "+=0.2")
            .to(overlay, { opacity: 0, duration: 0.65, ease: "power2.out" }, "<0.3")
            .to(state, { cloud: 1, duration: 0.6, ease: "power1.out" }, "<0.15");
        } else {
          tl.to(state, { a: 1, duration: 0.8, ease: "none" })
            .to([overlay, box], { opacity: 0, duration: 0.45, ease: "power2.out" }, "+=0.2");
        }

        for (const e of skipEvents) window.addEventListener(e, skip, { passive: true, once: true });
        window.addEventListener("resize", onIntroResize);
        safety = window.setTimeout(() => tl?.progress(1), INTRO_SAFETY);
        running = false;
        start();
      }

      function endIntroListeners() {
        clearTimeout(safety);
        for (const e of skipEvents) window.removeEventListener(e, skip);
        window.removeEventListener("resize", onIntroResize);
      }

      function finishIntro() {
        if (mode !== "intro") return;
        endIntroListeners();
        root.classList.remove("intro-pending");
        gsap.set(overlay, { clearProps: "opacity" });
        overlay!.style.animation = "";
        box!.classList.remove("is-intro");
        gsap.set(box, { clearProps: "opacity" });
        state.cloud = 1;
        if (heroOK) {
          for (const p of letters) { p.x = p.tx; p.y = p.ty; p.vx = 0; p.vy = 0; p.start = 0; }
          mode = "hero";
          sizeCanvas(W, H);
          draw(performance.now(), false, 0, 0); // same positions, now in the hero's own canvas space
          if (!visible) stop();
        } else {
          stop();
          letters = [];
          showHero(false);
        }
      }

      // ---------- Observers and pointer ----------
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (mode !== "hero") return;
        if (visible) start(); else stop();
      });
      io.observe(hero);

      const ro = new ResizeObserver(() => {
        if (mode !== "hero") return;
        const r = hero.getBoundingClientRect();
        if (r.width === lastW && r.height === lastH && heroOK) return;
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          stop();
          computeHero(false);
          showHero(false);
        }, 150);
      });
      ro.observe(hero);

      function onMove(e: PointerEvent) {
        const r = hero!.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      }
      function onLeave() { mouse.x = mouse.y = -9999; }
      hero.addEventListener("pointermove", onMove, { passive: true });
      hero.addEventListener("pointerleave", onLeave);

      // Reduced motion switched on mid-session: finish any intro, stop the loop, keep a still frame.
      // (If it already matches at start, reduced is true and this is a no-op.)
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (reduced) return;
        reduced = true;
        tl?.progress(1);
        stop();
        if (mode === "hero" && heroOK) draw(0, false, 0, 0);
      });

      // ---------- Start ----------
      (async () => {
        const h1 = hero.querySelector("h1");
        family = h1 ? getComputedStyle(h1).fontFamily : "sans-serif";
        await Promise.all([fontReady(family), loadLogo()]);
        if (!alive) return;
        computeHero(!intro && !reduced);
        if (intro) runIntro();
        else {
          root.classList.remove("intro-pending");
          showHero(!reduced);
        }
      })();

      return () => {
        alive = false;
        stop();
        tl?.kill(); // created after an await, so outside the GSAP context
        mm.revert();
        endIntroListeners();
        clearTimeout(resizeTimer);
        io.disconnect();
        ro.disconnect();
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
        root.classList.remove("intro-pending");
        box.classList.remove("is-intro");
      };
    },
    { scope: wrap },
  );

  return (
    <div className="hero-fx" ref={wrap} aria-hidden="true" data-on="0">
      <div className="hero-glow" ref={glowRef} />
      <canvas ref={canvasRef} />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative particle version of the 9tivity banner for the empty right side of the hero,
 * lined up with the call-to-action buttons:
 * - a cloud of green particles that keeps floating on its own (the banner's green glow), and
 * - grain that drifts in and assembles into the "9TIVITY" wordmark on top of it.
 * Both scatter away from the pointer and flow back.
 *
 * Hidden below 1000px wide or when the free space is too narrow; static with reduced motion;
 * paused while the hero is off screen.
 */

const WORD = "9TIVITY";
const MIN_REGION = 340; // px of free space needed to show the effect
const INK = "242, 242, 237"; // --paper
const GREENS = ["106, 191, 46", "132, 214, 70", "84, 160, 31"]; // accent, lighter, darker

type Letter = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; ph: number; start: number; a: number; g: boolean };
type Cloud = { x: number; y: number; vx: number; vy: number; bx: number; by: number; ph: number; amp: number; a: number; s: number; c: number };

export default function HeroParticles() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    const hero = box?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!box || !canvas || !glow || !hero || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 1000px)");

    let W = 0, H = 0;
    let letters: Letter[] = [];
    let cloud: Cloud[] = [];
    let centre = { x: 0, y: 0, rx: 0, ry: 0 };
    let raf = 0, running = false, visible = true, introAt = 0, introDone = false;
    const mouse = { x: -9999, y: -9999 };

    async function layout() {
      cancelAnimationFrame(raf);
      running = false;
      if (!wide.matches) { box!.dataset.on = "0"; return; }

      const h1 = hero!.querySelector("h1");
      const cta = hero!.querySelector(".hero-cta");
      if (!h1 || !cta) return;
      const family = getComputedStyle(h1).fontFamily;
      try { await document.fonts.load(`900 100px ${family}`); } catch {}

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
      if (regionW < MIN_REGION) { box!.dataset.on = "0"; return; }

      W = hr.width; H = hr.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      canvas!.style.width = `${W}px`;
      canvas!.style.height = `${H}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit the wordmark into the region, right-aligned with the content edge.
      const off = document.createElement("canvas");
      const o = off.getContext("2d", { willReadFrequently: true })!;
      const setFont = (s: number) => {
        o.font = `900 ${s}px ${family}`;
        if ("letterSpacing" in o) (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.045 * s}px`;
      };
      setFont(200);
      const size = Math.floor((200 * Math.min(regionW, 760)) / o.measureText(WORD).width);
      setFont(size);
      const m = o.measureText(WORD);
      const tw = Math.ceil(m.width);
      const th = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
      off.width = tw + 4; off.height = th + 4;
      setFont(size); // resizing a canvas resets its state
      o.fillStyle = "#fff";
      o.fillText(WORD, 2, 2 + m.actualBoundingBoxAscent);
      const ox = right - tw;
      const oy = cy - th / 2;

      const step = Math.max(3, Math.round(size / 48));
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const targets: { x: number; y: number }[] = [];
      for (let y = 0; y < off.height; y += step)
        for (let x = 0; x < off.width; x += step)
          if (data[(y * off.width + x) * 4 + 3] > 128) targets.push({ x: ox + x, y: oy + y });

      // Green cloud: an ellipse behind the wordmark, kept inside the hero and clear of the text.
      const cx = ox + tw / 2;
      const rx = Math.min(tw * 0.68, cx - left);
      const ry = Math.max(th, Math.min(th * 2.2, cy - 10, H - cy - 10));
      centre = { x: cx, y: cy, rx, ry };
      glow!.style.cssText = `left:${cx - rx}px;top:${cy - ry * 1.15}px;width:${rx * 2}px;height:${ry * 2.3}px`;

      const firstRun = !introDone;
      const animateIn = firstRun && !reduced;
      letters = targets.map((t) => ({
        // Start scattered around the cloud, then assemble in a left-to-right sweep.
        x: animateIn ? cx + (Math.random() * 2 - 1) * rx : t.x,
        y: animateIn ? cy + (Math.random() * 2 - 1) * ry : t.y,
        vx: 0, vy: 0, tx: t.x, ty: t.y,
        ph: Math.random() * Math.PI * 2,
        start: ((t.x - ox) / tw) * 900 + Math.random() * 350,
        a: 0.75 + Math.random() * 0.25,
        g: Math.random() < 0.08,
      }));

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

      box!.dataset.on = "1";
      if (reduced) { draw(0, false); return; }
      if (firstRun) introAt = performance.now();
      start();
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

    function draw(now: number, animate: boolean) {
      ctx!.clearRect(0, 0, W, H);
      const t = now - introAt;

      // Floating green cloud (additive, so overlapping grain glows).
      const fade = animate ? Math.min(1, t / 1400) : 1;
      const swayX = Math.sin(now * 0.00023) * centre.rx * 0.07;
      const swayY = Math.cos(now * 0.00031) * centre.ry * 0.1;
      ctx!.globalCompositeOperation = "lighter";
      for (const c of cloud) {
        if (animate) {
          const hx = c.bx + swayX + Math.sin(now * 0.0005 + c.ph) * c.amp;
          const hy = c.by + swayY + Math.cos(now * 0.0004 + c.ph * 1.3) * c.amp * 0.6;
          c.vx = (c.vx + (hx - c.x) * 0.012) * 0.92;
          c.vy = (c.vy + (hy - c.y) * 0.012) * 0.92;
          push(c, 130, 1.6);
          c.x += c.vx;
          c.y += c.vy;
        }
        ctx!.globalAlpha = c.a * fade;
        ctx!.fillStyle = `rgb(${GREENS[c.c]})`;
        ctx!.fillRect(c.x, c.y, c.s, c.s);
      }
      ctx!.globalCompositeOperation = "source-over";

      // Wordmark.
      let settled = true;
      if (animate) {
        for (const p of letters) {
          if (t < p.start) {
            p.x += Math.sin(p.y * 0.01 + now * 0.001) * 0.5;
            p.y += Math.cos(p.x * 0.01 - now * 0.001) * 0.5;
            settled = false;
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
      for (const p of letters) if (!p.g) { ctx!.globalAlpha = p.a; ctx!.fillRect(p.x, p.y, 1.8, 1.8); }
      ctx!.fillStyle = `rgb(${GREENS[1]})`;
      for (const p of letters) if (p.g) { ctx!.globalAlpha = p.a; ctx!.fillRect(p.x, p.y, 1.8, 1.8); }
      ctx!.globalAlpha = 1;
      if (animate && settled && t > 2500) introDone = true;
    }

    function frame(now: number) {
      draw(now, true);
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running || !visible || reduced || box!.dataset.on !== "1") return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start(); else stop();
    });
    io.observe(hero);

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => { introDone = introDone || letters.length > 0; layout(); }, 150);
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

    return () => {
      stop();
      clearTimeout(resizeTimer);
      io.disconnect();
      ro.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="hero-fx" ref={wrap} aria-hidden="true" data-on="0">
      <div className="hero-glow" ref={glowRef} />
      <canvas ref={canvasRef} />
    </div>
  );
}

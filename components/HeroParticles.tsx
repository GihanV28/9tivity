"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative particle version of the 9tivity banner for the empty right side of the hero:
 * grain drifts in and assembles into the "9TIVITY" wordmark over a soft green glow,
 * then keeps drifting gently. Particles near the pointer scatter and flow back.
 *
 * - Fits itself into the free space right of the headline; hidden when that space is too narrow
 *   and below 1000px wide (see .hero-fx in globals.css).
 * - Reduced motion: draws the assembled wordmark once, no animation.
 * - Pauses while the hero is off screen.
 */

const WORD = "9TIVITY";
const MIN_REGION = 340; // px of free space needed to show the effect
const INK = "242, 242, 237"; // --paper
const GREEN = "106, 191, 46"; // --accent

type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; ph: number; start: number; a: number; g: boolean };
type G = { x: number; y: number; a: number; s: number };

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

    let W = 0, H = 0, dpr = 1;
    let parts: P[] = [];
    let grain: G[] = [];
    let area = { x: 0, y: 0, w: 0, h: 0 }; // glow / grain bounds
    let raf = 0, running = false, visible = true, introAt = 0, introDone = false;
    const mouse = { x: -9999, y: -9999 };

    async function layout() {
      cancelAnimationFrame(raf);
      running = false;
      if (!wide.matches) { box!.dataset.on = "0"; return; }

      const h1 = hero!.querySelector("h1");
      if (!h1) return;
      const family = getComputedStyle(h1).fontFamily;
      try { await document.fonts.load(`900 100px ${family}`); } catch {}

      const hr = hero!.getBoundingClientRect();
      // Right edge of the actual text (block elements span the full width).
      let textRight = 0;
      for (const el of hero!.querySelectorAll(":scope > :not(.hero-fx)")) {
        const range = document.createRange();
        range.selectNodeContents(el);
        textRight = Math.max(textRight, range.getBoundingClientRect().right - hr.left);
      }
      const padR = parseFloat(getComputedStyle(hero!).paddingRight) || 0;
      const h1r = h1.getBoundingClientRect();
      const left = textRight + 48;
      const right = hr.width - padR;
      const regionW = right - left;
      if (regionW < MIN_REGION) { box!.dataset.on = "0"; return; }

      W = hr.width; H = hr.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      canvas!.style.width = `${W}px`;
      canvas!.style.height = `${H}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit the wordmark into the region.
      const off = document.createElement("canvas");
      const o = off.getContext("2d", { willReadFrequently: true })!;
      let size = 200;
      const setFont = (s: number) => {
        o.font = `900 ${s}px ${family}`;
        if ("letterSpacing" in o) (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.045 * s}px`;
      };
      setFont(size);
      const targetW = Math.min(regionW, 760);
      size = Math.floor((size * targetW) / o.measureText(WORD).width);
      setFont(size);
      const m = o.measureText(WORD);
      const tw = Math.ceil(m.width);
      const th = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
      off.width = tw + 4; off.height = th + 4;
      setFont(size); // resizing a canvas resets its state
      o.fillStyle = "#fff";
      o.textBaseline = "alphabetic";
      o.fillText(WORD, 2, 2 + m.actualBoundingBoxAscent);

      // Centre on the headline block, vertically.
      const cy = (h1r.top + h1r.bottom) / 2 - hr.top;
      const ox = left + (regionW - tw) / 2;
      const oy = cy - th / 2;

      const step = Math.max(3, Math.round(size / 48));
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const targets: { x: number; y: number }[] = [];
      for (let y = 0; y < off.height; y += step)
        for (let x = 0; x < off.width; x += step)
          if (data[(y * off.width + x) * 4 + 3] > 128) targets.push({ x: ox + x, y: oy + y });

      // Glow and grain stay inside the free region so they never sit behind the headline.
      const ax0 = Math.max(left - 16, ox - tw * 0.25);
      const ax1 = Math.min(W, ox + tw * 1.25);
      area = { x: ax0, y: oy - th * 1.6, w: ax1 - ax0, h: th * 4.2 };
      glow!.style.cssText = `left:${area.x}px;top:${area.y}px;width:${area.w}px;height:${area.h}px`;

      const firstRun = !introDone;
      parts = targets.map((t) => {
        // Start scattered around the glow, then assemble in a left-to-right sweep.
        const sx = area.x + Math.random() * area.w;
        const sy = area.y + Math.random() * area.h;
        return {
          x: firstRun && !reduced ? sx : t.x,
          y: firstRun && !reduced ? sy : t.y,
          vx: 0, vy: 0, tx: t.x, ty: t.y,
          ph: Math.random() * Math.PI * 2,
          start: ((t.x - ox) / tw) * 900 + Math.random() * 350,
          a: 0.55 + Math.random() * 0.45,
          g: Math.random() < 0.12,
        };
      });
      grain = Array.from({ length: Math.round(area.w * area.h / 1300) }, () => ({
        x: area.x + Math.random() * area.w,
        y: area.y + Math.random() * area.h,
        a: 0.18 + Math.random() * 0.45,
        s: 0.8 + Math.random() * 0.9,
      }));

      box!.dataset.on = "1";
      if (reduced) { draw(0, false); return; }
      if (firstRun) introAt = performance.now();
      start();
    }

    // Cheap flow field: angle varies smoothly over space and time.
    const flow = (x: number, y: number, t: number) =>
      Math.sin(x * 0.006 + t * 0.0004) * Math.cos(y * 0.007 - t * 0.0003) * Math.PI * 2;

    function draw(now: number, animate: boolean) {
      ctx!.clearRect(0, 0, W, H);
      const t = now - introAt;

      // Ambient grain flowing around the glow.
      ctx!.fillStyle = `rgb(${GREEN})`;
      for (const g of grain) {
        if (animate) {
          const ang = flow(g.x, g.y, now);
          g.x += Math.cos(ang) * 0.35 + 0.12;
          g.y += Math.sin(ang) * 0.35;
          if (g.x > area.x + area.w) g.x = area.x;
          if (g.x < area.x) g.x = area.x + area.w;
          if (g.y > area.y + area.h) g.y = area.y;
          if (g.y < area.y) g.y = area.y + area.h;
        }
        ctx!.globalAlpha = g.a;
        ctx!.fillRect(g.x, g.y, g.s, g.s);
      }

      // Wordmark particles.
      let settled = true;
      for (const p of parts) {
        if (animate) {
          if (t < p.start) {
            const ang = flow(p.x, p.y, now);
            p.x += Math.cos(ang) * 0.4;
            p.y += Math.sin(ang) * 0.4;
            settled = false;
          } else {
            const dx = p.tx + Math.sin(now * 0.0011 + p.ph) * 0.9 - p.x;
            const dy = p.ty + Math.cos(now * 0.0013 + p.ph) * 0.9 - p.y;
            p.vx = (p.vx + dx * 0.045) * 0.86;
            p.vy = (p.vy + dy * 0.045) * 0.86;
            const mx = p.x - mouse.x, my = p.y - mouse.y;
            const d2 = mx * mx + my * my;
            if (d2 < 8100) {
              const d = Math.sqrt(d2) || 1;
              const f = ((90 - d) / 90) * 2.4;
              p.vx += (mx / d) * f;
              p.vy += (my / d) * f;
            }
            p.x += p.vx;
            p.y += p.vy;
          }
        }
      }
      ctx!.fillStyle = `rgb(${INK})`;
      for (const p of parts) if (!p.g) { ctx!.globalAlpha = p.a; ctx!.fillRect(p.x, p.y, 1.7, 1.7); }
      ctx!.fillStyle = `rgb(${GREEN})`;
      for (const p of parts) if (p.g) { ctx!.globalAlpha = p.a; ctx!.fillRect(p.x, p.y, 1.7, 1.7); }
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
      resizeTimer = window.setTimeout(() => { introDone = introDone || parts.length > 0; layout(); }, 150);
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

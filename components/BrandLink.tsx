"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Ease-in: starts slow, then rushes to the top. */
const easeIn = (t: number) => t * t * t * t;

/**
 * The header logo. On the homepage a click scrolls back to the top (no reload): slow start, quick finish,
 * with the duration scaled to the distance. Wheel, touch or a key press hands control back to the visitor.
 * With reduced motion it jumps straight to the top. On other pages it is a normal link to the homepage.
 */
export default function BrandLink({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (location.hash) history.replaceState(history.state, "", "/");
    const from = window.scrollY;
    if (from <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const duration = Math.min(1100, 550 + from / 12); // ms
    const start = performance.now();
    let raf = 0;
    const ac = new AbortController();
    const stop = () => {
      cancelAnimationFrame(raf);
      ac.abort();
    };
    for (const type of ["wheel", "touchstart", "keydown"]) addEventListener(type, stop, { passive: true, signal: ac.signal });
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      window.scrollTo({ top: from * (1 - easeIn(t)), behavior: "instant" });
      if (t < 1) raf = requestAnimationFrame(step);
      else ac.abort();
    };
    raf = requestAnimationFrame(step);
  };

  return (
    <Link href="/" className="brand" onClick={onClick}>
      {children}
    </Link>
  );
}

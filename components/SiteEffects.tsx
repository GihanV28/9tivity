"use client";

import { useEffect } from "react";

/**
 * Ports the reference site's single inline <script> 1:1 into a client
 * component. It intentionally works the DOM directly (as the original did)
 * rather than re-modeling every interaction as React state, so behavior
 * stays byte-for-byte faithful to `9tivity Agency.html`.
 */
export default function SiteEffects() {
  useEffect(() => {
    const R = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // ---------- REVEAL ----------
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("on");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document
      .querySelectorAll(".rv, .rv-line, .media, [data-split]")
      .forEach((el) => {
        if (el.closest("#hero")) return;
        io.observe(el);
      });
    cleanups.push(() => io.disconnect());

    // ---------- COUNT UP ----------
    const cio = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          cio.unobserve(entry.target);
          entry.target.querySelectorAll<HTMLElement>(".cnt").forEach((n) => {
            const t = +(n.dataset.t || "0");
            const s = performance.now();
            const d = 2200;
            const f = (now: number) => {
              const p = Math.min((now - s) / d, 1);
              n.textContent = String(Math.floor((1 - Math.pow(1 - p, 3)) * t));
              if (p < 1) requestAnimationFrame(f);
              else n.textContent = String(t);
            };
            requestAnimationFrame(f);
          });
        }),
      { threshold: 0.3 }
    );
    const sg = document.querySelector(".stats-g");
    if (sg) cio.observe(sg);
    cleanups.push(() => cio.disconnect());

    // ---------- PARALLAX ----------
    const pxs = Array.from(
      document.querySelectorAll<HTMLElement>("[data-px]")
    );
    function parallax() {
      const vh = window.innerHeight;
      pxs.forEach((m) => {
        const r = m.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        const amt = +(m.dataset.px || "60");
        const inner = m.querySelector<HTMLElement>(".media-in");
        if (inner)
          inner.style.transform = `translate3d(0,${(-p * amt).toFixed(2)}px,0)`;
      });
    }
    parallax();

    // ---------- INERTIA SCROLL ----------
    let target = window.scrollY;
    let cur = target;
    let rafing = false;
    const LERP = 0.085;

    function maxS() {
      return document.documentElement.scrollHeight - window.innerHeight;
    }
    function tick() {
      cur += (target - cur) * LERP;
      if (Math.abs(target - cur) < 0.35) {
        cur = target;
        rafing = false;
        window.scrollTo(0, cur);
        parallax();
        return;
      }
      window.scrollTo(0, cur);
      parallax();
      requestAnimationFrame(tick);
    }
    function kick() {
      if (!rafing) {
        rafing = true;
        requestAnimationFrame(tick);
      }
    }

    const hoverHover = window.matchMedia("(hover: hover)").matches;
    const prevOverscroll = document.body.style.overscrollBehavior;

    function onWheel(e: WheelEvent) {
      if (document.body.classList.contains("menu")) return;
      e.preventDefault();
      target = Math.max(
        0,
        Math.min(maxS(), target + e.deltaY * (e.deltaMode === 1 ? 18 : 1))
      );
      kick();
    }
    function onScrollHijacked() {
      if (!rafing) {
        target = cur = window.scrollY;
        parallax();
      }
    }
    function onResizeHijacked() {
      target = cur = window.scrollY;
    }
    function onScrollNative() {
      cur = target = window.scrollY;
      parallax();
    }

    if (!R && hoverHover) {
      document.body.style.overscrollBehavior = "none";
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("scroll", onScrollHijacked, { passive: true });
      window.addEventListener("resize", onResizeHijacked);
      cleanups.push(() => {
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("scroll", onScrollHijacked);
        window.removeEventListener("resize", onResizeHijacked);
        document.body.style.overscrollBehavior = prevOverscroll;
      });
    } else {
      window.addEventListener("scroll", onScrollNative, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScrollNative));
    }

    function glide(y: number) {
      if (R || !window.matchMedia("(hover: hover)").matches) {
        window.scrollTo({ top: y, behavior: "smooth" });
        return;
      }
      target = Math.max(0, Math.min(maxS(), y));
      kick();
    }

    // ---------- ANCHOR NAV ----------
    const mtl = document.getElementById("mtogl");

    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      const handler = (e: Event) => {
        const href = a.getAttribute("href");
        const el = href ? document.querySelector(href) : null;
        if (!el) return;
        e.preventDefault();
        document.body.classList.remove("menu");
        if (mtl) mtl.textContent = "Menu";
        setTimeout(() => {
          const rect = el.getBoundingClientRect();
          glide(rect.top + cur - 10);
        }, 60);
      };
      a.addEventListener("click", handler);
      cleanups.push(() => a.removeEventListener("click", handler));
    });

    document.querySelectorAll<HTMLElement>("[data-go]").forEach((b) => {
      const handler = () => {
        const sel = b.dataset.go;
        const el = sel ? document.querySelector(sel) : null;
        if (el) {
          const rect = el.getBoundingClientRect();
          glide(rect.top + cur - 10);
        }
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    // ---------- NAV ----------
    const nav = document.getElementById("nav");
    function onNavScroll() {
      nav?.classList.toggle("tight", window.scrollY > 60);
    }
    window.addEventListener("scroll", onNavScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onNavScroll));

    const mt = document.getElementById("mtog");
    function onMtogClick() {
      const open = document.body.classList.toggle("menu");
      if (mtl) mtl.textContent = open ? "Close" : "Menu";
    }
    mt?.addEventListener("click", onMtogClick);
    cleanups.push(() => mt?.removeEventListener("click", onMtogClick));

    function onKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        document.body.classList.remove("menu");
        if (mtl) mtl.textContent = "Menu";
      }
    }
    window.addEventListener("keydown", onKeydown);
    cleanups.push(() => window.removeEventListener("keydown", onKeydown));

    // ---------- CURSOR ----------
    const cd = document.getElementById("cd");
    const cr = document.getElementById("cr");
    const crl = document.getElementById("crl");
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    function onMouseMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (cd) cd.style.transform = `translate3d(${mx}px,${my}px,0)`;
    }
    window.addEventListener("mousemove", onMouseMove);
    cleanups.push(() => window.removeEventListener("mousemove", onMouseMove));

    let cursorRaf = requestAnimationFrame(function cf() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      if (cr) cr.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      cursorRaf = requestAnimationFrame(cf);
    });
    cleanups.push(() => cancelAnimationFrame(cursorRaf));

    document
      .querySelectorAll<HTMLElement>("a, button, .srow, .crs-c")
      .forEach((el) => {
        const enter = () => cr?.classList.add("hot");
        const leave = () => cr?.classList.remove("hot");
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          el.removeEventListener("mouseenter", enter);
          el.removeEventListener("mouseleave", leave);
        });
      });

    document.querySelectorAll<HTMLElement>("[data-cursor]").forEach((el) => {
      const enter = () => {
        if (crl) crl.textContent = el.dataset.cursor || "";
        cr?.classList.add("lbl");
      };
      const leave = () => cr?.classList.remove("lbl");
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    });

    document.querySelectorAll<HTMLElement>("#stats, #contact").forEach((el) => {
      const enter = () => cr?.classList.add("inv");
      const leave = () => cr?.classList.remove("inv");
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    });

    // ---------- FILTER ----------
    const fbs = Array.from(document.querySelectorAll<HTMLButtonElement>(".fb"));
    fbs.forEach((b) => {
      const handler = () => {
        fbs.forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        const f = b.dataset.f;
        document.querySelectorAll<HTMLElement>(".pc").forEach((c) => {
          c.classList.toggle("hide", f !== "all" && c.dataset.c !== f);
        });
        parallax();
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    // ---------- CAROUSEL ----------
    let ti = 0;
    const tt = document.getElementById("tt");
    const tds = Array.from(document.querySelectorAll<HTMLButtonElement>(".tdot"));
    function tgo(n: number) {
      if (tds.length === 0) return;
      ti = (n + tds.length) % tds.length;
      if (tt) tt.style.transform = `translateX(-${ti * 100}%)`;
      tds.forEach((d, i) => d.classList.toggle("on", i === ti));
    }
    const tp = document.getElementById("tp");
    const tn = document.getElementById("tn");
    let ta: ReturnType<typeof setInterval> | null = null;
    function rst() {
      if (ta) clearInterval(ta);
      ta = setInterval(() => tgo(ti + 1), 6200);
    }
    function onPrev() {
      tgo(ti - 1);
      rst();
    }
    function onNext() {
      tgo(ti + 1);
      rst();
    }
    tp?.addEventListener("click", onPrev);
    tn?.addEventListener("click", onNext);
    cleanups.push(() => {
      tp?.removeEventListener("click", onPrev);
      tn?.removeEventListener("click", onNext);
    });
    tds.forEach((d, i) => {
      const handler = () => {
        tgo(i);
        rst();
      };
      d.addEventListener("click", handler);
      cleanups.push(() => d.removeEventListener("click", handler));
    });
    ta = setInterval(() => tgo(ti + 1), 6200);
    cleanups.push(() => {
      if (ta) clearInterval(ta);
    });
    const tst = document.getElementById("tst");
    function onTstEnter() {
      if (ta) clearInterval(ta);
    }
    function onTstLeave() {
      rst();
    }
    tst?.addEventListener("mouseenter", onTstEnter);
    tst?.addEventListener("mouseleave", onTstLeave);
    cleanups.push(() => {
      tst?.removeEventListener("mouseenter", onTstEnter);
      tst?.removeEventListener("mouseleave", onTstLeave);
    });

    // ---------- FORM ----------
    const frm = document.getElementById("frm") as HTMLFormElement | null;
    const sub = document.getElementById("sub");
    let formTimeout: ReturnType<typeof setTimeout> | null = null;
    function onSubmit(e: Event) {
      e.preventDefault();
      if (sub) sub.textContent = "Message Sent ✓";
      formTimeout = setTimeout(() => {
        if (sub) sub.innerHTML = "Send Message ↗";
        frm?.reset();
      }, 3400);
    }
    frm?.addEventListener("submit", onSubmit);
    cleanups.push(() => {
      frm?.removeEventListener("submit", onSubmit);
      if (formTimeout) clearTimeout(formTimeout);
    });

    // ---------- LOAD ----------
    const ld = document.getElementById("ld");
    function heroIn() {
      const els = document.querySelectorAll(
        "#hero [data-split], #hero .rv, #hero .media"
      );
      els.forEach((el, i) => {
        setTimeout(() => el.classList.add("on"), i * 90);
      });
    }
    function loaderOut() {
      if (ld && !ld.classList.contains("out")) {
        ld.classList.add("out");
        heroIn();
        parallax();
      }
    }
    function afterLoad(fn: () => void) {
      if (document.readyState === "complete") fn();
      else window.addEventListener("load", fn, { once: true });
    }
    const loadTimeouts: Array<ReturnType<typeof setTimeout>> = [];
    afterLoad(() => {
      loadTimeouts.push(setTimeout(loaderOut, 1250));
    });
    loadTimeouts.push(setTimeout(loaderOut, 2600));
    cleanups.push(() => loadTimeouts.forEach(clearTimeout));

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}

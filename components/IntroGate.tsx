/**
 * Homepage intro gate (server component).
 *
 * The inline script runs while the HTML is parsed, before the hero below it is painted, and turns
 * the intro on only for the first visit in this browser session with motion allowed. Without
 * JavaScript the class is never set, so the overlay never shows. If the intro script fails later,
 * a CSS animation hides the overlay after 4s (see .intro in globals.css).
 * HeroParticles plays the intro and removes the class when it ends.
 */
export const INTRO_KEY = "9t-intro";

const script = `(function(){try{if(sessionStorage.getItem("${INTRO_KEY}"))return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;document.documentElement.classList.add("intro-pending")}catch(e){}})();`;

export default function IntroGate() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div id="intro" className="intro" aria-hidden="true" />
    </>
  );
}

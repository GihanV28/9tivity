/**
 * Homepage intro overlay (server component).
 *
 * The root layout's inline script (introScript below) runs while the HTML is parsed, before the hero
 * is painted, and turns the intro on only for a first visit to "/" in this browser session with motion
 * allowed. It lives in the layout because React does not run <script> tags rendered by a page on
 * client-side navigation (and warns about them). Without JavaScript the class is never set, so the
 * overlay never shows. If the intro fails later, a CSS animation hides the overlay after 4s
 * (see .intro in globals.css). HeroParticles plays the intro and removes the class when it ends.
 */
export const INTRO_KEY = "9t-intro";

export const introScript = `(function(){try{if(location.pathname!=="/")return;if(sessionStorage.getItem("${INTRO_KEY}"))return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;document.documentElement.classList.add("intro-pending")}catch(e){}})();`;

export default function IntroGate() {
  return <div id="intro" className="intro" aria-hidden="true" />;
}

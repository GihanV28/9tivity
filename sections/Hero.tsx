import { hero } from "@/lib/content";
import { SplitChars, SplitWords, SplitWordItems } from "@/components/SplitText";

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-top">
        <h1 className="display h-xl hero-h" data-split="char">
          <SplitChars text={hero.wordmark} />
        </h1>
        <div className="hero-meta" data-split="word">
          <SplitWordItems items={hero.meta} />
        </div>
      </div>
      <div className="hero-grid">
        <div>
          <p className="eyebrow" data-split="word" style={{ marginBottom: 20 }}>
            <SplitWords text={hero.eyebrow} />
          </p>
          <p className="lead" data-split="word">
            <SplitWords text={hero.lead} />
          </p>
          <div className="hero-cta rv d3">
            {hero.ctas.map((cta) => (
              <button
                key={cta.label}
                className={cta.variant === "ghost" ? "btn ghost" : "btn"}
                data-go={cta.href}
              >
                {cta.label}
              </button>
            ))}
          </div>
        </div>
        <div className="media wipe hero-media" data-px="60" data-cursor="Explore">
          <div className="media-in">
            <div className="ph">{hero.mediaCaption}</div>
          </div>
        </div>
      </div>
      <div className="mq">
        <div className="mq-t">
          {hero.marquee.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="mq-t" aria-hidden="true">
          {hero.marquee.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

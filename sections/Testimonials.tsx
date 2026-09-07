import { testimonials } from "@/lib/content";
import { SplitChars, SplitWords } from "@/components/SplitText";

export default function Testimonials() {
  return (
    <section id="tst">
      <div className="shead">
        <div>
          <span className="eyebrow" data-split="word">
            <SplitWords text={testimonials.eyebrow} />
          </span>
          <h2 className="display h-l" data-split="char">
            <SplitChars text={testimonials.headingLines.join("\n")} />
          </h2>
        </div>
      </div>
      <div className="tv rv">
        <div className="tt" id="tt">
          {testimonials.items.map((t) => (
            <div className="ts" key={t.name}>
              <blockquote>{t.quote}</blockquote>
              <div className="who">
                <span>{t.name}</span>
                <i>{t.company}</i>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="tctl">
        <button className="tarr" id="tp" aria-label="Previous testimonial">
          ←
        </button>
        <button className="tarr" id="tn" aria-label="Next testimonial">
          →
        </button>
        <div className="tdots" id="tdots">
          {testimonials.items.map((t, i) => (
            <button
              className={i === 0 ? "tdot on" : "tdot"}
              key={t.name}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

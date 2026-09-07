import { work } from "@/lib/content";
import { SplitChars, SplitWords } from "@/components/SplitText";

export default function Work() {
  return (
    <section id="work">
      <div className="shead">
        <div>
          <span className="eyebrow" data-split="word">
            <SplitWords text={work.eyebrow} />
          </span>
          <h2 className="display h-l" data-split="char">
            <SplitChars text={work.headingLines.join("\n")} />
          </h2>
        </div>
        <div className="fbar rv d1">
          {work.filters.map((f, i) => (
            <button
              key={f.value}
              className={i === 0 ? "fb on" : "fb"}
              data-f={f.value}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="work">
        {work.projects.map((p) => (
          <article className="pc" data-c={p.category} key={p.title}>
            <div className="media" data-px="70" data-cursor="View">
              <div className="media-in">
                <div className="ph">{p.caption}</div>
              </div>
            </div>
            <div className="pmeta">
              <h3>{p.title}</h3>
              <span className="num">{p.categoryLabel}</span>
            </div>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

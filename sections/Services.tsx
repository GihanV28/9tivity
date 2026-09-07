import { services } from "@/lib/content";
import { SplitChars, SplitWords } from "@/components/SplitText";

export default function Services() {
  return (
    <section id="services">
      <div className="shead">
        <div>
          <span className="eyebrow" data-split="word">
            <SplitWords text={services.eyebrow} />
          </span>
          <h2 className="display h-l" data-split="char">
            <SplitChars text={services.headingLines.join("\n")} />
          </h2>
        </div>
        <p className="lead rv d1">{services.lead}</p>
      </div>
      <div className="slist">
        {services.rows.map((row) => (
          <div className="srow rv" data-go={row.go} key={row.num}>
            <span className="num">{row.num}</span>
            <h3>{row.title}</h3>
            <p>{row.desc}</p>
            <span className="arw">↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}

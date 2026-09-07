import { stats } from "@/lib/content";
import { SplitChars, SplitWords } from "@/components/SplitText";

const delayClasses = ["", "d1", "d2"];

export default function Stats() {
  return (
    <section id="stats">
      <div className="shead">
        <div>
          <span className="eyebrow" data-split="word">
            <SplitWords text={stats.eyebrow} />
          </span>
          <h2 className="display h-l" data-split="char">
            <SplitChars text={stats.headingLines.join("\n")} />
          </h2>
        </div>
        <p className="lead rv d1">{stats.lead}</p>
      </div>
      <div className="stats-g rv">
        {stats.counters.map((c) => (
          <div className="stat" key={c.label}>
            <b>
              <span className="cnt" data-t={c.target}>
                0
              </span>
              <i>+</i>
            </b>
            <span>{c.label}</span>
          </div>
        ))}
      </div>
      <div className="difs">
        {stats.differentiators.map((d, i) => (
          <div className={`dif rv ${delayClasses[i] || ""}`.trim()} key={d.letter}>
            <span className="num">{d.letter}</span>
            <h4>{d.title}</h4>
            <p>{d.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

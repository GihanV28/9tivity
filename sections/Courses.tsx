import { courses } from "@/lib/content";
import { SplitChars, SplitWords } from "@/components/SplitText";

export default function Courses() {
  return (
    <section id="courses">
      <div className="shead">
        <div>
          <span className="eyebrow" data-split="word">
            <SplitWords text={courses.eyebrow} />
          </span>
          <h2 className="display h-l" data-split="char">
            <SplitChars text={courses.headingLines.join("\n")} />
          </h2>
        </div>
        <p className="lead rv d1">{courses.lead}</p>
      </div>
      <div className="crs rv">
        {courses.items.map((c) => (
          <div className="crs-c" key={c.num}>
            <div className="crs-top">
              <span className="num">{c.num}</span>
              <span className="lvl">{c.level}</span>
            </div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <div className="cm">
              <span>{c.duration}</span>
              <span>{c.batch}</span>
            </div>
            <button className="enr">
              Enroll Now <span>↗</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

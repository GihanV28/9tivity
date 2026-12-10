import WorkCard from "@/components/WorkCard";
import { clientWork, products } from "@/lib/work";

/** Homepage "Our work": proof straight after the measurable outcomes. Client work first, then our own products. */
export default function WorkSection() {
  const [featured, ...rest] = clientWork;
  return (
    <section id="work" aria-labelledby="work-h">
      <div className="shead">
        <h2 id="work-h" className="display h-l">Our work</h2>
        <p className="lead">What we have built and grown for clients, with the numbers where we have them.</p>
      </div>
      <div className="wgrid">
        <WorkCard item={featured} featured sizes="(max-width: 900px) 92vw, 55vw" />
        {rest.map((w) => <WorkCard key={w.slug} item={w} sizes="(max-width: 900px) 92vw, 45vw" />)}
      </div>

      <div className="shead wprod-head">
        <h2 className="display h-l">Our products</h2>
        <p className="lead">Software we build and run ourselves, shaped by the problems we see in client work.</p>
      </div>
      <div className="wgrid">
        {products.map((p) => <WorkCard key={p.slug} item={p} sizes="(max-width: 900px) 92vw, 45vw" />)}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import HeroParticles from "@/components/HeroParticles";
import { faqs, services, stack, steps } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section id="hero">
        <HeroParticles />
        <p className="eyebrow">Growth partner for businesses · Colombo, Sri Lanka</p>
        <h1 className="display h-xl">Get found.<br />Get enquiries.<br /><span className="acc">Grow.</span></h1>
        <p className="lead">9tivity builds growth plans for businesses, then delivers them: digital presence, content, SEO, AEO and GEO, websites and software, all measured against your numbers.</p>
        <div className="hero-cta">
          <Link className="btn" href="#contact">Get a free growth check</Link>
          <Link className="btn ghost" href="#process">See how it works</Link>
        </div>
      </section>

      <section id="services">
        <div className="shead">
          <div><span className="eyebrow">What we do</span><h2 className="display h-l">One plan, four parts</h2></div>
          <p className="lead">Start with the audit. Add only what your plan shows you need.</p>
        </div>
        <div className="slist">
          {services.map((s, i) => (
            <Link className="srow" href={`/services/${s.slug}`} key={s.slug}>
              <span className="num">0{i + 1}</span>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <span className="arw" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="process" className="light">
        <div className="shead">
          <div><span className="eyebrow">How it works</span><h2 className="display h-l">From first look to monthly growth</h2></div>
        </div>
        <ol className="cards four">
          {steps.map((s, i) => (
            <li key={s.title}><span className="num">Step {i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </section>

      <section id="measure">
        <div className="shead">
          <div><span className="eyebrow">Measurement</span><h2 className="display h-l">Your numbers, your accounts</h2></div>
          <p className="lead">We set up tracking before we promote anything, under your business&apos;s own accounts, so the data stays with you.</p>
        </div>
        <ul className="cards five">
          {stack.map((t) => (<li key={t.name}><h3>{t.name}</h3><p>{t.use}</p></li>))}
        </ul>
      </section>

      <section id="faq">
        <div className="shead">
          <div><span className="eyebrow">Questions</span><h2 className="display h-l">FAQ</h2></div>
        </div>
        <Faq items={faqs} />
      </section>

      <Contact />
    </>
  );
}

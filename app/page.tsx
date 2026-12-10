import type { Metadata } from "next";
import Link from "next/link";
import AboutSection from "@/components/AboutSection";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import HeroParticles from "@/components/HeroParticles";
import IntroGate from "@/components/IntroGate";
import OutcomesNetwork from "@/components/OutcomesNetwork";
import ProcessFlow from "@/components/ProcessFlow";
import WorkSection from "@/components/WorkSection";
import { faqs, outcomes, processFaqs, stack, steps } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <IntroGate />
      <section id="hero">
        <HeroParticles />
        <p className="kicker">Outcome-delivering growth firm in Colombo, Sri Lanka</p>
        <h1 className="display h-xl">Get found.<br />Get enquiries.<br /><span className="acc">Grow.</span></h1>
        <p className="lead">9tivity is an outcome-delivering growth firm. We plan the work, deliver it (digital presence, content, SEO, AEO and GEO, websites and software) and measure it against your numbers.</p>
        <div className="hero-cta">
          <Link className="btn" href="#contact">Get a free growth check</Link>
          <Link className="btn ghost" href="#process">See how it works</Link>
        </div>
      </section>

      <section id="process" aria-labelledby="process-h">
        <div className="shead">
          <h2 id="process-h" className="display h-l">From first look to monthly growth</h2>
          <p className="lead">Four steps. Hover or tap a step to see what it covers.</p>
        </div>
        <ProcessFlow steps={steps} />
      </section>

      <section id="outcomes" className="light" aria-labelledby="outcomes-h">
        <OutcomesNetwork outcomes={outcomes} headingId="outcomes-h" />
      </section>

      <WorkSection />

      <section id="measure">
        <div className="split">
          <div>
            <h2 className="display h-l">Your numbers, your accounts</h2>
            <p className="lead">We set up tracking before we promote anything, under your business&apos;s own accounts, so the data stays with you.</p>
          </div>
          <dl className="deflist">
            {stack.map((t) => (<div key={t.name}><dt>{t.name}</dt><dd>{t.use}</dd></div>))}
          </dl>
        </div>
      </section>

      <AboutSection />

      <section id="faq">
        <div className="shead">
          <h2 className="display h-l">FAQ</h2>
        </div>
        <Faq items={[...faqs, ...processFaqs]} />
      </section>

      <Contact />
    </>
  );
}

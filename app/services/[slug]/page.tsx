import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { title: s.title, description: s.description, url, siteName: site.name, type: "website" },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      <Breadcrumbs name={s.name} path={`/services/${s.slug}`} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.description,
          url: `${site.url}/services/${s.slug}`,
          provider: { "@id": `${site.url}/#business` },
        }}
      />
      <section className="page-head">
        <h1 className="display h-m">{s.title}</h1>
        <p className="lead">{s.answer}</p>
        <div className="hero-cta"><a className="btn" href="#contact">Get a free growth check</a></div>
      </section>
      <section className="light">
        <h2 className="display h-m sub">What is included</h2>
        <ul className="cards four">
          {s.includes.map((x) => (<li key={x.title}><h3>{x.title}</h3><p>{x.text}</p></li>))}
        </ul>
        <h2 className="display h-m sub gap">What we measure</h2>
        <ul className="ticks">{s.measures.map((m) => <li key={m}>{m}</li>)}</ul>
        {s.caseStudy && (
          <p className="case-link">
            <Link href={s.caseStudy.href}>{s.caseStudy.label} <span aria-hidden="true">→</span></Link>
          </p>
        )}
      </section>
      <section>
        <h2 className="display h-m sub">Common questions</h2>
        <Faq items={s.faqs} />
      </section>
      <Contact interest={s.name} />
    </>
  );
}

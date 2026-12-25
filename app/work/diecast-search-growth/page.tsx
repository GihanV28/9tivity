import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";
import Image from "next/image";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

const path = "/work/diecast-search-growth";
const title = "SEO case study: Diecast by Fariq";
const description = "How 9tivity improved search visibility for Diecast by Fariq in Qatar, and what we are measuring next.";
const headline = "Helping Diecast by Fariq get found in Qatar";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | 9tivity`, description, url: path, siteName: site.name, type: "article" },
};

// Google Search Console, 28-day periods. Figures include searches for the store's own name.
const periods = ["25 Aug to 21 Sep", "13 Oct to 9 Nov", "10 Nov to 7 Dec"];
const results = [
  { label: "Clicks", values: ["29", "95", "166"] },
  { label: "Appearances in results", values: ["227", "1,034", "3,900"] },
];

const start = [
  "Software updates were overdue, with 35 vulnerabilities flagged",
  "The homepage had no meta description",
  "The site loaded slowly on mobile",
  "There was no agreed keyword list or search baseline",
];

const did = [
  {
    h: "Made the site safe to build on.",
    p: "We tested updates on a copy of the store first, then updated WordPress, WooCommerce and 13 other plugins. Flagged vulnerabilities went from 35 to 0 at the time of the update.",
  },
  { h: "Set up measurement.", p: "We connected Google Search Console and Google Analytics 4 and agreed a list of 10 target keywords." },
  {
    h: "Matched pages to what collectors search.",
    p: "We rewrote the homepage and shop page titles and descriptions, set up brand pages for Mini GT, Inno64, Kaido House, Pop Race and Tarmac Works, and linked them from the main menu.",
  },
  { h: "Helped Google find the products.", p: "We submitted 48 in-stock product pages that Google had crawled but not indexed." },
  { h: "Cleared up stock status.", p: "Every out-of-stock product now shows a sold-out badge." },
];

const alsoChanged = [
  "Mobile speed has improved since September",
  "Product and business structured data is live, so search engines can read key details",
  "The store has appeared by name in Google's AI Overview",
];

const next = [
  {
    h: "Answer and AI search (AEO and GEO).",
    p: "Publishing clear answers on delivery, payment and pre-orders, and checking regularly how AI tools describe the store.",
  },
  {
    h: "Measurement audit.",
    p: "Using Google Tag Manager and Microsoft Clarity, we will check that enquiries and purchases are recorded correctly and see where visitors get stuck on the way to checkout.",
  },
];

export default function DiecastCaseStudy() {
  return (
    <>
      <Breadcrumbs name="Diecast by Fariq case study" path={path} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline,
          description,
          url: `${site.url}${path}`,
          image: `${site.url}/work/diecast.webp`,
          datePublished: "2026-12-10",
          author: { "@id": `${site.url}/#business` },
          publisher: { "@id": `${site.url}/#business` },
          about: { "@type": "Organization", name: "Diecast by Fariq", url: "https://diecastbyfariq.com/" },
        }}
      />
      <section className="page-head cs-head">
        <p className="kicker">Case study · SEO, AEO and GEO · Online retail · Qatar</p>
        <h1 className="display h-m">{headline}</h1>
        <p className="lead">
          Diecast by Fariq, a 1:64 diecast model car store in Doha, needed a healthier website and a way for collectors to
          find it through search.
        </p>
        <div className="cs-shot">
          <Image src="/work/diecast.webp" alt="The Diecast by Fariq online store homepage" fill sizes="(max-width: 900px) 92vw, 1100px" loading="eager" />
        </div>
      </section>

      <section className="light cs-body">
        <div className="cs-block">
          <h2 className="display h-m">The starting point</h2>
          <ul className="cs-list">{start.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>

        <div className="cs-block">
          <h2 className="display h-m">What we did</h2>
          <ol className="cs-steps">
            {did.map((d) => (
              <li key={d.h}><h3>{d.h}</h3><p>{d.p}</p></li>
            ))}
          </ol>
        </div>

        <div className="cs-block">
          <h2 className="display h-m">What changed</h2>
          <div className="cs-table-wrap">
            <table className="cs-table">
              <caption>Google Search, 28 days</caption>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Measure</span></th>
                  {periods.map((p) => <th key={p} scope="col">{p}</th>)}
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.values.map((v, i) => <td key={periods[i]} className={i === r.values.length - 1 ? "is-now" : undefined}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cs-source">
            Source: Google Search Console. Figures include searches for the store&apos;s own name. Interest in one new
            model release contributed a large share of recent appearances. These are search figures, not sales.
          </p>
          <ul className="cs-list">{alsoChanged.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>

        <div className="cs-block">
          <h2 className="display h-m">What comes next</h2>
          <ol className="cs-steps">
            {next.map((d) => (
              <li key={d.h}><h3>{d.h}</h3><p>{d.p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cs-cta">
        <h2 className="display h-l">Want the same check for your business?</h2>
        <a className="btn" href="#contact">Get a free growth check <span aria-hidden="true">→</span></a>
      </section>
      <Contact interest="SEO, AEO and GEO" />
    </>
  );
}

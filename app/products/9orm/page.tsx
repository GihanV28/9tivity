import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";
import Image from "next/image";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

const path = "/products/9orm";
const title = "9ORM: Order and Operations Management";
const description =
  "9ORM is 9tivity's order and operations system for online sellers: orders, stock, point of sale, finance, procurement, HR and courier dispatch in one place.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | 9tivity`, description, url: path, siteName: site.name, type: "website" },
};

const steps = [
  {
    h: "Orders come in on their own.",
    p: "Website checkouts post straight into 9ORM through its orders API, and staff add phone, WhatsApp and walk-in orders on one screen. Each order gets a number, and the customer record is created or updated.",
  },
  {
    h: "Stock follows every order.",
    p: "Stock comes down on each sale, comes back on returns, and goes up when goods are received against a purchase order. Products can have sizes, colours and other variants.",
  },
  {
    h: "Parcels go out with a waybill.",
    p: "One click sends an order to Fardar Express and saves the waybill number on the order, so the team can see what has been dispatched and what is still waiting.",
  },
  {
    h: "The money adds up.",
    p: "Cash and bank accounts, transfers, expenses, customer credit and supplier payments sit alongside sales, and reports show the business for any date range.",
  },
];

const modules = [
  { h: "Orders", p: "Create, track and dispatch orders, with returns and damages recorded against them." },
  { h: "Products and stock", p: "Variants, stock movements and goods received notes, with low-stock alerts." },
  { h: "Point of sale", p: "Counter sales in POS sessions that feed the same stock and reports." },
  { h: "Customers and credit", p: "One record per customer, with order history and credit owed." },
  { h: "Finance", p: "Cash and bank accounts, transfers, expenses and supplier payments." },
  { h: "Procurement", p: "Suppliers, purchase orders and goods received." },
  { h: "HR", p: "Departments and employee records." },
  { h: "SMS", p: "Contact lists and SMS campaigns to customers." },
  { h: "Reports and dashboard", p: "Orders, revenue, pending orders and stock at a glance, for any period." },
  { h: "Activity log", p: "Who changed what, and when." },
];

export default function OrmPage() {
  return (
    <>
      <Breadcrumbs name="9ORM" path={path} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "9ORM",
          description,
          url: `${site.url}${path}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          image: `${site.url}/work/9orm.webp`,
          creator: { "@id": `${site.url}/#business` },
        }}
      />
      <section className="page-head cs-head">
        <p className="kicker">Our product · In development</p>
        <h1 className="display h-m">9ORM: order and operations management for online sellers</h1>
        <p className="lead">
          One system for running an online store behind the scenes. Orders arrive from your website on their own, stock
          updates as you sell, and parcels go to the courier with a waybill number, without copying anything between
          spreadsheets.
        </p>
        <div className="hero-cta"><a className="btn" href="#contact">Request a demo</a></div>
        <div className="cs-shot">
          <Image src="/work/9orm.webp" alt="The 9ORM dashboard with orders, stock, finance, procurement and HR in the menu" fill sizes="(max-width: 900px) 92vw, 1100px" loading="eager" />
        </div>
      </section>

      <section className="light cs-body">
        <div className="cs-block">
          <h2 className="display h-m">How it works</h2>
          <ol className="cs-steps">
            {steps.map((s) => <li key={s.h}><h3>{s.h}</h3><p>{s.p}</p></li>)}
          </ol>
        </div>
        <div className="cs-block">
          <h2 className="display h-m">What is inside</h2>
          <ul className="cards four">
            {modules.map((m) => <li key={m.h}><h3>{m.h}</h3><p>{m.p}</p></li>)}
          </ul>
        </div>
        <div className="cs-block">
          <h2 className="display h-m">Where it stands</h2>
          <p className="cs-prose">
            9ORM was first built for an online fashion brand in Sri Lanka, and we are developing it into a product for
            other online sellers. Demos are by request: tell us how you sell today and we will walk you through it.
          </p>
        </div>
      </section>
      <Contact interest="9ORM demo" />
    </>
  );
}

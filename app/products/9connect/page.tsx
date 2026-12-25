import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

const path = "/products/9connect";
const title = "9Connect: A Customer Desk for Sri Lankan Teams";
const description =
  "9Connect, in development by 9tivity: WhatsApp, Instagram, Messenger and web chat in one inbox, with an AI agent that replies in Sinhala, Tamil and English.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | 9tivity`, description, url: path, siteName: site.name, type: "website" },
};

const steps = [
  {
    h: "Connect your channels.",
    p: "Sign up yourself and connect WhatsApp Business through Meta's own sign-up flow, then add Instagram, Messenger and a chat widget for your website.",
  },
  {
    h: "Work from one inbox.",
    p: "Every conversation lands in one place with a clear owner and a status: open, waiting on the customer, waiting on us, or closed. Notes, saved replies, labels and each customer's full history sit alongside.",
  },
  {
    h: "Let the AI agent reply first.",
    p: "It answers from your FAQs, price lists and documents in Sinhala, Tamil, English or a mix of them, keeps to your business hours, and hands over to a person when asked, when it is unsure, or when a topic is outside what you allow. It can also book appointments into Google Calendar.",
  },
  {
    h: "Get a summary and a score for every chat.",
    p: "Each conversation gets a short summary, and each closed chat a quality score against your own checklist, such as greeting, accuracy, tone and resolution. Agents see their own scores and the reasons, so it works as coaching, not surveillance.",
  },
  {
    h: "See how the desk is doing.",
    p: "A dashboard shows first response time, resolution time, missed conversations, volume by channel, customer satisfaction from a one-question WhatsApp survey, and how many conversations the AI handled.",
  },
];

const first = [
  "Self-serve sign-up, team roles and invites",
  "WhatsApp, Instagram, Messenger and a website chat widget",
  "Shared inbox with owners, statuses, notes and saved replies",
  "AI agent in Sinhala, Tamil, English and Singlish, with handover to your team",
  "AI summaries and quality scores, with each agent's own view",
  "Supervisor dashboard and WhatsApp satisfaction survey",
  "Appointment booking through Google Calendar",
  "Order lookup from Shopify or WooCommerce",
  "Privacy controls: consent notice, data retention, and export or delete a customer's data",
  "Works in a phone browser, for teams who reply from their phones",
];

const later = [
  "Phone calls: numbers through a local telco, call recording, transcripts and scoring",
  "A missed call that turns into a WhatsApp follow-up",
  "Broadcasts and campaigns",
  "More channels, based on what customers ask for",
];

export default function ConnectPage() {
  return (
    <>
      <Breadcrumbs name="9Connect" path={path} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          description,
          url: `${site.url}${path}`,
          publisher: { "@id": `${site.url}/#business` },
        }}
      />
      <section className="page-head cs-head">
        <p className="kicker">Our product · In development</p>
        <h1 className="display h-m">9Connect: one customer desk for every chat</h1>
        <p className="lead">
          A customer desk Sri Lankan teams can set up themselves: every WhatsApp, Instagram, Messenger and web chat
          message in one shared inbox, with an AI agent that answers in Sinhala, Tamil, English and Singlish, and hands
          over to your team when it should.
        </p>
        <p className="cs-notice">
          9Connect is in development. This page describes how it is designed to work, and features may change before launch.
        </p>
        <div className="hero-cta"><a className="btn" href="#contact">Ask for early access</a></div>
      </section>

      <section className="light cs-body">
        <div className="cs-block">
          <h2 className="display h-m">How it will work</h2>
          <ol className="cs-steps">
            {steps.map((s) => <li key={s.h}><h3>{s.h}</h3><p>{s.p}</p></li>)}
          </ol>
        </div>
        <div className="cs-block cs-two">
          <div>
            <h2 className="display h-m">Planned for the first release</h2>
            <ul className="cs-list">{first.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h2 className="display h-m">Coming later</h2>
            <ul className="cs-list">{later.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>
      <Contact interest="9Connect early access" />
    </>
  );
}

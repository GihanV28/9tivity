import Image from "next/image";
import Link from "next/link";
import type { WorkItem } from "@/lib/work";

/** Drawn stand-in for 9Connect, which has no screens yet: four channels flowing into one inbox. */
function ConnectVisual() {
  return (
    <div className="cx" aria-hidden="true">
      <ul className="cx-ch">
        {["WhatsApp", "Instagram", "Messenger", "Web chat"].map((c) => <li key={c}>{c}</li>)}
      </ul>
      <div className="cx-inbox">
        <strong>9Connect</strong>
        <span className="cx-row is-ai">AI agent · replied in Sinhala</span>
        <span className="cx-row">Handed over to your team</span>
        <span className="cx-row">Order lookup · waiting on us</span>
      </div>
    </div>
  );
}

/**
 * One project card. The main call to action (case study or product page) stretches over the whole card,
 * so the card is one click target, while the client's own site links stay separately clickable above it.
 */
export default function WorkCard({ item, featured = false, sizes }: { item: WorkItem; featured?: boolean; sizes: string }) {
  return (
    <article className={`wcard${featured ? " is-featured" : ""}${item.page ? " has-page" : ""}`}>
      <div className="wcard-media">
        {item.image ? <Image src={item.image.src} alt={item.image.alt} fill sizes={sizes} /> : <ConnectVisual />}
        <span className="wcard-status"><i aria-hidden="true" />{item.status}</span>
      </div>
      <div className="wcard-body">
        <p className="wcard-kicker">{item.kicker}</p>
        <h3 className="wcard-title">{item.title}</h3>
        <p className="wcard-text">{item.summary}</p>
        {item.note && <p className="wcard-note">{item.note}</p>}
        <ul className="wcard-tags" aria-label="Tools and services">
          {item.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="wcard-links">
          {item.page && (
            <Link className="wcard-cta" href={item.page.href}>
              {item.page.label} <span aria-hidden="true">→</span>
            </Link>
          )}
          {item.links.map((l) => (
            <a key={l.href} className="wcard-ext" href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

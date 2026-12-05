import Link from "next/link";
import { services } from "@/lib/content";
import { site, socials, whatsappHref } from "@/lib/site";
import CookieSettings from "@/components/CookieSettings";

export default function Footer() {
  return (
    <footer>
      <div className="fcols">
        <div>
          <span className="eyebrow">9tivity</span>
          <p>Growth plans, digital presence and software for businesses. Based in {site.location}.</p>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            {whatsappHref && <li><a href={whatsappHref}>WhatsApp</a></li>}
            <li><Link href="/privacy">Privacy</Link></li>
            <CookieSettings />
          </ul>
        </div>
        <div>
          <h2>Follow</h2>
          <ul>
            {socials.map((s) => (
              <li key={s.name}><a href={s.url} target="_blank" rel="me noopener noreferrer">{s.name}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="fbot"><span>© {new Date().getFullYear()} 9tivity</span></div>
    </footer>
  );
}

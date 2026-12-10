import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/content";
import { site, socials, whatsappHref } from "@/lib/site";
import CookieSettings from "@/components/CookieSettings";

export default function Footer() {
  return (
    <footer>
      <div className="fcols">
        <div>
          <Image className="flogo" src="/brand/9tivity-wordmark-white.png" alt="9tivity" width={1200} height={205} sizes="180px" />
          <p>An outcome-delivering growth firm: we plan, build and run the work that gets businesses found and brings in enquiries. Based in {site.location}.</p>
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
          <h2>Company</h2>
          <ul>
            <li><Link href="/#process">How it works</Link></li>
            <li><Link href="/#work">Our work</Link></li>
            <li><Link href="/work/diecast-search-growth">Case study: Diecast by Fariq</Link></li>
            <li><Link href="/products/9orm">9ORM</Link></li>
            <li><Link href="/products/9connect">9Connect</Link></li>
            <li><Link href="/#about">About</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
            <CookieSettings />
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            {whatsappHref && <li><a href={whatsappHref}>WhatsApp</a></li>}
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

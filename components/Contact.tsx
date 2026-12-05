import LeadForm from "@/components/LeadForm";
import { site, socials, whatsappHref } from "@/lib/site";

export default function Contact({ interest }: { interest?: string }) {
  return (
    <section id="contact">
      <div className="cta-h">
        <span className="eyebrow">Start here</span>
        <h2 className="display h-l">Free growth check</h2>
        <p className="lead">Send us your website or social page. We will point out the biggest gaps in how customers find and contact you.</p>
      </div>
      <div className="cgrid">
        <div className="cinfo">
          <div className="ci"><strong>Email</strong><a href={`mailto:${site.email}`}>{site.email}</a></div>
          {whatsappHref && <div className="ci"><strong>WhatsApp</strong><a href={whatsappHref}>Message us</a></div>}
          <div className="ci"><strong>Location</strong><span>{site.location}</span></div>
          <div className="ci">
            <strong>Follow</strong>
            <ul className="ci-socials">
              {socials.map((s) => (
                <li key={s.name}><a href={s.url} target="_blank" rel="me noopener noreferrer">{s.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <LeadForm interest={interest} />
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";
import { contact } from "@/lib/content";
import { SplitChars, SplitWords } from "@/components/SplitText";

const submitStyle = {
  justifySelf: "start",
  "--bg": "var(--ink)",
  "--fg": "var(--paper)",
} as unknown as CSSProperties;

export default function Contact() {
  return (
    <section id="contact">
      <div className="cta-h">
        <span className="eyebrow" data-split="word">
          <SplitWords text={contact.eyebrow} />
        </span>
        <h2 className="display h-xl" data-split="char">
          <SplitChars text={contact.heading} />
        </h2>
        <p className="lead rv d2">{contact.lead}</p>
      </div>
      <div className="cgrid">
        <div className="cinfo rv">
          {contact.info.map((item) => (
            <div className="ci" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
        <form className="frm rv d2" id="frm">
          <div className="frow">
            <div className="fg">
              <label htmlFor="contact-name">Full Name</label>
              <input id="contact-name" type="text" name="name" placeholder="Your name" />
            </div>
            <div className="fg">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="your@email.com"
              />
            </div>
          </div>
          <div className="fg">
            <label htmlFor="contact-service">Service Interested In</label>
            <select id="contact-service" name="service" defaultValue="">
              <option value="">Select a service…</option>
              {contact.serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="fg">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell us about your project…"
            />
          </div>
          <button type="submit" className="btn dark" id="sub" style={submitStyle}>
            Send Message ↗
          </button>
        </form>
      </div>
    </section>
  );
}

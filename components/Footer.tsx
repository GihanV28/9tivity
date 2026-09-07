import { Fragment } from "react";
import { footer } from "@/lib/content";

export default function Footer() {
  return (
    <footer>
      <div className="fcols">
        <div>
          <span className="eyebrow">{footer.wordmark}</span>
          <p>{footer.brandBlurb}</p>
          <div className="socs">
            {footer.socials.map((s) => (
              <a href="#" key={s}>
                {s}
              </a>
            ))}
          </div>
        </div>
        {footer.columns.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="fwm">{footer.wordmark}</div>
      <div className="fbot">
        <span>{footer.copyright}</span>
        <span>
          {footer.legal.map((link, i) => (
            <Fragment key={link.label}>
              {i > 0 && " · "}
              <a href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </span>
      </div>
    </footer>
  );
}

import { overlayLinks, overlayFooter } from "@/lib/content";

export default function MenuOverlay() {
  return (
    <div id="ov">
      <ul className="ov-links">
        {overlayLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href}>
              <small>{link.num}</small>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="ov-foot">
        {overlayFooter.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}

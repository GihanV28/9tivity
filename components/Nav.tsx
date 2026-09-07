import { navLinks } from "@/lib/content";

export default function Nav() {
  return (
    <header className="nav" id="nav">
      <a href="#hero" className="brand">
        9tivity
      </a>
      <div className="nav-r">
        <nav className="nav-mini">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button className="mtog" id="mtog" aria-label="Menu">
          <span id="mtogl">Menu</span>
          <i />
        </button>
      </div>
    </header>
  );
}

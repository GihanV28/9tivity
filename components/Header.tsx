import Link from "next/link";

export default function Header() {
  return (
    <header className="nav">
      <Link href="/" className="brand">9tivity</Link>
      <nav className="nav-mini" aria-label="Main">
        <Link href="/#services">Services</Link>
        <Link href="/#process">How it works</Link>
        <Link href="/#faq">FAQ</Link>
        <Link href="/#contact" className="nav-cta">Free growth check</Link>
      </nav>
    </header>
  );
}

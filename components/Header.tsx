import Image from "next/image";
import Link from "next/link";
import BrandLink from "@/components/BrandLink";

/**
 * Fixed header with no background, blended with `mix-blend-mode: difference` (see .nav in globals.css):
 * the white logo and links show white over dark sections and dark over light ones.
 * The logo scrolls back to the top on the homepage and links home elsewhere (see BrandLink).
 */
export default function Header() {
  return (
    <header className="nav">
      <BrandLink>
        <Image src="/brand/9tivity-wordmark-white.png" alt="9tivity" width={1200} height={205} loading="eager" sizes="120px" />
      </BrandLink>
      <nav className="nav-mini" aria-label="Main">
        <Link href="/#process">How it works</Link>
        <Link href="/#work">Our work</Link>
        <Link href="/#about" className="nav-keep">About</Link>
        <Link href="/#faq">FAQ</Link>
        <Link href="/#contact" className="nav-cta">Free growth check</Link>
      </nav>
    </header>
  );
}

// Client work and 9tivity's own products, shown in the homepage "Our work" section and on their own pages.
// Every figure here comes from the client's own reporting (Google Search Console for Diecast by Fariq).
// Don't add numbers, quotes or results that we can't show a source for.

export type WorkLink = { label: string; href: string };

export type WorkItem = {
  slug: string;
  name: string;
  /** Small line above the title: type of work, sector, place. */
  kicker: string;
  title: string;
  summary: string;
  status: string;
  /** Short note under the summary, e.g. what happens next. */
  note?: string;
  image: { src: string; alt: string } | null;
  tags: string[];
  /** Our own page for this work (case study or product page). */
  page?: { href: string; label: string };
  /** The client's or product's own sites. */
  links: WorkLink[];
};

/** Extra choices in the contact form, preselected from the product pages. */
export const productInterests = ["9ORM demo", "9Connect early access"] as const;

export const clientWork: WorkItem[] = [
  {
    slug: "diecast-by-fariq",
    name: "Diecast by Fariq",
    kicker: "Case study · SEO, AEO and GEO · Online retail · Qatar",
    title: "Helping Diecast by Fariq get found in Qatar",
    summary:
      "Search clicks went from 95 to 166, and search appearances from 1,034 to 3,900, comparing two 28-day periods in October to December 2026.",
    status: "Ongoing",
    image: { src: "/work/diecast.webp", alt: "The Diecast by Fariq online store homepage" },
    tags: ["WordPress", "WooCommerce", "Search Console", "Google Analytics 4"],
    page: { href: "/work/diecast-search-growth", label: "Read the case study" },
    links: [{ label: "diecastbyfariq.com", href: "https://diecastbyfariq.com/" }],
  },
  {
    slug: "adum-culture",
    name: "Adum Culture",
    kicker: "E-commerce build · Fashion · Sri Lanka",
    title: "Adum Culture",
    summary:
      "A full online store for a Sri Lankan clothing brand: a Next.js storefront with card payments through OnePay and instalments through Koko, an admin panel with a garment cost calculator, and order dispatch through the Fardar Express courier API with waybill tracking.",
    status: "Ongoing · on hold",
    note: "The brand has paused trading for now. When it resumes, our next work is content creation, Google Tag Manager setup, and SEO, AEO and GEO.",
    image: { src: "/work/adumculture.webp", alt: "The Adum Culture online store homepage" },
    tags: ["Next.js", "Node.js", "OnePay", "Koko", "Fardar Express API"],
    links: [{ label: "adumculture.com", href: "https://www.adumculture.com/" }],
  },
  {
    slug: "preserve-nutra",
    name: "Preserve Nutra",
    kicker: "Headless Shopify · Ceylon cinnamon · Sri Lanka",
    title: "Preserve Nutra",
    summary:
      "Moving a Shopify store for Ceylon cinnamon capsules, oil and tea to a new headless storefront: a Next.js front end on a NestJS service layer over Shopify. Alongside the build we provide SEO, AEO and GEO, and ongoing consulting.",
    status: "Ongoing · new storefront in preview",
    image: { src: "/work/preservenutra.webp", alt: "The new Preserve Nutra storefront homepage" },
    tags: ["Next.js", "NestJS", "Shopify", "SEO, AEO and GEO", "Consulting"],
    links: [
      { label: "Current site", href: "https://preservenutra.com/" },
      { label: "New storefront (preview)", href: "https://preservenutra-frontend.vercel.app/" },
    ],
  },
];

export const products: WorkItem[] = [
  {
    slug: "9orm",
    name: "9ORM",
    kicker: "Our product · In development",
    title: "9ORM",
    summary:
      "Order and operations management for online sellers: orders, stock, point of sale, finance, procurement, HR and courier dispatch in one place.",
    status: "In development · demo on request",
    image: { src: "/work/9orm.webp", alt: "The 9ORM dashboard with orders, stock, finance, procurement and HR in the menu" },
    tags: ["React", "Node.js", "Express", "Fardar Express API"],
    page: { href: "/products/9orm", label: "How it works" },
    links: [],
  },
  {
    slug: "9connect",
    name: "9Connect",
    kicker: "Our product · In development",
    title: "9Connect",
    summary:
      "A customer desk for Sri Lankan teams: WhatsApp, Instagram, Messenger and web chat in one inbox, with an AI agent that replies in Sinhala, Tamil and English.",
    status: "In development",
    image: null,
    tags: ["WhatsApp", "Instagram", "Messenger", "Web chat", "AI agent"],
    page: { href: "/products/9connect", label: "How it will work" },
    links: [],
  },
];

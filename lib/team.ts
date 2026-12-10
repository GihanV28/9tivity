export type Person = {
  slug: string;
  name: string;
  role: string;
  /** Served path under /public. Until the file exists, /about shows an initials placeholder. */
  photo: string;
  /** Only add a bio the person has supplied or approved. */
  bio?: string;
  founder?: boolean;
};

export const team: Person[] = [
  {
    slug: "gihan",
    name: "Gihan Wanninayaka",
    role: "CEO, Founder & Software Engineer",
    photo: "/team/gihan.webp",
    founder: true,
    bio: "Leads every 9tivity engagement and owns delivery. A full-stack engineer with 2+ years of shipped work, from online stores and client portals to AI decision tools and SEO, GEO and AEO. Gihan turns each growth plan into the systems it needs and coordinates the marketing, data and finance specialists around it.",
  },
  {
    slug: "sayuri",
    name: "Sayuri Herath",
    role: "Co-Founder & Accountant",
    photo: "/team/sayuri.webp",
    founder: true,
    bio: "3+ years in accounting, with SAP, Tally and QuickBooks, and CA Sri Lanka Business Level in progress. Sayuri runs the money side of 9tivity: budgets, quotes, invoicing and tax. She keeps every growth plan costed and every result checkable against the books.",
  },
  {
    slug: "sachintha",
    name: "Sachintha Prabhath",
    role: "Co-Founder & MarTech Specialist",
    photo: "/team/sachintha.webp",
    founder: true,
    bio: "3+ years helping businesses grow by connecting marketing, data and AI. Sachintha runs AI-driven Meta and Google Ads campaigns and builds the tracking behind them, so every visit, click and booked demo is measured and every rupee of ad spend can be traced to results. He also grows how brands are found across Google, answer engines and AI tools like ChatGPT and uses AI agents and automation to make sure no enquiry slips through.",
  },
  {
    slug: "kanchana",
    name: "Kanchana Ekanayake",
    role: "Product & Growth Consultant",
    photo: "/team/kanchana.webp",
    bio: "5+ years building and shipping products in fintech and real estate tech: credit-risk analytics for South Asian banks, property market intelligence, and AI search visibility (SEO, AEO, GEO). Kanchana turns business data into growth plans that show where enquiries are leaking and what to fix first.",
  },
];

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

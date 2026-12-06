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
  { slug: "gihan", name: "Gihan Wanninayaka", role: "CEO, Founder & Software Engineer", photo: "/team/gihan.jpg", founder: true },
  { slug: "sayuri", name: "Sayuri Herath", role: "Co-Founder & Accountant", photo: "/team/sayuri.jpg", founder: true },
  { slug: "sachintha", name: "Sachintha Prabhath", role: "Co-Founder & MarTech Specialist", photo: "/team/sachintha.jpg", founder: true },
  {
    slug: "kanchana",
    name: "Kanchana Ekanayake",
    role: "Product & Growth Consultant",
    photo: "/team/kanchana.jpg",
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

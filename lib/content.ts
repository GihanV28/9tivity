export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  summary: string;
  answer: string;
  includes: { title: string; text: string }[];
  measures: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "business-audit",
    name: "Business Growth Audit",
    title: "Business Growth Audit for Sri Lankan Businesses",
    description:
      "A review of your website, search visibility, tracking, Google Business Profile and sales follow-up, ending in a prioritised growth plan.",
    summary: "Find where enquiries and sales are leaking before you spend more on marketing.",
    answer:
      "A business growth audit checks how customers find you, what happens when they arrive and how you follow up. You get a written, prioritised list of what to fix first and why.",
    includes: [
      { title: "Visibility", text: "Search results, AI answers, Google Maps and your social pages." },
      { title: "Website and store", text: "Speed, mobile experience, enquiry and checkout paths." },
      { title: "Tracking", text: "GA4, Search Console, Meta Pixel and, for online stores, Merchant Center." },
      { title: "Operations", text: "How leads, orders and customer records move, and where software would save time." },
    ],
    measures: ["Baseline traffic and enquiries", "Tracking gaps found", "Prioritised actions with owners"],
    faqs: [
      { q: "What do you need from me?", a: "Your website and social links. For the full audit, view-only access to the analytics and business accounts you already have." },
      { q: "Do I have to buy anything after the audit?", a: "No. The plan is yours, and you can act on it with us, your own team or another supplier." },
    ],
  },
  {
    slug: "seo-aeo-geo",
    name: "SEO, AEO and GEO",
    title: "SEO, AEO and GEO Services in Sri Lanka",
    description:
      "Get found on Google, Google Maps and AI answers. Technical SEO, local SEO, answer and generative engine optimisation, reported monthly.",
    summary: "Get found on Google, on Maps and in AI-generated answers.",
    answer:
      "SEO helps your pages rank in search results. AEO (answer engine optimisation) structures content so it can be quoted as a direct answer. GEO (generative engine optimisation) helps AI tools understand and mention your business. They share one foundation: a fast, clear, trustworthy website.",
    includes: [
      { title: "Technical SEO", text: "Crawling, indexing, speed, structured data and site structure." },
      { title: "Local SEO", text: "Google Business Profile, categories, service areas, reviews and consistent contact details." },
      { title: "Answer content", text: "Pages that answer the questions your buyers actually ask." },
      { title: "Store SEO", text: "Product and category pages, plus Merchant Center product feeds." },
    ],
    measures: ["Search Console clicks and impressions", "Ranking for agreed queries", "Calls, direction requests and enquiries"],
    faqs: [
      { q: "Can you guarantee the first position on Google?", a: "No. Nobody can honestly guarantee a ranking. We commit to specific work and report what changed." },
      { q: "How long does SEO take?", a: "Technical fixes can be picked up within weeks. Meaningful ranking and enquiry growth usually takes several months, depending on competition." },
    ],
  },
  {
    slug: "content-creation",
    name: "Content and Digital Presence",
    title: "Content Creation and Digital Presence in Sri Lanka",
    description:
      "Content planning, posts, short video and business profile setup that keeps your brand active and feeds enquiries into one funnel.",
    summary: "Stay visible with content that leads somewhere: an enquiry, a booking or an order.",
    answer:
      "Digital presence is every place a customer checks before trusting you: your website, Google Business Profile and social pages. We keep them consistent, active and connected to a way to enquire.",
    includes: [
      { title: "Plan", text: "A monthly content calendar tied to your offers and busy seasons." },
      { title: "Create", text: "Posts, short video scripts and edits, and website articles." },
      { title: "Profiles", text: "Google Business Profile, Facebook, Instagram and LinkedIn setup and upkeep." },
      { title: "Promote", text: "Meta and Google campaigns with the Meta Pixel and conversions configured. Ad spend is separate." },
    ],
    measures: ["Reach and profile actions", "Website visits from content", "Enquiries and cost per enquiry"],
    faqs: [
      { q: "Which platforms should my business be on?", a: "The ones your customers use to decide. We start with one or two and do them properly." },
      { q: "Is ad spend included?", a: "No. You pay the ad platform directly, so you always see where the money goes." },
    ],
  },
  {
    slug: "software-solutions",
    name: "Websites and Software Solutions",
    title: "Websites, Online Stores and Business Software in Sri Lanka",
    description:
      "Conversion-focused websites, online stores, web apps and workflow automation built to support how your business sells and operates.",
    summary: "Websites, stores and tools that turn attention into orders and cut manual work.",
    answer:
      "We build the system your growth plan calls for: a website that collects enquiries, a store that takes orders, or a web app that replaces spreadsheets and repeated manual steps.",
    includes: [
      { title: "Business websites", text: "Fast, mobile-first pages with clear enquiry and WhatsApp paths." },
      { title: "Online stores", text: "Catalogue, payments, delivery rules and product feeds." },
      { title: "Web apps and POS", text: "Custom tools for bookings, orders, stock and billing." },
      { title: "Automation", text: "Lead capture into a CRM, follow-up messages and reporting dashboards." },
    ],
    measures: ["Conversion rate", "Page speed", "Hours of manual work removed"],
    faqs: [
      { q: "Do I need a new website?", a: "Not always. If your current one can be fixed for less, the audit will say so." },
      { q: "Who owns the website and accounts?", a: "You do, on full payment. Analytics, ad and business accounts are set up under your business." },
    ],
  },
];

export const steps = [
  { title: "Check", text: "A free first look at your website, Google presence and tracking, with the biggest gaps pointed out." },
  { title: "Audit and plan", text: "A full review with your data, turned into a written growth plan with priorities and a quote." },
  { title: "Build", text: "We fix the foundations: website, profiles, tracking and any software the plan needs." },
  { title: "Grow", text: "A monthly cycle of content, search work and campaigns, reviewed against your numbers." },
];

export const stack = [
  { name: "Google Analytics 4", use: "What visitors do and which channels bring enquiries." },
  { name: "Search Console", use: "The searches that show your site and the pages Google can index." },
  { name: "Business Profile", use: "How you appear on Google Search and Maps." },
  { name: "Merchant Center", use: "Product listings on Google, for businesses selling online." },
  { name: "Meta Pixel", use: "Which Facebook and Instagram ads lead to action." },
];

export const faqs = [
  { q: "What is a growth plan?", a: "A written list of what to do over the next few months to win more customers, in priority order, with what each step costs and how it will be measured." },
  { q: "Who do you work with?", a: "Small and growing businesses that want more enquiries, bookings or online orders, in Sri Lanka and remotely." },
  { q: "Where are you based?", a: "Colombo, Sri Lanka." },
  { q: "What if I have no website or tracking yet?", a: "That is a normal starting point. The plan begins with the foundations." },
];

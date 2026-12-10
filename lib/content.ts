export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  summary: string;
  answer: string;
  includes: { title: string; text: string }[];
  measures: string[];
  /** Optional link to a case study, shown under "What we measure". */
  caseStudy?: { href: string; label: string };
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "business-audit",
    name: "Business Growth Audit",
    title: "Business Growth Audit for Sri Lankan Businesses",
    description:
      "A review of your website, search and AI visibility, tracking, Google Business Profile and sales follow-up, ending in a prioritised growth plan.",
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
      "Get found on Google, Maps and AI answers. Technical SEO, local SEO, AEO and GEO, reported monthly on mentions, citations and enquiries.",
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
    caseStudy: { href: "/work/diecast-search-growth", label: "See how this looked for Diecast by Fariq" },
    faqs: [
      { q: "Can you guarantee the first position on Google?", a: "No. Nobody can honestly guarantee a ranking. We commit to specific work and report what changed." },
      { q: "How long does SEO take?", a: "Technical fixes can be picked up within weeks. Meaningful ranking and enquiry growth usually takes several months, depending on competition." },
    ],
  },
  {
    slug: "content-creation",
    name: "Content and Digital Presence",
    title: "Content and Digital Presence in Sri Lanka",
    description:
      "Content planning, posts, short video and profile setup that keep your business visible and lead to enquiries, bookings and orders.",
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
    title: "Websites, Online Stores and Software in Sri Lanka",
    description:
      "Websites, online stores, web apps and automation built to turn visits into orders and cut manual work, measured against your numbers.",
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

export type Step = {
  title: string;
  text: string;
  /** Growth areas the step covers, shown in the homepage process section. */
  areas: string[];
  /** What the step produces, revealed per step in the homepage process section. Plain language, no tool names. */
  items: { name: string; text: string }[];
};

export const steps: Step[] = [
  {
    title: "Check",
    text: "A free first look at your website, Google presence and tracking, with the biggest gaps pointed out.",
    areas: ["Data Intelligence"],
    items: [
      { name: "Search Visibility Intelligence", text: "How you show up on Google Search, Maps and AI answers today, and which searches you are missing." },
      { name: "Business Performance Intelligence", text: "A baseline of your traffic, enquiries and sales, so every later change can be measured against it." },
    ],
  },
  {
    title: "Audit and plan",
    text: "A full review with your data, turned into a written growth plan with priorities and a quote.",
    areas: ["Growth Strategy"],
    items: [
      { name: "Market Opportunity Intelligence", text: "Who your best customers are, what they look for, and where competitors leave room." },
      { name: "Customer Behaviour Intelligence", text: "Where visitors hesitate or leave your site before they enquire or buy." },
      { name: "Revenue & Conversion Intelligence", text: "Which channels and pages actually turn into enquiries and sales, with tracking you can trust." },
    ],
  },
  {
    title: "Build",
    text: "We fix the foundations: website, profiles, tracking and any software the plan needs.",
    areas: ["Technology", "Automation"],
    items: [
      { name: "Digital Experience Infrastructure", text: "A fast website or online store built to turn visits into enquiries and orders." },
      { name: "Lead & Customer Management Systems", text: "One place where every enquiry lands and gets followed up, so none are lost." },
      { name: "Business Process Automation", text: "Repeated manual steps, such as follow-up messages and reports, handled automatically." },
    ],
  },
  {
    title: "Grow",
    text: "A monthly cycle of content, search work and campaigns, reviewed against your numbers.",
    areas: ["Customer Acquisition", "Optimisation"],
    items: [
      { name: "Digital Discoverability", text: "Monthly search and content work, so more of the right people find you on Google, Maps and AI answers." },
      { name: "Customer Acquisition Systems", text: "Paid campaigns set up to bring in enquiries, judged by what each enquiry costs." },
      { name: "Growth Performance Optimisation", text: "A monthly review of your numbers, then changes to whatever is not working." },
    ],
  },
];

/** Where the four steps lead, shown at the end of the homepage process flow. */
export const outcomes = [
  { name: "Visibility", text: "More of the right people find you on Google, Maps and AI answers. Measured by mentions, citations and search impressions." },
  { name: "Customers", text: "More enquiries from people ready to buy. Measured by enquiries and what each one costs." },
  { name: "Efficiency", text: "Fewer manual steps between an enquiry and a sale. Measured by hours of work removed." },
  { name: "Revenue", text: "Enquiries that turn into sales. Measured against the baseline taken in the first step." },
];

export const processFaqs = [
  { q: "Do I have to commit to all four steps?", a: "No. The check is free, and the plan is yours to act on with us, your own team or another supplier." },
  { q: "Can you guarantee a ranking or an AI mention?", a: "No. Nobody can honestly guarantee a ranking or that an AI tool will mention you. We commit to specific work and report what we measure: mentions, citations and enquiries." },
];

export const stack = [
  { name: "Google Analytics 4", use: "What visitors do and which channels bring enquiries." },
  { name: "Search Console", use: "The searches that show your site and the pages Google can index." },
  { name: "Business Profile", use: "How you appear on Google Search and Maps." },
  { name: "Merchant Center", use: "Product listings on Google, for businesses selling online." },
  { name: "Meta Pixel", use: "Which Facebook and Instagram ads lead to action." },
];

export const faqs = [
  { q: "What is an outcome-delivering growth firm?", a: "A firm judged on results, not activity. 9tivity agrees the outcomes that matter to your business (visibility, customers, efficiency and revenue), does the work to move them, and reports each month on what we measured: mentions, citations, enquiries and sales against your starting baseline." },
  { q: "How is 9tivity different from a marketing agency?", a: "An agency is usually paid for activity: posts, ads or hours. We start from the outcome you want, write the plan, deliver the work (content, SEO, AEO, GEO, websites and software) and report against your own numbers, so you can see what each step changed." },
  { q: "What is AI visibility, or AEO and GEO?", a: "Whether AI tools such as ChatGPT, Gemini and Perplexity mention or cite your business when people ask about what you sell. We check it, improve the content and signals those tools rely on, and track mentions and citations over time." },
  { q: "What is a growth plan?", a: "A written list of what to do over the next few months to win more customers, in priority order, with what each step costs and how it will be measured." },
  { q: "Who do you work with?", a: "Small and growing businesses that want more enquiries, bookings or online orders, in Sri Lanka and remotely." },
  { q: "Where are you based?", a: "Colombo, Sri Lanka." },
  { q: "What if I have no website or tracking yet?", a: "That is a normal starting point. The plan begins with the foundations." },
];

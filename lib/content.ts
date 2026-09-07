// All copy for the 9tivity site. Sourced verbatim from the design reference
// (`9tivity Agency.html`). Do not edit copy here without checking the reference.

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Courses", href: "#courses" },
  { label: "Contact", href: "#contact" },
];

export const overlayLinks = [
  { num: "01", label: "Services", href: "#services" },
  { num: "02", label: "Work", href: "#work" },
  { num: "03", label: "Courses", href: "#courses" },
  { num: "04", label: "Clients", href: "#tst" },
  { num: "05", label: "Contact", href: "#contact" },
];

export const overlayFooter = [
  "Colombo, Sri Lanka",
  "hello@9tivity.lk",
  "+94 77 XXX XXXX",
  "© 2026",
];

export const hero = {
  wordmark: "9tivity",
  meta: ["Software Engineering Studio", "Colombo · Sri Lanka", "Est. 2022"],
  eyebrow: "Engineering Tomorrow's Solutions",
  lead: "From POS systems to enterprise ERP, web to mobile — we build software that drives real business growth.",
  ctas: [
    { label: "Explore Services", href: "#services", variant: "solid" as const },
    { label: "Get a Free Consultation", href: "#contact", variant: "ghost" as const },
  ],
  mediaCaption: "studio / team photograph — full bleed",
  marquee: [
    "POS Systems",
    "ERP Solutions",
    "Web Development",
    "Mobile Apps",
    "Academic Courses",
    "IT Consultation",
  ],
};

export const services = {
  eyebrow: "What We Do",
  headingLines: ["Compre", "hensive"],
  lead: "Comprehensive software solutions — from enterprise-grade systems to cutting-edge mobile apps, every solution is crafted with precision and purpose.",
  rows: [
    {
      num: "01",
      title: "POS Systems",
      desc: "Powerful point-of-sale solutions for retail, hospitality and F&B — with real-time analytics and seamless cloud sync.",
      go: "#contact",
    },
    {
      num: "02",
      title: "ERP Solutions",
      desc: "End-to-end enterprise resource planning that unifies finance, HR, inventory and operations in one powerful platform.",
      go: "#contact",
    },
    {
      num: "03",
      title: "Web Development",
      desc: "Stunning, high-performance websites and web apps built with modern stacks that scale alongside your ambition.",
      go: "#contact",
    },
    {
      num: "04",
      title: "Mobile Applications",
      desc: "Native and cross-platform iOS & Android apps designed for exceptional UX and rock-solid performance at any scale.",
      go: "#contact",
    },
    {
      num: "05",
      title: "Academic IT Courses",
      desc: "Hands-on, industry-ready courses in programming, web development and software engineering for the next generation.",
      go: "#courses",
    },
    {
      num: "06",
      title: "IT Consultation",
      desc: "Strategic technology consulting to align your digital roadmap with business goals — from architecture reviews to vendor selection.",
      go: "#contact",
    },
  ],
};

export const stats = {
  eyebrow: "Our Impact",
  headingLines: ["Why", "9tivity"],
  lead: "We measure our success by the growth we create for clients and students across Sri Lanka and beyond.",
  counters: [
    { target: 50, label: "Projects Delivered" },
    { target: 200, label: "Students Trained" },
    { target: 35, label: "Happy Clients" },
    { target: 4, label: "Years of Excellence" },
  ],
  differentiators: [
    {
      letter: "A",
      title: "Fast Delivery, Zero Compromise",
      desc: "Agile methodology + rigorous QA ensures every release ships on time and production-ready, without sacrificing quality.",
    },
    {
      letter: "B",
      title: "Enterprise-Grade Security",
      desc: "Best practices in security, data protection and compliance are baked into every system we build — your data is always safe.",
    },
    {
      letter: "C",
      title: "Dedicated Local Support",
      desc: "Based in Sri Lanka, we offer real-time support in your time zone with a team that genuinely cares about your success.",
    },
  ],
};

export type ProjectCategory = "web" | "mobile" | "enterprise";

export const work = {
  eyebrow: "Our Work",
  headingLines: ["Featured", "Projects"],
  filters: [
    { label: "All", value: "all" as const },
    { label: "Web", value: "web" as const },
    { label: "Mobile", value: "mobile" as const },
    { label: "Enterprise", value: "enterprise" as const },
  ],
  projects: [
    {
      category: "web" as ProjectCategory,
      title: "RetailPro E-Commerce Platform",
      categoryLabel: "Web",
      caption: "retailpro storefront screenshot",
      tags: ["React", "Node.js", "MongoDB"],
    },
    {
      category: "enterprise" as ProjectCategory,
      title: "Manufacturing ERP System",
      categoryLabel: "Enterprise",
      caption: "erp dashboard screenshot",
      tags: ["Laravel", "Vue.js", "MySQL"],
    },
    {
      category: "mobile" as ProjectCategory,
      title: "FoodLink Delivery App",
      categoryLabel: "Mobile",
      caption: "foodlink app screens",
      tags: ["Flutter", "Firebase", "Stripe"],
    },
    {
      category: "enterprise" as ProjectCategory,
      title: "HotelSync POS Solution",
      categoryLabel: "Enterprise",
      caption: "hotelsync pos terminal photo",
      tags: ["Electron", "React", "SQLite"],
    },
    {
      category: "web" as ProjectCategory,
      title: "LexaLaw Corporate Portal",
      categoryLabel: "Web",
      caption: "lexalaw portal screenshot",
      tags: ["Next.js", "Tailwind", "Prisma"],
    },
    {
      category: "mobile" as ProjectCategory,
      title: "FitTrack Wellness App",
      categoryLabel: "Mobile",
      caption: "fittrack app screens",
      tags: ["React Native", "Node.js", "PostgreSQL"],
    },
  ],
};

export const courses = {
  eyebrow: "Learn With Us",
  headingLines: ["Academic", "Courses"],
  lead: "Industry-aligned programs taught by practicing engineers. Build real skills, launch real careers.",
  items: [
    {
      num: "01",
      level: "Beginner",
      title: "Full-Stack Web Development",
      desc: "Master HTML, CSS, JavaScript, React and Node.js. Build real-world projects from day one with hands-on labs and live mentorship.",
      duration: "12 Weeks",
      batch: "20 / Batch",
    },
    {
      num: "02",
      level: "Intermediate",
      title: "Mobile App Development",
      desc: "Build cross-platform apps with Flutter and React Native. State management, API integration, and deployment to App Store & Play Store.",
      duration: "10 Weeks",
      batch: "15 / Batch",
    },
    {
      num: "03",
      level: "Advanced",
      title: "Enterprise Systems & ERP Design",
      desc: "Enterprise architecture, database design, system integration, and building production-grade ERP modules — with real business case studies.",
      duration: "16 Weeks",
      batch: "12 / Batch",
    },
  ],
};

export const testimonials = {
  eyebrow: "Client Reviews",
  headingLines: ["What", "Clients Say"],
  items: [
    {
      quote:
        "“9tivity transformed our retail operations completely. The POS system is intuitive, fast, and our staff adopted it within days.”",
      name: "Roshan Fernando",
      company: "Ceylon Retail Group, Colombo",
    },
    {
      quote:
        "“The ERP they built has streamlined everything — procurement to payroll. Operational efficiency improved by over 40% in the first quarter.”",
      name: "Priya Wickramasinghe",
      company: "Apex Manufacturing Ltd.",
    },
    {
      quote:
        "“I enrolled in the Full-Stack course and landed a junior developer role within 2 months of graduating. The project-based approach made the difference.”",
      name: "Dilshan Jayawardena",
      company: "Course Graduate → Junior Developer",
    },
    {
      quote:
        "“Our mobile app exceeded every expectation. 9tivity understands both technology and business strategy — that combination is incredibly rare.”",
      name: "Amaya Silva",
      company: "Founder, HealthBridge App",
    },
  ],
};

export const contact = {
  eyebrow: "Start a Project",
  heading: "Let's Build",
  lead: "Ready to transform your business with technology that actually works? Let's talk.",
  info: [
    { label: "Location", value: "Colombo, Sri Lanka" },
    { label: "Email", value: "hello@9tivity.lk" },
    { label: "Phone", value: "+94 77 XXX XXXX" },
    { label: "Business Hours", value: "Mon–Fri, 9am–6pm (IST)" },
  ],
  serviceOptions: [
    "POS System",
    "ERP Solution",
    "Web Development",
    "Mobile App",
    "Academic Course",
    "IT Consultation",
  ],
};

export const footer = {
  brandBlurb:
    "Sri Lanka's forward-thinking software engineering studio — building systems that power businesses and educating the engineers of tomorrow.",
  socials: ["LinkedIn", "Facebook", "Instagram", "GitHub"],
  columns: [
    {
      title: "Services",
      links: [
        { label: "POS Systems", href: "#services" },
        { label: "ERP Solutions", href: "#services" },
        { label: "Web Development", href: "#services" },
        { label: "Mobile Apps", href: "#services" },
        { label: "IT Consultation", href: "#services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#" },
        { label: "Portfolio", href: "#work" },
        { label: "Courses", href: "#courses" },
        { label: "Reviews", href: "#tst" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Courses",
      links: [
        { label: "Full-Stack Web Dev", href: "#courses" },
        { label: "Mobile App Dev", href: "#courses" },
        { label: "Enterprise Systems", href: "#courses" },
        { label: "View All Courses", href: "#courses" },
      ],
    },
  ],
  wordmark: "9tivity",
  copyright: "© 2026 9tivity (Pvt) Ltd — Made in Sri Lanka",
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

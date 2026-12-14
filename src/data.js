// Single source of truth for the site's content.
// Edit text here; components and SEO metadata read from it.

export const SITE_URL = (import.meta.env?.VITE_SITE_URL || "").replace(/\/$/, "");

export const profile = {
  name: "Samuel Adeniyi",
  handle: "theFrontrade",
  role: "Frontend & Mobile Engineer",
  location: "Kaduna, Nigeria · working worldwide",
  email: "sadeniyi016@gmail.com",
  phone: "+2348175547226",
  phoneDisplay: "+234 817 554 7226",
  resume: "/Samuel_Adeniyi_Resume.docx",
  photo: "/img/samuel-adeniyi.webp",
  education: "B.Tech, Surveying & Geo-Informatics — FUT Minna",
  tagline:
    "Frontend and mobile engineer with four years of experience building fast, accessible web and mobile products — from federal government platforms to fintech apps — with React, Next.js and TypeScript.",
};

export const socials = [
  { id: "github", label: "GitHub", href: "https://github.com/theFrontrade" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/thefrontrade" },
  { id: "twitter", label: "X / Twitter", href: "https://twitter.com/thefrontrade" },
];

export const roles = ["web apps", "mobile apps", "fintech products", "dashboards", "landing pages"];

export const stack = [
  "React", "Next.js", "TypeScript", "JavaScript", "React Native", "iOS & Android apps", "Push notifications", "Biometric auth", "Tailwind CSS", "Redux",
  "Material UI", "Styled Components", "Google Maps API", "HTML5", "CSS3", "Git", "REST APIs",
];

export const about = [
  {
    title: "Who I am",
    body:
      "A calm, fast-learning frontend engineer based in Kaduna who genuinely enjoys seeing the people around him grow. I studied Surveying & Geo-Informatics at FUT Minna, which is where my eye for precision and structure comes from.",
  },
  {
    title: "What I do",
    body:
      "I build polished, production-ready products on both web and mobile — iOS & Android apps, government portals, fintech and crypto platforms, admin dashboards and landing pages — taking them from the first screen to launch. I aim to be a strategic partner, not just a pair of hands.",
  },
  {
    title: "How I work",
    body:
      "Over four years I've shipped work for federal ministries, professional institutes, startups and open-source teams, collaborating closely with backend, DevOps and design. Clean code, reusable components, pixel-perfect UI and clear communication are non-negotiable.",
  },
];

export const services = [
  {
    n: "01",
    title: "Mobile apps",
    body: "React Native apps for iOS & Android shipped end to end — onboarding, KYC, payments, push notifications, Face ID / fingerprint login and dark mode.",
  },
  {
    n: "02",
    title: "Web applications",
    body: "Dashboards, portals and SaaS products built in React and Next.js with typed, maintainable code.",
  },
  {
    n: "03",
    title: "Landing pages",
    body: "Conversion-focused marketing sites that load fast, rank well and feel great on every screen.",
  },
  {
    n: "04",
    title: "UI engineering",
    body: "Translating Figma designs into pixel-perfect, accessible components and reusable design systems.",
  },
  {
    n: "05",
    title: "Performance & SEO",
    body: "Core Web Vitals, semantic markup and structured data so your product is found — and stays fast.",
  },
];

const img = (file) => `/img/projects/${file}.webp`;

export const projects = [
  {
    slug: "tapnob-mobile",
    name: "Tapnob Mobile App",
    kind: "Mobile app · iOS & Android",
    year: "Feb – Sep 2026",
    desc:
      "The Tapnob mobile app, built from the ground up in React Native for iOS and Android: sign-up and authentication, tiered KYC verification, buying and selling Bitcoin, USDT and USDC, airtime, data and bill payments, a Naira wallet, push notifications, Face ID / fingerprint login and a full dark mode.",
    images: ["tapnob-mobile-showcase", "tapnob-m-home-dark", "tapnob-m-home", "tapnob-m-kyc", "tapnob-m-settings"].map(img),
    link: "https://tapnob.com/",
    stack: ["React Native", "TypeScript", "iOS", "Android"],
    featured: true,
  },
  {
    slug: "tapnob",
    name: "Tapnob Web Platform",
    kind: "Fintech · Web app",
    year: "Feb – Sep 2026",
    desc:
      "A digital finance platform to buy and sell Bitcoin, USDT and USDC for Naira, send money across Nigeria with Bitcoin, and pay for airtime, data, electricity and cable TV. I redesigned the landing page, dashboard, profile and KYC flow, and built the bills feature.",
    images: ["tapnob-w-landing", "tapnob-w-dashboard"].map(img),
    link: "https://tapnob.com/",
    stack: ["React", "TypeScript", "Tailwind"],
    featured: true,
  },
  {
    slug: "renewed-hope",
    name: "Renewed Hope Housing Portal",
    kind: "Government · Web platform",
    year: "Federal Ministry",
    desc:
      "A Federal Ministry of Housing & Urban Development portal that helps Nigerians discover, apply for and own homes — property listings, mortgage flows, wallet and support in one place. Built with Qshelter, including the user and developer dashboards and every email template and offer letter the platform sends.",
    images: ["rh1", "rh2", "rh3", "rh4"].map(img),
    link: "https://renewedhopehomes.fmhud.gov.ng/",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    featured: true,
  },
  {
    slug: "cipmn",
    name: "CIPMN Platforms",
    kind: "Professional body · 3 platforms",
    year: "Nov 2025 – Jun 2026",
    desc:
      "Digital services for the Chartered Institute of Project Managers of Nigeria. I redesigned the admin and member dashboards, added leave requests, recruitment and lead tracking, and built the Accredited Training Provider and corporate-member platforms end to end — onboarding, invoices, messaging, learning schedules and attendance.",
    images: ["cipmn-admin", "cipmn-member", "cipmn-member-calendar"].map(img),
    link: "https://app.cipmn.gov.ng/sign-in",
    links: [
      { label: "ATP portal", href: "https://atp.cipmn.gov.ng/" },
      { label: "Corporate members", href: "https://corporate-members.cipmn.gov.ng/" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    featured: true,
  },
  {
    slug: "m-reif",
    name: "M-REIF",
    kind: "Government · Mortgage platform",
    year: "Ministry of Finance",
    desc:
      "A Ministry of Finance platform that helps Nigerians and developers secure mortgage loans to buy or build property, in partnership with mortgage banks.",
    images: ["mreif-properties", "mreif-application", "mreif-dashboard", "mreif-inspection"].map(img),
    link: "https://www.mreif.com.ng/",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    featured: true,
  },
  {
    slug: "tidmuv",
    name: "Tidmuv",
    kind: "Logistics · Marketplace",
    year: "Sweden",
    desc:
      "A peer-to-peer delivery platform: send a package, or earn money delivering packages and documents along routes you're already travelling. I built onboarding, create-package and receive-package flows and integrated the Google Maps API.",
    images: ["tidmuv1", "tidmuv2", "tidmuv3", "tidmuv4", "tidmuv5"].map(img),
    link: "https://tidmuv-web.netlify.app/",
    stack: ["Next.js", "React", "TypeScript", "Google Maps"],
  },
  {
    slug: "afrotrips",
    name: "AfroTrips",
    kind: "Travel · Community",
    year: "2023",
    desc:
      "A travel platform that handles everything from accommodation to transport. I extended the landing page and built the ticket-booking UI, plus Careers and Trips.",
    images: ["afrotrips", "afrotrips1", "afrotrips2", "afrotrips3"].map(img),
    link: "https://afrotrips-staging.vercel.app/",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    slug: "barbershop",
    name: "The BarberShop",
    kind: "Business management",
    year: "2023",
    desc:
      "A business management system that tracks progress through customer tickets and monitors income and expenses, with separate admin and secretary workspaces for creating and printing tickets.",
    images: ["barbershop-tickets", "barbershop-create"].map(img),
    link: "https://thebarbershopmanagement.netlify.app/",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    slug: "devask",
    name: "DevAsk",
    kind: "Developer Q&A",
    year: "HNG",
    desc:
      "A Q&A platform where developers get fast answers to technical questions — and get rewarded for giving correct ones. Built with backend, frontend and DevOps teammates during HNG9; I designed and implemented the skeleton for most of the app.",
    images: ["devask1", "devask", "devask2"].map(img),
    link: "https://devask.hng.tech/#/",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    slug: "zurichat",
    name: "ZuriChat",
    kind: "Open source · Workspace",
    year: "Zuri",
    desc:
      "An open-source workspace for remote teams and classrooms to network, collaborate and learn, extended by a library of plugins, a virtual lounge and games. I implemented multi-language support.",
    images: ["zurichat", "zurichat3", "zurichat2"].map(img),
    link: "https://zuri.chat/#/",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    slug: "metabnb",
    name: "Metabnb",
    kind: "Web3 · Landing",
    year: "HNG",
    desc: "A responsive NFT-style booking marketplace landing page built as part of the HNG internship.",
    images: ["metabnb", "metabnb2", "metabnb4", "metabnb3"].map(img),
    link: "https://metabnb-hng-task3.netlify.app/",
    github: "https://github.com/theFrontrade/ZuriTask",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    slug: "e-commerce",
    name: "SamCommerce",
    kind: "E-commerce · Storefront",
    year: "Personal",
    desc: "A storefront landing page for an e-commerce brand, with product browsing and a cart experience in progress.",
    images: ["e-commerce", "e-commerce2", "e-commerce3", "e-commerce4", "e-commerce5"].map(img),
    link: "https://samcommerce.netlify.app/",
    github: "https://github.com/theFrontrade/e-commerce",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "currency-converter",
    name: "Currency Converter",
    kind: "Utility · API",
    year: "Personal",
    desc: "Check and convert between world currencies using live exchange rates pulled from a public API.",
    images: ["currency-convert", "currency-convert2"].map(img),
    link: "https://mycurrent.netlify.app",
    github: "https://github.com/theFrontrade/currency-converter",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "analytics",
    name: "My Analytics",
    kind: "SaaS · Landing",
    year: "Personal",
    desc: "A clean landing page template for a website-management analytics product.",
    images: ["analytics", "analytics2", "analytics3", "analytics4"].map(img),
    link: "http://myanalytics.netlify.app/",
    github: "https://github.com/theFrontrade/Analytics",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "nft-landing",
    name: "NFT Landing Page",
    kind: "Web3 · Landing",
    year: "Personal",
    desc: "A bold, responsive landing page for an NFT collection, built in React.",
    images: ["nftlanding", "nft1", "nft2"].map(img),
    link: "http://snftland.netlify.app/",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    slug: "user-search",
    name: "User Search Filter",
    kind: "Utility · API",
    year: "Personal",
    desc: "Search and filter users fetched from an API, then drill into each user's details.",
    images: ["userfilter1", "userfilter2"].map(img),
    link: "https://suser.netlify.app/",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    slug: "guardify",
    name: "Guardify",
    kind: "Security · Marketplace",
    year: "2023",
    desc:
      "A platform for the sale, hire and management of security products and services. I built the fully responsive landing page with waitlist and contact, and the user dashboard.",
    cover: { variant: "landing", from: "#111827", to: "#2563EB", label: "Products · Hiring · Management" },
    stack: ["React", "TypeScript", "Tailwind"],
  },
];

export const experience = [
  {
    company: "Qshelter",
    role: "Frontend Developer (Contract)",
    place: "Ikoyi, Lagos",
    dates: "Dec 2023 — Present",
    points: [
      "Built user and developer dashboards — create project, add property and more — for platforms including Renewed Hope.",
      "Designed every email template and offer letter the platforms generate.",
    ],
  },
  {
    company: "Tapnob",
    role: "Frontend & Mobile Developer (Contract)",
    place: "Maitama, Abuja",
    dates: "Feb — Sep 2026",
    points: [
      "Redesigned the landing page, dashboard, profile and KYC flow.",
      "Built the bills feature: airtime, data and bill payments.",
      "Built the React Native app for iOS & Android from scratch — auth, KYC, crypto buy/sell, bills, push notifications, Face ID / fingerprint and dark mode.",
    ],
  },
  {
    company: "Chartered Institute of Project Managers of Nigeria",
    role: "Frontend Developer (Contract)",
    place: "Garki, Abuja",
    dates: "Nov 2025 — Jun 2026",
    points: [
      "Redesigned the admin and member dashboards.",
      "Added leave requests, recruitment and active-lead tracking for admins.",
      "Built the ATP and corporate-member platforms end to end.",
    ],
  },
  {
    company: "Tidmuv",
    role: "Frontend Developer (Contract)",
    place: "Sweden · Remote",
    dates: "Dec 2023",
    points: ["Built onboarding, create-package and receive-package flows.", "Integrated the Google Maps API."],
  },
  {
    company: "The BarberShop",
    role: "Frontend Developer (Contract)",
    place: "Kaduna",
    dates: "Sep 2023",
    points: ["Built the admin workspace and the secretary workspace, including ticket creation and printing."],
  },
  {
    company: "Guardify",
    role: "Frontend Developer",
    place: "Nigeria",
    dates: "Jun 2023",
    points: ["Built the responsive landing page with waitlist and contact.", "Worked on the user dashboard's product features."],
  },
  {
    company: "AfroTrips Africa",
    role: "Frontend Developer (Contract)",
    place: "Lagos",
    dates: "Apr — Jul 2023",
    points: ["Improved the existing landing page.", "Built the ticket-booking UI, Careers and Trips."],
  },
  {
    company: "HNG9 · Zuri Internship",
    role: "Frontend Developer Intern",
    place: "Remote",
    dates: "Oct — Dec 2022",
    points: ["Implemented multi-language support on ZuriChat.", "Co-built DevAsk with backend, frontend and DevOps engineers."],
  },
];

export const testimonials = [
  {
    name: "Daniel Adewale",
    img: "/img/people/daniel.webp",
    quote:
      "Looking at his designs and how far he has come is something I'm proud of. His work is top-notch and pixel perfect.",
  },
  {
    name: "Femi Fatokun",
    img: "/img/people/femi.webp",
    quote:
      "I love how much he has grown as a developer. I'd recommend him to anyone, because I know he's good at what he does.",
  },
  {
    name: "Samson Onifade",
    img: "/img/people/samson.webp",
    quote:
      "I've watched him grow from nothing to something in tech. He's good at what he does and he never gives up.",
  },
  {
    name: "Omenudo Martins",
    img: "/img/people/martins.webp",
    quote:
      "One of the best frontend developers I've met — dedicated, and always willing to learn more.",
  },
];

/** All page copy lives here, so it can be edited without touching components. */

export const email = "brianmonsales@gmail.com";
export const resume = "/Resume-2026.pdf";

export const intro =
  "I build web applications end to end, from pixel-perfect frontends to scalable APIs. In 13 years I've shipped dating apps, job boards and online stores across Asia and the US.";

export const nav = [
  { label: "About", href: "#about" },
  { label: "Side projects", href: "#side-projects" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/brickgale" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/brianmonsales/" },
  { label: "Dribbble", href: "https://dribbble.com/brickgale" },
];

// Icons are 24x24 outline paths.
export const handles = [
  {
    label: "GitHub",
    handle: "@brickgale",
    href: "https://github.com/brickgale",
    icon: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.6 16 2.5a13.4 13.4 0 0 0-7 0C6.3.6 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22",
  },
  {
    label: "LinkedIn",
    handle: "in/brianmonsales",
    href: "https://www.linkedin.com/in/brianmonsales/",
    icon: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  },
  {
    label: "Dribbble",
    handle: "@brickgale",
    href: "https://dribbble.com/brickgale",
    icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.6 2.8c4.3 5.8 6.4 11 7.5 18.6M19.1 5.1C15 10 9.5 11.6 2.2 10.9M21.8 12.8c-6.4-1.4-12 .7-15.4 6.6",
  },
];

export const countries = [
  { code: "JP", name: "Japan" },
  { code: "MY", name: "Malaysia" },
  { code: "SG", name: "Singapore" },
  { code: "TH", name: "Thailand" },
  { code: "US", name: "United States" },
];

export const stats = [
  { value: 13, suffix: "+", label: "Years of experience" },
  { value: 34, suffix: "", label: "Projects" },
  { value: 5, suffix: "", label: "Countries shipped to" },
];

export const about = [
  "I'm a Full Stack Web Developer based in the Philippines with 13+ years of experience building web applications across industries, from dating platforms and job boards to assessment tools and e-commerce stores.",
  "I enjoy working across the entire stack: designing clean interfaces, architecting REST APIs, and everything in between. I've shipped projects for companies in Japan, Malaysia, Singapore, Thailand, and the US, always with a focus on performance and user experience.",
];

export const facts = [
  { label: "Based in", value: "Tagbilaran City, Bohol (UTC+8)" },
  { label: "Languages", value: "English, Tagalog, Bisaya" },
  { label: "Studied", value: "BSIT, Holy Name University" },
];

export const tech: { name: string; icon: string }[] = (
  [
    ["HTML", "html"],
    ["CSS", "css"],
    ["Sass", "sass"],
    ["JavaScript", "javascript"],
    ["TypeScript", "typescript"],
    ["PHP", "php"],
    ["Scala", "scala"],
    ["Bash", "bash"],
    ["jQuery", "jquery_dark"],
    ["Vue", "vue"],
    ["Nuxt", "nuxt"],
    ["React", "react"],
    ["Next.js", "nextjs_icon_dark"],
    ["Svelte", "svelte"],
    ["Astro", "astro_dark"],
    ["Tailwind", "tailwindcss"],
    ["Bootstrap", "bootstrap"],
    ["Chart.js", "chartjs"],
    ["Storybook", "storybook"],
    ["Vite", "vite"],
    ["Vitest", "vitest"],
    ["Pinia", "pinia"],
    ["Node.js", "nodejs"],
    ["Laravel", "laravel"],
    ["NestJS", "nestjs"],
    ["GraphQL", "graphql"],
    ["Socket.IO", "socketio-dark"],
    ["Swagger", "swagger"],
    ["Prisma", "prisma_dark"],
    ["MySQL", "mysql"],
    ["PostgreSQL", "postgresql"],
    ["SQLite", "sqlite"],
    ["MongoDB", "mongodb"],
    ["Redis", "redis"],
    ["Docker", "docker"],
    ["Nginx", "nginx"],
    ["AWS", "aws_dark"],
    ["Dotenv", "dotenv"],
    ["Git", "git"],
    ["GitHub", "github-dark"],
    ["GitLab", "gitlab"],
    ["Postman", "postman"],
    ["VS Code", "vscode"],
    ["Notion", "notion"],
    ["Linear", "linear"],
    ["Figma", "figma"],
    ["Photoshop", "photoshop"],
    ["WordPress", "wordpress"],
    ["Homebrew", "homebrew"],
    ["Antigravity", "antigravity"],
  ] as const
).map(([name, icon]) => ({ name, icon }));

export const services = [
  {
    title: "UI/UX design",
    body: "Intuitive, consistent interfaces across devices, designed around the people using them so they're easy to pick up and worth coming back to.",
    tech: ["Figma", "Zeplin", "Photoshop"],
  },
  {
    title: "Frontend development",
    body: "Responsive, user-friendly websites and apps in React, Vue or Svelte, using each library's state management and built-ins well.",
    tech: ["Vanilla JS", "jQuery", "React", "Vue", "Svelte", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "API development",
    body: "Robust REST APIs with business logic, standard authentication, sensible security and payment gateway integrations.",
    tech: ["Laravel", "Express", "Prisma", "Drizzle", "MySQL", "PostgreSQL", "MongoDB", "SQLite"],
  },
];

export const resetlabs = {
  name: "re:setlabs",
  role: "Founder",
  body: "My software studio in Bohol, building practical software for local businesses: our own products, like TindaFind, and custom tools.",
  href: "https://resetlabs.pages.dev/",
};

export const tindafind = {
  name: "TindaFind",
  by: "A re:setlabs product",
  title: "Find hot bread and rolling tindahan near you.",
  intro:
    "A live map of pandesal on wheels, food trucks and other mobile vendors in the Philippines. Vendors check in with a pin that expires.",
  href: "https://tindafind.vercel.app",
  features: [
    "Live vendor map with type filters",
    "Distance, ratings and closing time",
    "Alerts when a saved stall goes live",
  ],
  tech: ["Next.js", "PostgreSQL", "Prisma", "Leaflet"],
};

export const yomiru = {
  name: "Yomiru",
  title: "A manga reader that runs on your own machine.",
  intro:
    "Point it at a folder and it becomes a library: search, read, bookmark and pick up where you left off, with a profile for everyone on the device.",
  href: "https://github.com/brickgale/yomiru",
  features: [
    "Reading history and progress",
    "Page bookmarks",
    "Profiles with PIN lock",
    "Dark and light themes",
  ],
  tech: ["Vue", "Express", "Prisma", "SQLite", "Docker"],
};

export const clientWork = [
  {
    name: "Joysound",
    image: "joysound",
    company: "Monstarlab Cebu",
    date: "2024 — 2025",
    href: "https://www.joysound.com/web/",
    body: "A content-heavy karaoke web app built with Next.js, with weekly and monthly rankings for songs and artists on the Kuroco headless CMS.",
    tech: ["Next.js", "React", "TypeScript", "Storybook"],
  },
  {
    name: "Dating X",
    image: "dating",
    company: "Optimail / Moebius Development",
    date: "2018 — 2024",
    href: "https://preview.datingdev.app/",
    body: "A multi-domain dating app with theming, localization, messaging, push notifications and multiple payment gateways.",
    tech: ["Vue.js", "Laravel", "MySQL"],
  },
  {
    name: "Skill Shift",
    image: "skillshift",
    company: "Freemight / Monstarlab Cebu",
    date: "2017 — 2018",
    href: "https://www.skill-shift.com/",
    body: "A Japanese job board for part-time workers with filtering by prefecture and job type.",
    tech: ["Vue.js", "Laravel", "MySQL"],
  },
  {
    name: "Mee2box",
    image: "mee2box",
    company: "Freemight / Monstarlab Cebu",
    date: "2017",
    href: "https://svenpham.webflow.io/project/mee2box",
    body: "A video conferencing web app with in-meeting file sharing for remote brainstorming.",
    tech: ["Vue.js", "Laravel", "WebRTC"],
  },
  {
    name: "iAssess",
    image: "iassess",
    company: "Nerubia Web Solutions",
    date: "2015 — 2016",
    href: "https://measure.iassessonline.com/",
    body: "A data-heavy assessment platform for Singapore companies with complex exam scoring and PDF reports.",
    tech: ["AngularJS", "Laravel", "MySQL"],
  },
  {
    name: "Groupjump",
    image: "groupjump",
    company: "NextIX Inc.",
    date: "2014 — 2015",
    href: null,
    body: 'A social web app with "jumpsites": group communities for like-minded people.',
    tech: ["jQuery", "Laravel", "PHP"],
  },
];

export const moreWork: { name: string; body: string; date: string; href?: string }[] = [
  {
    name: "Amsale",
    body: "Magento + WordPress wedding dress store with colour swatches and customizations",
    date: "2016",
  },
  {
    name: "Kidsshoes",
    body: "Shopify store with Liquid templating and seasonal promos",
    date: "2016",
  },
  {
    name: "Helpyoumarry",
    body: "Wedding planner site with a custom Bootstrap theme",
    date: "2013",
  },
  { name: "QuickQuotz", body: "Image quote sharing site on WordPress", date: "2013" },
  {
    name: "Mocha Chai Laboratories",
    body: "Boutique hotel site in Malaysia with a custom theme",
    date: "2013",
    href: "http://mochachailab.com/dev1/",
  },
  {
    name: "IamJazz",
    body: "Boutique hotel site fixes, new pages and IE compatibility",
    date: "2013",
  },
];

export const experience = [
  {
    company: "PURE Property Management",
    role: "Senior Software Engineer",
    period: "2026 — Present",
    body: "Full stack work on a property management system built with Vue.js and NestJS: new features across frontend and backend, performance and code quality.",
    tags: ["Monorepo", "Vue.js", "NestJS", "Microservices"],
  },
  {
    company: "Monstarlab Cebu",
    role: "Full Stack Developer",
    period: "2025 — 2026",
    body: "Front-end tech lead on a collaboration web app built with Next.js: contributing code, reviewing it and guiding junior developers.",
    tags: ["Next.js", "React", "TypeScript", "Team Lead"],
  },
  {
    company: "Optimail Co. Ltd. / Moebius Development",
    role: "Full Stack Developer",
    period: "2018 — 2024",
    body: "Main maintainer of Dating X for six years. Migrated it from Laravel + AngularJS to Laravel 5 + Vue.js and added a theming system with three themes.",
    tags: ["Vue.js", "Laravel", "MySQL", "Payment Gateways"],
  },
  {
    company: "Freemight / Monstarlab Cebu",
    role: "Full Stack Developer",
    period: "2017 — 2018",
    body: "Built two products from scratch: Skill Shift, a Japanese job board, and Mee2box, a video conferencing app using PeerJS / SkyWayJS for WebRTC.",
    tags: ["Vue.js", "Laravel", "WebRTC", "Japan"],
  },
  {
    company: "Sliding Monkey Web Development",
    role: "Full Stack Developer",
    period: "2016",
    body: "Maintained and extended two live stores: Amsale (Magento + WordPress) and Kidsshoes (Shopify with Liquid templating).",
    tags: ["Magento", "Shopify", "WordPress"],
  },
  {
    company: "Nerubia Web Solutions",
    role: "Full Stack Developer",
    period: "2015 — 2016",
    body: "Main maintainer of iAssess on Laravel 4 and AngularJS: exam algorithms, PDF reports, thousands of records and strict Agile sprints.",
    tags: ["AngularJS", "Laravel", "Singapore"],
  },
  {
    company: "NextIX Inc.",
    role: "Web Team Lead",
    period: "2014 — 2015",
    body: "Developer on Groupjump, a social media app on Laravel 4 and jQuery. Promoted to assistant team lead, then team lead for the final sprint.",
    tags: ["jQuery", "Laravel", "Team Lead"],
  },
  {
    company: "QLICK & PAIR",
    role: "Frontend Developer",
    period: "2013",
    body: "Built two WordPress sites from scratch, Helpyoumarry and QuickQuotz, with custom Bootstrap themes.",
    tags: ["WordPress", "Bootstrap", "jQuery"],
  },
  {
    company: "iCreative Solution",
    role: "Frontend Developer",
    period: "2013",
    body: "Fixes, UI improvements and new pages for two boutique hotel sites in Malaysia, plus IE compatibility and logo design.",
    tags: ["WordPress", "CSS", "Photoshop"],
  },
];

// Draft copy: edit to match how you actually like to work.
export const steps = [
  {
    title: "Understand",
    body: "We talk through the problem, who it's for and what done looks like.",
  },
  {
    title: "Design",
    body: "I sketch the screens and the data so we agree before code gets expensive.",
  },
  { title: "Build", body: "Small working releases you can try early, not one big reveal." },
  { title: "Support", body: "I launch it, fix what real use turns up and keep improving it." },
];

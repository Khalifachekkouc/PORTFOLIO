// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Khalifa Chekkouch",
  first: "Khalifa",
  last: "Chekkouch",
  role: "Full-Stack & Mobile Developer",
  location: "Meknès, Morocco",
  email: "chekkouch.khalifa@gmail.com",
  github: "https://github.com/Khalifachekkouc",
  githubHandle: "Khalifachekkouc",
  linkedin: "https://www.linkedin.com/in/khalifa-chekkouch-18b72b327?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  cvUrl: "/Khalifa_Chekkouch_CV.pdf",
  manifesto: ["Software that", "keeps moving", "when the network doesn't."],
  intro:
    "I build native mobile apps with React Native & Expo and the TypeScript systems behind them — NestJS APIs, PostGIS, real-time sockets and Next.js back-offices. I like hard constraints: weak signal, live GPS, thousands of moving points, users who can't wait.",
  status: "Open to opportunities — 2027",
};

// Hero route: each stop is a real step of the journey.
export const journey = [
  { year: "2025", title: "Baccalaureate", sub: "Physical Sciences" },
  { year: "2025", title: "EPIM", sub: "Software development" },
  { year: "2026", title: "Genytri", sub: "Shipped ScanDaba" },
  { year: "2027", title: "MyBus", sub: "Final-year project" },
  { year: "Next", title: "Your team?", sub: "Open to opportunities", next: true },
];

export type Project = {
  id: string;
  line: string; // transit-style line number
  color: string;
  title: string;
  kicker: string;
  period: string;
  summary: string;
  facts: { k: string; v: string }[];
  modules: { name: string; stack: string; text: string }[];
  screens: { src: string; step: string; title: string; points: string[] }[];
  tags: string[];
};

export const projects: Project[] = [
  {
    id: "mybus",
    line: "L1",
    color: "#FF5A1F",
    title: "MyBus",
    kicker: "Smart transit platform for Meknès — solo final-year project",
    period: "2026 – 2027 · 6 months",
    summary:
      "A complete ecosystem for real-time bus tracking, rider assistance and fleet operations for the Meknès urban network.",
    facts: [
      { k: "native apps", v: "2" },
      { k: "GPS tracking", v: "Live" },
      { k: "first", v: "Offline" },
    ],
    modules: [
      { name: "Passenger app", stack: "React Native · Expo · MapLibre", text: "3D map, multimodal routing, FR/AR phonetic search, offline mode" },
      { name: "Driver app", stack: "React Native · Expo", text: "Background GPS, voice guidance, GPS anti-fraud, breakdown reports" },
      { name: "Backend", stack: "NestJS · PostGIS · Socket.IO", text: "Delta real-time updates, adaptive ETA (weather, school calendar, Ramadan), detours" },
      { name: "Operations center", stack: "Next.js · BFF · OSRM", text: "Live fleet dashboard, route editor, history replay, 2FA, RBAC, audit logs" },
    ],
    screens: [
      {
        src: "/screens/mybus-4.webp",
        step: "Find",
        title: "What's around me",
        points: ["3D MapLibre map with stops & POIs", "Nearest stop, walking distance, next bus"],
      },
      {
        src: "/screens/mybus-1.webp",
        step: "Plan",
        title: "Trip planner",
        points: ["Recommended vs. fastest, with transfers", "Adaptive ETA and step-by-step walking"],
      },
      {
        src: "/screens/mybus-3.webp",
        step: "Ride",
        title: "Live bus tracking",
        points: ["Bus position streamed over Socket.IO", "Next-stop countdown in real time"],
      },
      {
        src: "/screens/mybus-2.webp",
        step: "Explore",
        title: "The Meknès network",
        points: ["Every line, stop count and frequency", "Live count of buses on each line"],
      },
    ],
    tags: ["React Native", "Expo", "NestJS", "PostGIS", "Socket.IO", "Next.js", "MapLibre", "OSRM"],
  },
  {
    id: "scandaba",
    line: "L2",
    color: "#2B59C3",
    title: "ScanDaba",
    kicker: "Reach a car's owner — without exposing a phone number",
    period: "Summer 2026 · 4 months · Genytri",
    summary:
      "A secure QR-code & license-plate contact platform between drivers — Morocco-first, in 10 languages.",
    facts: [
      { k: "screens", v: "~40" },
      { k: "languages", v: "10 + RTL" },
      { k: "test layers", v: "3" },
    ],
    modules: [
      { name: "Mobile app", stack: "React Native · Expo", text: "~40 screens, native QR scanner, biometrics, 10 languages with RTL" },
      { name: "Messaging", stack: "Socket.io", text: "Voice, video, view-once photos, ephemeral messages, screenshot detection" },
      { name: "Backend", stack: "NestJS · Prisma · PostgreSQL · Redis · MinIO", text: "Encrypted media, GDPR-style data lifecycle, rate limiting" },
      { name: "Back-office & QA", stack: "Next.js · Jest · Vitest · CI/CD", text: "RBAC admin, E2E on real Postgres + MinIO, mutation testing" },
    ],
    screens: [
      {
        src: "/screens/scandaba-2.webp",
        step: "Stick",
        title: "Your car's QR code",
        points: ["One QR per plate, ready to print or share", "Switch between your plates in one tap"],
      },
      {
        src: "/screens/scandaba-3.webp",
        step: "Talk",
        title: "Private real-time chat",
        points: ["No phone number ever shown", "Quick replies, edits, read receipts"],
      },
      {
        src: "/screens/scandaba-1.webp",
        step: "Manage",
        title: "Profile & vehicles",
        points: ["Several vehicles per account", "Ratings and per-vehicle privacy"],
      },
      {
        src: "/screens/scandaba-4.webp",
        step: "Protect",
        title: "Privacy & security",
        points: ["Face ID login and app lock", "Languages, theme and text size"],
      },
    ],
    tags: ["React Native", "NestJS", "Prisma", "PostgreSQL", "Redis", "MinIO", "Socket.io", "Next.js"],
  },
];

export const experience = [
  {
    company: "Genytri",
    role: "Full-Stack Developer Intern — Backend & Mobile",
    place: "Casablanca",
    period: "Jun – Sep 2026",
    text: "Shipped ScanDaba end to end: NestJS/Prisma/PostgreSQL backend, React Native app and Next.js admin. Security & privacy features, automated tests and production release validation.",
  },
];

export const education = [
  {
    school: "EPIM — École Professionnelle d'Informatique et de Management",
    degree: "Specialized Technician in Software Development",
    period: "2025 – 2027",
  },
  {
    school: "William Thomson",
    degree: "Baccalaureate — Physical Sciences",
    period: "2024 – 2025",
  },
];

export const stack: { group: string; color: string; items: string[] }[] = [
  { group: "Front & mobile", color: "#FF5A1F", items: ["TypeScript", "React", "Next.js", "React Native", "Expo", "EAS", "Tailwind"] },
  { group: "Back-end", color: "#2B59C3", items: ["Node.js", "NestJS", "Express", "Django", "Laravel", "ASP.NET Core"] },
  { group: "Data & geo", color: "#2F6B4F", items: ["PostgreSQL", "PostGIS", "Prisma", "MySQL", "MongoDB", "Supabase", "Firebase"] },
  { group: "Real-time & maps", color: "#B4479A", items: ["Socket.io", "MapLibre", "OSRM", "Redis", "MinIO"] },
  { group: "Security", color: "#151413", items: ["JWT / refresh", "TOTP 2FA", "RBAC", "Biometrics", "Encryption", "CSP / Helmet"] },
  { group: "Ship & test", color: "#C99A06", items: ["Docker", "GitHub Actions", "Jest", "Vitest", "Playwright", "Gitleaks", "Linux"] },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Fluent / professional" },
  { name: "French", level: "Intermediate" },
];

export const qa = [
  { q: "What do you enjoy building most?", a: "Things that have to work in the street — live GPS, flaky networks, real devices in real hands." },
  { q: "Back-end or mobile?", a: "Both. My favourite part is the seam between them: sockets, sync, offline-first state." },
  { q: "How do you know it works?", a: "Unit, E2E against real databases, mutation testing — then a real phone in my hand before release." },
];

// ── Project deep-dives (opened from the "Open the line" button) ─────────────
export type AppDetail = {
  name: string;
  who: string;
  platform: string;
  stack: string[];
  features: string[];
};

export type ProjectDetail = {
  problem: string;
  idea: string;
  context: string;
  numbers: { v: string; k: string }[];
  flowTitle: string;
  flow: { t: string; d: string }[];
  apps: AppDetail[];
  security: string[];
  quality: string[];
};

export const details: Record<string, ProjectDetail> = {
  mybus: {
    problem:
      "In Meknès, riders wait blind, never knowing when the next bus will come — and operations have no live view of where buses are or what state they're in.",
    idea:
      "The driver's phone is the bus's GPS sensor: no on-board hardware. The server computes each bus's state and arrival times, then streams them live to riders and operators.",
    context: "Solo final-year project (PFE) at EPIM, 2026–2027 — designed and built end to end by me. Defense: July 2027.",
    numbers: [
      { v: "3", k: "apps, one API" },
      { v: "~140", k: "buses targeted" },
      { v: "20–25", k: "lines at full scale" },
      { v: "~3,100", k: "automated tests" },
    ],
    flowTitle: "How a position travels",
    flow: [
      { t: "Driver app", d: "Sends GPS at least every 15 s during a service. Offline, positions are queued then flushed." },
      { t: "API", d: "Stores the position, computes the bus state (moving, stopped, signal lost) and ETAs to the next stops." },
      { t: "Socket.IO", d: "Broadcasts updates: a public channel for riders, an admin channel guarded by a single-use ticket." },
      { t: "Apps", d: "Animate buses on the map and refresh arrival times in real time." },
    ],
    apps: [
      {
        name: "Passenger app",
        who: "The public",
        platform: "iOS & Android · Expo",
        stack: ["React Native", "Expo", "MapLibre", "Socket.IO"],
        features: [
          "One single map — bus, stop, line and trip open as bottom sheets, no screen changes",
          "Live animated buses, 2D or 3D view, rotation and compass",
          "Bus card: next stop, stop list with times, “Follow this bus”",
          "Stop & line cards: lines serving it, next arrivals, full route",
          "Trip planner: walk + bus, transfers, fare, “walk” when it's faster",
          "Color-coded places (pharmacies, cafés, mosques, stations…) with “Get there by bus”",
          "Network news, weather, reduced-motion modes",
          "French & Arabic (RTL), light & dark themes",
        ],
      },
      {
        name: "Driver app",
        who: "Bus drivers",
        platform: "iOS & Android · Expo",
        stack: ["React Native", "Expo", "MapLibre", "Background location"],
        features: [
          "Designed for use in a moving bus: large buttons, few animations",
          "Sign in, then scan the bus's QR code (or type its code)",
          "Pick line & direction, pre-departure checklist (GPS, network, background location)",
          "Start / end a service, next stop, breakdown reporting, end-of-service summary",
          "Full-screen GPS-style map with an “Off route” warning",
          "Messages from dispatch, profile, language and text size",
        ],
      },
      {
        name: "Operations dashboard",
        who: "Operations, dispatch, supervisors",
        platform: "Web · desktop, tablet, phone",
        stack: ["Next.js", "BFF", "MapLibre", "Playwright"],
        features: [
          "Live supervision map with layers and places, full-screen on mobile",
          "Trip replay",
          "Network: versioned lines and stops; fleet: buses and their states",
          "Drivers and accounts, announcements",
          "KPIs, reports, PDF & Excel exports",
          "Audit log, roles & permissions, two-factor authentication",
        ],
      },
      {
        name: "Backend API",
        who: "All three apps",
        platform: "Docker · VPS behind HTTPS",
        stack: ["NestJS", "Prisma", "PostgreSQL + PostGIS", "Socket.IO"],
        features: [
          "Bus states: stopped when under 25 m for 60 s, signal lost after 3 min",
          "ETA computation for upcoming stops",
          "Real-time channels for riders and admins",
          "Simulator that runs virtual buses for demos and tests — never mixed with real positions",
          "Open data: OpenStreetMap, Overture 3D buildings, Open-Meteo weather",
        ],
      },
    ],
    security: [
      "Deny-by-default API: every route closed unless explicitly opened",
      "Admin: password + TOTP 2FA, httpOnly cookie sessions via the BFF, CSRF & origin checks, CSP",
      "Server-side RBAC checked on every request — not just hidden in the UI",
      "Encrypted driver phone numbers, masked logs, 60-day data purge (CNDP rules)",
      "Device binding and fake-GPS detection for drivers",
      "Documented threat model + automated attack tests (OWASP ZAP, Semgrep, Schemathesis, sqlmap)",
    ],
    quality: [
      "Passenger ~1,300 · Driver ~1,050 · Backend ~430 · Admin ~360 tests",
      "Playwright E2E on desktop and iPhone, axe accessibility scans, visual regression",
      "Shared code (tokens, components, planner, FR/AR texts) synced across repos — CI checks they're identical",
      "Load-test tool simulating up to 2,000 connected riders",
      "Every batch validated on a real iPhone before merge",
    ],
  },
  scandaba: {
    problem:
      "To reach a car's owner — a blocked driveway, lights left on, an accident — people leave a phone number on the windshield for anyone walking past to read.",
    idea:
      "A QR code goes on the windshield. Scanning it opens a contact card and an in-app chat with the owner; calling is possible only if the owner chooses to publish their number.",
    context: "Built during my summer 2026 internship at Genytri. Morocco-first, localised into 10 languages.",
    numbers: [
      { v: "~40", k: "screens" },
      { v: "10", k: "languages, incl. RTL Arabic" },
      { v: "2,100+", k: "app tests" },
      { v: "100+", k: "API unit & E2E specs" },
    ],
    flowTitle: "Core flows",
    flow: [
      { t: "Onboard", d: "Phone → OTP → password → vehicle & plate → privacy choices." },
      { t: "Scan", d: "Camera QR (or typed plate) → contact card → chat or call." },
      { t: "Chat", d: "Real-time Socket.io: text, photo, video, voice, reactions, replies, search, export." },
      { t: "Stay safe", d: "Block, mute, report, hidden words, ratings, emergency alert, resolve a conversation." },
    ],
    apps: [
      {
        name: "Mobile app",
        who: "Drivers & car owners",
        platform: "iOS & Android · Expo",
        stack: ["React Native", "Expo", "Zustand", "i18next"],
        features: [
          "Native QR scanner and manual plate search",
          "Contact card with in-app chat, call only if the owner allows it",
          "Owner side: who scanned my car, when, roughly where — per-vehicle stats",
          "Several vehicles per account, ownership claims between old and new owners",
          "Face ID / fingerprint login, app lock, trusted devices, session list",
          "10 languages with native RTL Arabic, light & dark themes",
          "Austere monochrome design system with documented accessible exceptions",
        ],
      },
      {
        name: "Real-time chat",
        who: "Inside the mobile app",
        platform: "Socket.io + Redis adapter",
        stack: ["Socket.io", "Redis", "MinIO"],
        features: [
          "Text, photos, videos and voice notes",
          "Reactions, replies, forward, edit & delete",
          "Typing, delivered and seen indicators, presence",
          "Search and chat export, custom chat themes",
          "Private media served only through the API",
        ],
      },
      {
        name: "Admin dashboard",
        who: "Admins & super-admins",
        platform: "Web · Next.js",
        stack: ["Next.js", "Tailwind", "TanStack Query", "Vitest", "Playwright"],
        features: [
          "Users, vehicles, scans, conversations and messages",
          "Reports & report reasons, ownership claims, emergency alerts, support",
          "Live translation editing for all 10 languages",
          "Feature flags, rate-limit events, audit log",
          "Admin / super-admin roles, JWT in httpOnly cookie",
        ],
      },
      {
        name: "Backend API",
        who: "App & dashboard",
        platform: "Docker · PostgreSQL · Redis · MinIO",
        stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "MinIO"],
        features: [
          "24 modules: auth, scans, QR, chat, vehicles, ratings, reports, emergency…",
          "SMS OTP, step-up verification for sensitive actions, biometric enrolment",
          "Push notifications via Expo",
          "Idempotent seed for reference data, demo data locked out of production",
        ],
      },
    ],
    security: [
      "Routes protected by default with a global JWT guard",
      "Helmet, strict validation (whitelist + forbid unknown fields), 1 MB body limit",
      "Rate limiting with events surfaced in the admin dashboard",
      "Exact proxy hop count so clients can't forge IPs to dodge rate limits",
      "Access logs never store bodies or headers — OTPs and tokens stay out",
      "HTTPS enforced for the API in production builds",
    ],
    quality: [
      "2,156 app tests across 207 suites (Jest + React Native Testing Library)",
      "65 unit + 43 E2E API specs against a real PostgreSQL database",
      "Mutation testing before every merge to prove the tests catch regressions",
      "Locale parity enforced by tests across all 10 languages",
      "CI on every merge request: type-check + full suite",
    ],
  },
};

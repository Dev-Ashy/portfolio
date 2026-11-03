export type ProjectStatus = "Shipped" | "In development" | "Planned";

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  year: string;
  summary: string;
  stack: string[];
  href?: string;
};

export const featuredProject: Project = {
  slug: "portfolio",
  title: "Devashi Portfolio",
  category: "Web design",
  status: "Shipped",
  year: "2026",
  summary:
    "The site you are reading. A scroll-driven, hand-built front end with a small type system, motion that respects reduced-motion settings, and no page-builder weight.",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  href: "/",
};

export const projects: Project[] = [
  {
    slug: "todo",
    title: "To-Do List App",
    category: "Product",
    status: "In development",
    year: "2026",
    summary:
      "Full-stack task manager with drag-and-drop ordering, dark mode, and local-first persistence.",
    stack: ["React", "TypeScript", "IndexedDB"],
  },
  {
    slug: "calculator",
    title: "Calculator",
    category: "Utility",
    status: "In development",
    year: "2026",
    summary:
      "Keyboard-driven calculator with scientific functions, a history tape, and theme switching.",
    stack: ["React", "TypeScript"],
  },
  {
    slug: "code-review",
    title: "AI Code Review Assistant",
    category: "AI",
    status: "Planned",
    year: "2026",
    summary:
      "Reads a diff, flags bugs and risky patterns, then grades the change and explains what to fix first.",
    stack: ["Python", "LLM APIs", "Git"],
  },
  {
    slug: "system-monitor",
    title: "System Monitor + AI Prediction",
    category: "AI",
    status: "Planned",
    year: "2026",
    summary:
      "Live CPU, memory, and disk telemetry with a model that warns about failures before they happen.",
    stack: ["Python", "ML", "Desktop"],
  },
  {
    slug: "doc-generator",
    title: "AI Document Generator",
    category: "AI",
    status: "Planned",
    year: "2026",
    summary:
      "Turns plain-language prompts into READMEs, install guides, and starter scripts that actually run.",
    stack: ["Next.js", "LLM APIs"],
  },
  {
    slug: "finance",
    title: "Personal Finance Tracker",
    category: "Finance",
    status: "Planned",
    year: "2026",
    summary:
      "Income and expense tracking with category charts, monthly reports, and CSV export.",
    stack: ["Next.js", "PostgreSQL"],
  },
  {
    slug: "chat",
    title: "Real-time Chat",
    category: "Communication",
    status: "Planned",
    year: "2026",
    summary:
      "WebSocket chat with rooms, typing indicators, read receipts, and file sharing.",
    stack: ["Node.js", "WebSockets"],
  },
];

export type Service = {
  title: string;
  description: string;
  deliverable: string;
};

export const services: Service[] = [
  {
    title: "Web development",
    description:
      "Fast, accessible, SEO-ready sites built with Next.js and Tailwind. No page-builder bloat.",
    deliverable: "Landing pages · Marketing sites · Web apps",
  },
  {
    title: "Mobile apps",
    description:
      "iOS and Android from one codebase, with native-feeling navigation and real offline handling.",
    deliverable: "React Native · Expo · Flutter",
  },
  {
    title: "Desktop apps",
    description:
      "Cross-platform tools that install locally and work without a connection.",
    deliverable: "Tauri · Electron",
  },
  {
    title: "AI fine-tuning",
    description:
      "Models tuned on your own data so output matches your domain, tone, and edge cases.",
    deliverable: "Python · PyTorch · Evaluation",
  },
  {
    title: "AI automation",
    description:
      "Repetitive work turned into a pipeline. Build once, run forever, stop paying for copy-paste.",
    deliverable: "Workflows · Integrations · Agents",
  },
  {
    title: "System design",
    description:
      "Data models, APIs, caching, and infrastructure that still hold up at 10x traffic.",
    deliverable: "Schema · API design · Review",
  },
];

export const processSteps = [
  {
    title: "Scope",
    description:
      "One call to pin down the goal, the users, and the smallest version worth shipping. You get a written scope and a fixed price before any code.",
  },
  {
    title: "Build",
    description:
      "Short iterations with a live preview link. You see progress every few days instead of waiting weeks for a reveal.",
  },
  {
    title: "Ship",
    description:
      "Deploy, hand over, and walk through the code. Optional monthly support keeps it maintained after launch.",
  },
];

export const plans = [
  {
    name: "Starter",
    subtitle: "Website + basic app",
    price: "$400–500",
    cadence: "one-off",
    features: [
      "Landing page",
      "Contact form",
      "Basic mobile app",
      "1 week delivery",
    ],
    highlight: false,
  },
  {
    name: "Custom",
    subtitle: "Custom features + integrations",
    price: "From $1,000",
    cadence: "one-off",
    features: [
      "Custom backend",
      "User accounts",
      "Payments",
      "API integrations",
      "2–4 weeks delivery",
    ],
    highlight: true,
  },
  {
    name: "Support",
    subtitle: "Ongoing maintenance",
    price: "$400",
    cadence: "per month",
    features: [
      "Bug fixes",
      "Dependency updates",
      "Uptime monitoring",
      "Priority support",
      "Cancel anytime",
    ],
    highlight: false,
  },
];

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Expo",
  "Flutter",
  "Tauri",
  "Electron",
  "Python",
  "PyTorch",
  "PostgreSQL",
  "Tailwind CSS",
];

export const TOTAL_PROJECTS = 24;

export const projectCounts = {
  shipped: projects.filter((p) => p.status === "Shipped").length + 1,
  building: projects.filter((p) => p.status === "In development").length,
  planned: projects.filter((p) => p.status === "Planned").length,
};

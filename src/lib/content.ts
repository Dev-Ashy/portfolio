export type ProjectStatus = "Shipped" | "In development" | "Planned" | "Exploring";

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  year: string;
  summary: string;
  tags: string[];
  href?: string;
};

export const featuredProject: Project = {
  slug: "portfolio",
  title: "Devashi Portfolio",
  category: "Web design",
  status: "Shipped",
  year: "2026",
  summary:
    "The site you are reading. Hand-built front end, a small type system, motion that respects reduced-motion, and no page-builder weight.",
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  href: "/",
};

/**
 * Client and personal builds that sit outside the 24-project roadmap.
 * Only what the vault records is claimed here.
 */
export const clientWork: Project[] = [
  {
    slug: "trinity-clinic",
    title: "Trinity Clinic Website",
    category: "Client work",
    status: "In development",
    year: "2026",
    summary:
      "A clinic website for a client, in build now. Payment lands on delivery.",
    tags: ["Client project", "Website", "In build"],
  },
  {
    slug: "trading-bot",
    title: "Gold Scalping Bot",
    category: "Personal build",
    status: "In development",
    year: "2026",
    summary:
      "An automated bot for gold scalping during the London and New York sessions. Python, deployed on a VPS, with entry, exit, stop-loss and position-sizing rules defined in the scope.",
    tags: ["Python", "VPS", "London / NY sessions"],
  },
];

const make = (
  slug: string,
  title: string,
  category: string,
  status: ProjectStatus,
  summary: string,
  tags: string[],
): Project => ({ slug, title, category, status, year: "2026", summary, tags });

export type Phase = {
  id: string;
  title: string;
  window: string;
  blurb: string;
  projects: Project[];
};

/**
 * The 24-project roadmap, minus the three reserved slots.
 * Copy is taken from the roadmap's own scope notes, not invented features.
 */
export const buildPhases: Phase[] = [
  {
    id: "phase-1",
    title: "Foundation and quick wins",
    window: "Days 1–30",
    blurb: "Small, finishable builds that put working software on the board.",
    projects: [
      make(
        "todo",
        "To-Do List App",
        "Product",
        "Planned",
        "Full-stack practice: create, read, update and delete tasks with real state management, plus auth if the scope allows.",
        ["CRUD", "State", "Auth"],
      ),
      make(
        "calculator",
        "Calculator",
        "Utility",
        "Planned",
        "A polished calculator with a clean interface and full keyboard support.",
        ["UI", "Keyboard"],
      ),
      make(
        "qr-generator",
        "QR Code Generator",
        "Utility",
        "Planned",
        "Paste a URL, get a QR code. A small tool that is genuinely useful and quick to ship.",
        ["Web tool", "Utility"],
      ),
    ],
  },
  {
    id: "phase-2",
    title: "Intermediate products",
    window: "Days 31–60",
    blurb: "Bigger builds with real state, real users, or real-time data.",
    projects: [
      make(
        "finance",
        "Personal Finance Tracker",
        "Finance",
        "Planned",
        "Income and expense tracking with category charts and basic reports. Built for daily use, not a demo.",
        ["Charts", "Data modeling"],
      ),
      make(
        "chat",
        "Real-time Chat App",
        "Communication",
        "Planned",
        "Rooms or one-to-one messaging over WebSockets. Learning real-time by building the thing that makes it hard.",
        ["WebSockets", "Real-time"],
      ),
      make(
        "algorithm-visualizer",
        "Algorithm Visualizer",
        "Education",
        "Planned",
        "Sorting, searching and pathfinding drawn step by step, so the algorithm is visible rather than just described.",
        ["Sorting", "Pathfinding"],
      ),
      make(
        "editor",
        "Real-time Markdown Editor",
        "Product",
        "Planned",
        "A web markdown editor with live preview, in the spirit of Obsidian, with collaboration if the scope holds.",
        ["Markdown", "Live preview"],
      ),
      make(
        "ai-companion",
        "AI Chatbot with Memory",
        "AI",
        "Planned",
        "A chatbot with memory and a defined personality. Built as a fun project, with a professional variant kept alongside it.",
        ["Memory", "Personality"],
      ),
      make(
        "multi-platform-bot",
        "Multi-platform Chatbot",
        "AI",
        "Planned",
        "One bot across Discord and Telegram first, with WhatsApp on the list. Several platform APIs behind a single service.",
        ["Discord", "Telegram", "WhatsApp"],
      ),
    ],
  },
  {
    id: "phase-3",
    title: "Systems and deep technical",
    window: "Days 61–90",
    blurb: "The builds that go under the abstractions and show how the machine works.",
    projects: [
      make(
        "my-git",
        "My Own Git",
        "Systems",
        "Planned",
        "A version-control system from first principles: init, add, commit, log and checkout. Understanding Git by rebuilding it.",
        ["CLI", "Version control"],
      ),
      make(
        "my-redis",
        "My Own Redis",
        "Systems",
        "Planned",
        "An in-memory key-value store with GET and SET, key expiry, and simple persistence.",
        ["GET / SET", "Expiry", "Persistence"],
      ),
      make(
        "http-server",
        "My Own HTTP Server",
        "Systems",
        "Planned",
        "A web server written at the protocol level: parse requests, serve static files, route paths.",
        ["HTTP", "Static files", "Routing"],
      ),
      make(
        "bittorrent",
        "BitTorrent Client",
        "Networking",
        "Planned",
        "A simplified BitTorrent client. Peer-to-peer transfer and a working download, even if limited.",
        ["P2P", "Networking"],
      ),
      make(
        "neural-network",
        "Neural Network from Scratch",
        "AI",
        "Planned",
        "A neural network written without a framework, then trained on a small dataset to see what the abstractions hide.",
        ["Python", "Training"],
      ),
      make(
        "code-review",
        "AI Code Review Assistant",
        "AI",
        "Planned",
        "Give it a diff. It finds bugs and vulnerabilities, grades the change 1–10, flags likely AI-written patterns, and says what to fix first.",
        ["LLM", "Git diff", "Scoring"],
      ),
      make(
        "system-monitor",
        "System Monitor + AI Prediction",
        "AI",
        "Planned",
        "Live CPU, RAM, disk and process telemetry, plus a model that predicts trouble and suggests what to do about it.",
        ["Telemetry", "Prediction"],
      ),
      make(
        "doc-generator",
        "AI Doc and Script Generator",
        "AI",
        "Planned",
        "Generates READMEs and install docs for GitHub repos, plus a helper that writes Python scripts.",
        ["README", "Docs", "Python"],
      ),
    ],
  },
  {
    id: "exploring",
    title: "Backlog",
    window: "Scope open",
    blurb: "Directions worth keeping, with no promise attached until the scope is written.",
    projects: [
      make(
        "travel",
        "Travel System",
        "Product",
        "Exploring",
        "A travel planning system. The scope is still being defined, so nothing beyond the direction is promised.",
        ["Exploring"],
      ),
      make(
        "game",
        "A Finished Game",
        "Game",
        "Exploring",
        "One concrete game, still to be chosen. The goal is a playable build, not an open-ended engine.",
        ["Exploring"],
      ),
      make(
        "cybersecurity",
        "Cybersecurity Work",
        "Security",
        "Exploring",
        "Security projects to be defined against what Bashy Limited actually needs, not a generic checklist.",
        ["Exploring"],
      ),
    ],
  },
];

export const projects: Project[] = buildPhases.flatMap((phase) => phase.projects);

export const TOTAL_PROJECTS = 24;

export const projectCounts = {
  shipped: 1,
  building: clientWork.length,
  planned: projects.filter((project) => project.status === "Planned").length,
  exploring: projects.filter((project) => project.status === "Exploring").length,
  defined: 1 + projects.length,
  reserved: TOTAL_PROJECTS - (1 + projects.length),
};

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

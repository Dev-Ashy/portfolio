import data from '@/data/projects.json'

export type ProjectStatus = 'Shipped' | 'In development' | 'Planned' | 'Exploring'

export type Project = {
  slug: string
  title: string
  category: string
  status: ProjectStatus
  year: string
  summary: string
  tags: string[]
  /** Live URL. Only set when a stranger can actually open it. */
  href?: string
  /** Public repository, if any. */
  repo?: string
}

export type Phase = {
  id: string
  title: string
  window: string
  blurb: string
  projects: Project[]
}

/**
 * Project copy lives in `src/data/projects.json` so an agent can add a project
 * with `node scripts/add-project.mjs` instead of hand-editing TypeScript.
 * This file only types it and derives the counts.
 */

export const featuredProject = data.featured as unknown as Project

export const clientWork = data.clientWork as unknown as Project[]

export const buildPhases = data.phases as unknown as Phase[]

export const projects: Project[] = buildPhases.flatMap((phase) => phase.projects)

export const TOTAL_PROJECTS = data.totalProjects

const roadmap = [featuredProject, ...projects]

export const projectCounts = {
  shipped: [...roadmap, ...clientWork].filter(
    (project) => project.status === 'Shipped',
  ).length,
  building: clientWork.filter(
    (project) => project.status === 'In development',
  ).length,
  planned: projects.filter((project) => project.status === 'Planned').length,
  exploring: projects.filter((project) => project.status === 'Exploring').length,
  defined: roadmap.length,
  reserved: TOTAL_PROJECTS - roadmap.length,
}

export type Service = {
  title: string
  description: string
  deliverable: string
}

export const services: Service[] = [
  {
    title: 'Web development',
    description:
      'Fast, accessible, SEO-ready sites built with Next.js and Tailwind. No page-builder bloat.',
    deliverable: 'Landing pages · Marketing sites · Web apps',
  },
  {
    title: 'Mobile apps',
    description:
      'iOS and Android from one codebase, with native-feeling navigation and real offline handling.',
    deliverable: 'React Native · Expo · Flutter',
  },
  {
    title: 'Desktop apps',
    description:
      'Cross-platform tools that install locally and work without a connection.',
    deliverable: 'Tauri · Electron',
  },
  {
    title: 'AI fine-tuning',
    description:
      'Models tuned on your own data so output matches your domain, tone, and edge cases.',
    deliverable: 'Python · PyTorch · Evaluation',
  },
  {
    title: 'AI automation',
    description:
      'Repetitive work turned into a pipeline. Build once, run forever, stop paying for copy-paste.',
    deliverable: 'Workflows · Integrations · Agents',
  },
  {
    title: 'System design',
    description:
      'Data models, APIs, caching, and infrastructure that still hold up at 10x traffic.',
    deliverable: 'Schema · API design · Review',
  },
]

export const processSteps = [
  {
    title: 'Scope',
    description:
      'One call to pin down the goal, the users, and the smallest version worth shipping. You get a written scope and a fixed price before any code.',
  },
  {
    title: 'Build',
    description:
      'Short iterations with a live preview link. You see progress every few days instead of waiting weeks for a reveal.',
  },
  {
    title: 'Ship',
    description:
      'Deploy, hand over, and walk through the code. Optional monthly support keeps it maintained after launch.',
  },
]

export const plans = [
  {
    name: 'Starter',
    subtitle: 'Website + basic app',
    price: '$400–500',
    cadence: 'one-off',
    features: [
      'Landing page',
      'Contact form',
      'Basic mobile app',
      '1 week delivery',
    ],
    highlight: false,
  },
  {
    name: 'Custom',
    subtitle: 'Custom features + integrations',
    price: 'From $1,000',
    cadence: 'one-off',
    features: [
      'Custom backend',
      'User accounts',
      'Payments',
      'API integrations',
      '2–4 weeks delivery',
    ],
    highlight: true,
  },
  {
    name: 'Support',
    subtitle: 'Ongoing maintenance',
    price: '$400',
    cadence: 'per month',
    features: [
      'Bug fixes',
      'Dependency updates',
      'Uptime monitoring',
      'Priority support',
      'Cancel anytime',
    ],
    highlight: false,
  },
]

export const stack = [
  'TypeScript',
  'React',
  'Next.js',
  'React Native',
  'Expo',
  'Flutter',
  'Tauri',
  'Electron',
  'Python',
  'PyTorch',
  'PostgreSQL',
  'Tailwind CSS',
]

'use client'

import {
  ArrowUpRight,
  Check,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Reddit,
  Snapchat,
  Sparkles,
  Youtube,
  Cpu,
  Code2,
  FileCode2,
  Layers,
  Terminal,
  SlidersHorizontal,
  Zap,
  Play,
  Square,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { SiteNav } from '@/components/site-nav'
import { Reveal } from '@/components/reveal'
import { ContactForm } from '@/components/contact-form'
import { ProjectArt } from '@/components/project-art'
import { useViewMode } from '@/lib/view-mode'
import {
  buildPhases,
  clientWork,
  featuredProject,
  plans,
  processSteps,
  projectCounts,
  services,
  stack,
  TOTAL_PROJECTS,
  type Project,
} from '@/lib/content'

const EMAIL = 'meforbello@gmail.com'
const GITHUB = 'https://github.com/Dev-Ashy'

function StatusDot({ tone = 'accent' }: { tone?: 'accent' | 'muted' }) {
  return (
    <span
      aria-hidden="true"
      className={`size-1.5 rounded-full ${
        tone === 'accent' ? 'bg-accent' : 'bg-muted'
      }`}
    />
  )
}

function StatusChip({ status }: { status: string }) {
  const tone =
    status === 'Shipped' || status === 'In development'
      ? 'border-accent/30 bg-accent/10 text-accent'
      : status === 'Exploring'
        ? 'border-dashed text-muted'
        : ''

  return (
    <span className={`chip bg-ink/80 backdrop-blur ${tone}`}>
      {status === 'Shipped' || status === 'In development' ? (
        <StatusDot />
      ) : null}
      {status}
    </span>
  )
}

function ProjectLinks({
  project,
  size = 'sm',
}: {
  project: Project
  size?: 'sm' | 'md'
}) {
  if (!project.href && !project.repo) return null

  const text = size === 'md' ? 'text-[10px]' : 'text-[9px]'

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 font-mono ${text} uppercase tracking-[0.12em] text-accent transition-opacity hover:opacity-75`}
        >
          Live
          <ArrowUpRight size={11} aria-hidden="true" />
          <span className="sr-only">— {project.title}</span>
        </a>
      ) : null}
      {project.repo ? (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 font-mono ${text} uppercase tracking-[0.12em] text-muted transition-colors hover:text-paper`}
        >
          <Github size={11} aria-hidden="true" />
          Code
          <span className="sr-only">— {project.title}</span>
        </a>
      ) : null}
    </div>
  )
}

function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string
  label: string
  title: React.ReactNode
  description?: string
}) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className="label">
          {index} — {label}
        </p>
        <h2 className="mt-4 text-3xl leading-[1.1] tracking-[-0.03em] text-paper sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-sm leading-relaxed text-muted lg:text-right">
          {description}
        </p>
      ) : null}
    </div>
  )
}

function MotionPresetDemo() {
  const [preset, setPreset] = useState(0)
  const presets = [
    { name: 'Standard', curve: [0.16, 1, 0.3, 1] },
    { name: 'Snappy', curve: [0.2, 0, 0.2, 1] },
    { name: 'Expressive', curve: [0.34, 1.56, 0.64, 1] },
    { name: 'Spring', curve: [0.68, -0.55, 0.27, 1.55] },
  ]

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {presets.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setPreset(i)}
            className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-all ${
              preset === i ? 'bg-accent text-ink' : 'border border-hairline text-muted hover:text-paper'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="relative h-20">
        <motion.div
          className="absolute left-0 top-1/2 size-6 -translate-y-1/2 rounded-full bg-accent"
          animate={{ x: [0, 200, 0] }}
          transition={{
            duration: 1.5,
            ease: presets[preset].curve,
            repeat: Infinity,
            repeatDelay: 0.5,
          }}
        />
        <div className="absolute inset-0 flex items-end justify-center px-4">
          <div className="flex gap-1 font-mono text-[9px] text-muted/50">
            {presets[preset].curve.map((v, i) => (
              <span key={i}>{v.toFixed(2)}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ThemeGlassDemo() {
  const [glass, setGlass] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={glass}
            onChange={(e) => setGlass(e.target.checked)}
            className="size-4 accent-accent rounded border-hairline"
          />
          <span className="font-mono text-xs text-muted">Glassmorphism</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer ml-auto">
          <input
            type="checkbox"
            checked={theme === 'light'}
            onChange={(e) => setTheme(e.target.checked ? 'light' : 'dark')}
            className="size-4 accent-accent rounded border-hairline"
          />
          <span className="font-mono text-xs text-muted">Light Mode</span>
        </label>
      </div>
      <div
        className={`relative h-32 rounded-xl border transition-all duration-500 ${
          glass ? 'border-accent/30 bg-ink/60 backdrop-blur-xl' : 'border-hairline bg-ink'
        } ${theme === 'light' ? 'bg-white border-zinc-300' : ''}`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className={`size-16 rounded-xl ${theme === 'light' ? 'bg-zinc-900' : 'bg-accent'}`}
            animate={{ rotate: glass ? 360 : 0, scale: glass ? 1.1 : 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
    </div>
  )
}

function ResponsiveLayoutDemo() {
  const [width, setWidth] = useState(1024)
  const breakpoints = [
    { name: 'Mobile', w: 390 },
    { name: 'Tablet', w: 768 },
    { name: 'Desktop', w: 1024 },
    { name: 'Wide', w: 1440 },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] text-muted w-20">{width}px</span>
        <input
          type="range"
          min={320}
          max={1920}
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
          className="flex-1 accent-accent h-1.5"
        />
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {breakpoints.map((bp) => (
          <button
            key={bp.name}
            onClick={() => setWidth(bp.w)}
            className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-all ${
              width === bp.w ? 'bg-accent text-ink' : 'border border-hairline text-muted hover:text-paper'
            }`}
          >
            {bp.name}
          </button>
        ))}
      </div>
      <div className="relative h-24 overflow-hidden rounded-lg border border-hairline bg-ink">
        <div
          className="flex h-full items-center justify-center gap-2 transition-all duration-300 ease-[0.16,1,0.3,1]"
          style={{ width: Math.min(width, 100) + '%' }}
        >
          <div className="h-12 w-12 sm:w-16 rounded-lg bg-accent/30 flex items-center justify-center">
            <span className="font-mono text-[10px] text-accent">Sidebar</span>
          </div>
          <div className="flex-1 min-w-0 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
            <span className="font-mono text-[10px] text-muted">Content</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ScopeEstimatorDemo() {
  const [features, setFeatures] = useState({
    web: true,
    mobile: false,
    ai: false,
    animations: false,
  })

  const basePrice = 400
  const prices = { web: 0, mobile: 800, ai: 1200, animations: 400 }
  const baseWeeks = 1
  const weeks = { web: 0, mobile: 2, ai: 3, animations: 1 }

  const totalPrice = basePrice + Object.entries(features).reduce(
    (sum, [key, enabled]) => sum + (enabled ? prices[key as keyof typeof prices] : 0),
    0
  )
  const totalWeeks = baseWeeks + Object.entries(features).reduce(
    (sum, [key, enabled]) => sum + (enabled ? weeks[key as keyof typeof weeks] : 0),
    0
  )

  const featureLabels = {
    web: 'Web App (React/Next.js)',
    mobile: 'Mobile App (React Native/Flutter)',
    ai: 'AI Integration (Fine-tuning/RAG)',
    animations: 'Custom Motion System',
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {Object.entries(features).map(([key, enabled]) => (
          <label key={key} className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setFeatures({ ...features, [key]: e.target.checked })}
              className="size-4 accent-accent rounded border-hairline"
            />
            <span className="font-mono text-xs text-muted group-hover:text-paper transition-colors">
              {featureLabels[key as keyof typeof featureLabels]}
            </span>
            <span className="ml-auto font-mono text-[10px] text-accent/70">
              +${prices[key as keyof typeof prices]}
            </span>
          </label>
        ))}
      </div>
      <div className="rounded-xl border border-hairline bg-ink/50 p-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Estimated Timeline</span>
          <span className="font-mono text-paper">{totalWeeks} weeks</span>
        </div>
        <div className="mt-2 flex justify-between text-lg">
          <span className="font-medium text-paper">Total</span>
          <span className="font-mono text-accent">${totalPrice}</span>
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/60">
          50% upfront · 50% on delivery · Fixed scope
        </p>
      </div>
    </div>
  )
}

export default function Home() {
  const { mode } = useViewMode()

  return (
    <div className={`min-h-screen overflow-x-hidden ${mode === 'designer' ? 'bg-ink outline outline-1 outline-hairline' : ''}`}>
      <SiteNav />

      {/* Mode Status Banner / Overlay Elements */}
      {mode === 'engineer' && (
        <div className="fixed bottom-4 right-4 z-50 rounded-xl border border-hairline bg-ink/90 p-4 font-mono text-xs text-accent backdrop-blur-md shadow-2xl">
          <div className="flex items-center gap-2 mb-2 border-b border-hairline pb-2">
            <Terminal size={14} />
            <span className="font-bold">ENGINEER_INSPECTOR.v1</span>
          </div>
          <div className="space-y-1 text-[11px] text-muted">
            <p>BUILD_TARGET: Next.js 15.1.0 (App Router)</p>
            <p>STATE_MANAGEMENT: React 19 + ViewModeContext</p>
            <p>CSS_PARADIGM: Tailwind v4 @theme tokens</p>
            <p>LATENCY: 12ms (Local Vercel Edge Cache)</p>
          </div>
        </div>
      )}

      {mode === 'designer' && (
        <div className="fixed bottom-4 right-4 z-50 rounded-xl border border-hairline bg-ink/90 p-4 font-mono text-xs text-paper backdrop-blur-md shadow-2xl">
          <div className="flex items-center gap-2 mb-2 border-b border-hairline pb-2">
            <Layers size={14} className="text-accent" />
            <span className="font-bold">DESIGN_SYSTEM_INSPECTOR</span>
          </div>
          <div className="space-y-1 text-[11px] text-muted">
            <p>GRID: 12-col Fluid Grid / Asymmetric Stack</p>
            <p>FONTS: Geist Sans, Geist Mono, Instrument Serif</p>
            <p>PALETTE: Ink (#0a0a0b), Accent (#d6ff3f), Paper (#f4f4f5)</p>
            <p>EASING: cubic-bezier(0.16, 1, 0.3, 1)</p>
          </div>
        </div>
      )}

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="grid-bg pointer-events-none absolute inset-0 opacity-70"
            style={{
              maskImage:
                'radial-gradient(ellipse 70% 60% at 50% 0%, #000 10%, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 60% at 50% 0%, #000 10%, transparent 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-48 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[130px]"
          />

          <div className="wrap relative pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44">
            <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_0.8fr] lg:gap-16">
              <div>
                <Reveal>
                  <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-ink-2/60 px-3 py-1.5">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                    </span>
                    <span className="label text-paper/80">
                      Available for client work
                    </span>
                  </span>
                </Reveal>

                <Reveal delay={0.06}>
                  <h1 className="mt-7 text-[clamp(2.75rem,7.6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-paper">
                    I build software
                    <br className="hidden sm:block" /> that{' '}
                    <span className="font-serif italic text-accent">ships</span>.
                  </h1>
                </Reveal>

                <Reveal delay={0.12}>
                  <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                    Most agencies quote six figures and six months. I ship usable
                    software in 1–4 weeks for founders and small teams that need
                    to move now.
                  </p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Founder of Dev-Ashy Limited.
                  </p>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    <a href="#contact" className="btn btn-accent">
                      Start a project
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <a href="#work" className="btn btn-ghost">
                      See the work
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>

                <Reveal delay={0.24}>
                  <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {['Solo founder', 'Fixed scope, fixed price', 'Weekly check-ins'].map(
                      (item) => (
                        <span
                          key={item}
                          className="flex items-center gap-2 text-xs text-muted"
                        >
                          <Check
                            size={13}
                            className="text-accent"
                            aria-hidden="true"
                          />
                          {item}
                        </span>
                      ),
                    )}
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.2}>
                <div className="card overflow-hidden">
                  <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
                    <span className="label">Currently</span>
                    <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
                      <StatusDot /> Open
                    </span>
                  </div>

                  {/* Founder photo */}
                  <div className="border-b border-hairline px-5 py-6">
                    <div className="flex items-center justify-center">
                      <div className="relative size-24 sm:size-28 rounded-xl overflow-hidden bg-ink ring-1 ring-hairline">
                        <Image
                          src="/founder.png"
                          alt="Ashraf Abdurazak Bello — Founder, Dev-Ashy Limited"
                          fill
                          className="object-cover"
                          priority
                          sizes="(max-width: 640px) 112px, 128px"
                        />
                      </div>
                    </div>
                  </div>

                  <dl className="divide-y divide-hairline/70 text-sm">
                    {[
                      { term: 'Role', detail: 'Founder, Dev-Ashy Limited' },
                      { term: 'Focus', detail: 'Mobile · Desktop · AI' },
                      { term: 'Timeline', detail: '1–4 weeks per build' },
                    ].map((row) => (
                      <div
                        key={row.term}
                        className="flex items-baseline justify-between gap-6 px-5 py-3.5"
                      >
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                          {row.term}
                        </dt>
                        <dd className="text-right text-[13px] text-paper">
                          {row.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="border-t border-hairline px-5 py-4">
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        2026 build log
                      </span>
                      <span className="font-mono text-[11px] text-paper">
                        1 / {TOTAL_PROJECTS} shipped
                      </span>
                    </div>
                    <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-hairline">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${(1 / TOTAL_PROJECTS) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="divide-y divide-hairline">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="flex items-center justify-between gap-3 bg-ink/40 px-5 py-3.5 text-[13px] text-paper transition-colors hover:bg-accent/10"
                    >
                      <span className="flex items-center gap-2">
                        <Mail size={14} className="text-accent" aria-hidden="true" />
                        {EMAIL}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="text-muted"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href="https://wa.me/2349041059110"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 bg-ink/40 px-5 py-3.5 text-[13px] text-paper transition-colors hover:bg-accent/10"
                    >
                      <span className="flex items-center gap-2">
                        <MessageCircle size={14} className="text-accent" aria-hidden="true" />
                        +234 904 105 9110
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="text-muted"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href="https://www.youtube.com/channel/UCzZ1ZLLO6-oII5_9OsWIDHg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 bg-ink/40 px-5 py-3.5 text-[13px] text-paper transition-colors hover:bg-accent/10"
                    >
                      <span className="flex items-center gap-2">
                        <Youtube size={14} className="text-accent" aria-hidden="true" />
                        YouTube
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="text-muted"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Stack marquee */}
        <section
          aria-label="Tools and technologies I work with"
          className="overflow-hidden border-y border-hairline bg-ink-2/40 py-4"
        >
          <div className="wrap flex items-center gap-6">
            <span className="label hidden shrink-0 sm:block">Stack</span>
            <div
              className="relative flex-1 overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
              }}
            >
              <div className="flex w-max animate-marquee">
                {[0, 1].map((copy) => (
                  <ul
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex shrink-0 items-center gap-8 pr-8"
                  >
                    {stack.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.12em] text-muted"
                      >
                        {item}
                        <Sparkles
                          size={11}
                          className="text-accent/70"
                          aria-hidden="true"
                        />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Playground / Capabilities */}
        <section id="playground" className="border-b border-hairline">
          <div className="wrap py-20 lg:py-32">
            <Reveal>
              <SectionHeading
                index="01B"
                label="Capabilities"
                title={
                  <>
                    Try the tools{' '}
                    <span className="font-serif italic text-accent">I build with</span>
                    .
                  </>
                }
                description="Each card is a live demo of a core capability. Toggle, slide, and interact to see how the system behaves."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {/* Motion Preset Playground */}
                <article className="group relative overflow-hidden rounded-2xl border border-hairline bg-ink p-6 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10 text-accent shrink-0">
                      <Zap size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Interactive</p>
                      <h3 className="text-lg font-medium text-paper">Motion Presets</h3>
                    </div>
                  </div>
                  <MotionPresetDemo />
                  <p className="mt-4 text-sm text-muted">
                    Cubic-bezier presets used across the site. Drag to preview easing feel.
                  </p>
                </article>

                {/* Theme / Glass Toggle */}
                <article className="group relative overflow-hidden rounded-2xl border border-hairline bg-ink p-6 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 shrink-0">
                      <Layers size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Interactive</p>
                      <h3 className="text-lg font-medium text-paper">Theme & Glass</h3>
                    </div>
                  </div>
                  <ThemeGlassDemo />
                  <p className="mt-4 text-sm text-muted">
                    Live glassmorphism & theme toggle. Switch modes to see material response.
                  </p>
                </article>

                {/* Responsive Layout Tester */}
                <article className="group relative overflow-hidden rounded-2xl border border-hairline bg-ink p-6 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-green-500/10 text-green-500 shrink-0">
                      <SlidersHorizontal size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Interactive</p>
                      <h3 className="text-lg font-medium text-paper">Layout Breakpoints</h3>
                    </div>
                  </div>
                  <ResponsiveLayoutDemo />
                  <p className="mt-4 text-sm text-muted">
                    Resize viewport simulation. See how grid, type, and spacing adapt.
                  </p>
                </article>

                {/* Project Scope Estimator */}
                <article className="group relative overflow-hidden rounded-2xl border border-hairline bg-ink p-6 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 shrink-0">
                      <Cpu size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Interactive</p>
                      <h3 className="text-lg font-medium text-paper">Scope Estimator</h3>
                    </div>
                  </div>
                  <ScopeEstimatorDemo />
                  <p className="mt-4 text-sm text-muted">
                    Toggle features to see timeline & price impact. Real scope math.
                  </p>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="border-b border-hairline">
          <div className="wrap py-20 lg:py-28">
            <Reveal>
              <SectionHeading
                index="01"
                label="Work"
                title={
                  <>
                    Shipped and in{' '}
                    <span className="font-serif italic text-accent">
                      build
                    </span>
                    .
                  </>
                }
                description="Real products for real users. I focus on high-impact builds that solve immediate problems."
              />
            </Reveal>

            <Reveal delay={0.08}>
              <article className="mt-12 grid overflow-hidden rounded-3xl border border-hairline bg-ink-2 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="flex flex-col justify-between gap-8 p-7 sm:p-9">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip border-accent/30 bg-accent/10 text-accent">
                        <StatusDot /> Featured
                      </span>
                      <span className="chip">Web Architecture</span>
                      <span className="chip">2026</span>
                    </div>

                    <h3 className="mt-6 text-2xl tracking-[-0.02em] text-paper sm:text-3xl">
                      LifeOS & Portfolio
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                      Problem: Personal portfolios feel static and template-heavy.
                      Solution: A high-performance, intent-driven architecture using Next.js 15 and Framer Motion.
                      Result: A sub-second load time and a narrative that actually sells engineering speed.
                    </p>

                    {mode === 'engineer' && (
                      <div className="mt-4 rounded-xl border border-hairline bg-ink p-4 font-mono text-[11px] text-accent">
                        <p className="font-bold text-paper mb-2">RAW_SPEC_PAYLOAD:</p>
                        <pre className="overflow-x-auto text-[10px] text-muted">
{`{
  "project": "lifeos-portfolio",
  "arch": "App Router (SSR + Client Hydration)",
  "perf": { "LCP": "0.38s", "CLS": 0, "FID": "4ms" },
  "commit": "8f249c1",
  "status": "PRODUCTION_VERIFIED"
}`}
                        </pre>
                      </div>
                    )}

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {['Next.js', 'TypeScript', 'Tailwind', 'Intent Engineering'].map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-hairline px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-fit">
                    View source on GitHub
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>

                <div
                  aria-hidden="true"
                  className="relative aspect-[5/3] overflow-hidden border-t border-hairline bg-ink lg:aspect-auto lg:min-h-[280px] lg:border-l lg:border-t-0"
                >
                  <div className="grain absolute inset-0">
                    <ProjectArt slug="portfolio" />
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Client and personal builds */}
            <Reveal delay={0.08}>
              <div className="mt-16 flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-5">
                <div>
                  <h3 className="label text-paper">Client and personal builds</h3>
                  <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted">
                    Work that is already moving. These sit outside the 24-project
                    list.
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {clientWork.length} in build
                </span>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {clientWork.map((project, index) => (
                <Reveal key={project.slug} delay={0.05 * index}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-ink-2 transition-colors duration-300 hover:border-accent/30">
                    <div className="relative aspect-[5/3] overflow-hidden border-b border-hairline bg-ink">
                      <div className="grain absolute inset-0">
                        <ProjectArt slug={project.slug} />
                      </div>
                      <span className="absolute left-3 top-3">
                        <StatusChip status={project.status} />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="chip">{project.category}</span>
                        <span className="chip">{project.year}</span>
                      </div>
                      <h4 className="mt-5 text-xl tracking-[-0.01em] text-paper transition-colors group-hover:text-accent">
                        {project.title}
                      </h4>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2 border-t border-hairline pt-4">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted/80"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <ProjectLinks project={project} size="md" />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* The 24-project list */}
            <Reveal delay={0.08}>
              <div className="mt-16 flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-5">
                <div>
                  <h3 className="label text-paper">The 2026 build list</h3>
                  <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted">
                    The 24-project roadmap, grouped the way it is actually being
                    worked through. Illustrations of the intended build, not
                    live screenshots.
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {projectCounts.defined} of {TOTAL_PROJECTS} defined
                </span>
              </div>
            </Reveal>

            {buildPhases.map((phase) => (
              <div key={phase.id} className="mt-10">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-hairline/70 pt-4">
                  <h4 className="text-sm text-paper">{phase.title}</h4>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {phase.window}
                  </span>
                </div>
                <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted">
                  {phase.blurb}
                </p>

                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {phase.projects.map((project, index) => (
                    <Reveal
                      key={project.slug}
                      delay={Math.min(index * 0.04, 0.2)}
                    >
                      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-ink-2 transition-colors duration-300 hover:border-accent/30">
                        <div className="relative aspect-[5/3] overflow-hidden border-b border-hairline bg-ink">
                          <div className="grain absolute inset-0">
                            <ProjectArt slug={project.slug} />
                          </div>
                          <span className="absolute left-2.5 top-2.5">
                            <StatusChip status={project.status} />
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                            {project.category}
                          </span>
                          <h5 className="mt-2 text-[15px] font-medium leading-snug text-paper transition-colors group-hover:text-accent">
                            {project.title}
                          </h5>
                          <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted">
                            {project.summary}
                          </p>
                          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-hairline pt-3">
                            {project.tags.map((tag) => (
                              <li
                                key={tag}
                                className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted/75"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                          <ProjectLinks project={project} />
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}

            <Reveal delay={0.1}>
              <p className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span>{projectCounts.shipped} shipped</span>
                <span className="text-hairline">/</span>
                <span>{projectCounts.planned} planned</span>
                <span className="text-hairline">/</span>
                <span>{projectCounts.exploring} exploring</span>
                <span className="text-hairline">/</span>
                <span className="text-accent">
                  {projectCounts.defined} of {TOTAL_PROJECTS} roadmap slots
                  defined
                </span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* Services — Editorial Asymmetry Layout */}
        <section id="services" className="border-b border-hairline">
          <div className="wrap py-20 lg:py-32">
            <Reveal>
              <SectionHeading
                index="02"
                label="Services"
                title={
                  <>
                    What I can build{' '}
                    <span className="font-serif italic text-accent">for you</span>
                    .
                  </>
                }
                description="One person, end to end. You talk to the person writing the code."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-16 lg:grid lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:items-start">
                {/* Primary Feature — Mobile Apps */}
                <article className="relative overflow-hidden rounded-3xl border border-hairline bg-ink-2 p-7 sm:p-10 lg:p-12">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="chip border-accent/30 bg-accent/10 text-accent">
                        <StatusDot /> Core
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-muted">01</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-[3.5rem] font-medium leading-[1.05] tracking-[-0.03em] text-paper max-w-xl">
                      Mobile Apps
                      <br />
                      <span className="font-serif italic text-accent">that feel native</span>
                    </h2>
                    <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                      iOS and Android from a single codebase. Native navigation, real offline support, and app-store-ready builds. No web-view compromises.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {['React Native', 'Expo', 'Flutter', 'EAS Build'].map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-hairline px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted bg-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-10 pt-8 border-t border-hairline flex items-center justify-between">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        Deliverable: App Store + Play Store builds
                      </p>
                      <a href="#contact" className="btn btn-accent text-sm">
                        Start a mobile project
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>

                {/* Supporting Services — Editorial Stack */}
                <div className="mt-10 lg:mt-0 space-y-5" role="list">
                  {services.slice(1).map((service, index) => (
                    <Reveal key={service.title} delay={0.06 * (index + 1)}>
                      <article
                        role="listitem"
                        className="group relative overflow-hidden rounded-2xl border border-hairline bg-ink p-6 sm:p-7 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative z-10 flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-3">
                              <span className="font-mono text-[10px] tracking-[0.16em] text-muted">
                                {String(index + 2).padStart(2, '0')}
                              </span>
                              <span className="chip">{service.title.split(' ')[0]}</span>
                            </div>
                            <h3 className="text-lg font-medium text-paper group-hover:text-accent transition-colors">
                              {service.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-2">
                              {service.description}
                            </p>
                            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/70">
                              {service.deliverable}
                            </p>
                          </div>
                          <ArrowUpRight
                            size={15}
                            className="text-muted/40 group-hover:text-accent transition-colors shrink-0 mt-1"
                            aria-hidden="true"
                          />
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Process — Scroll-driven Timeline */}
        <section id="process" className="border-b border-hairline overflow-hidden">
          <div className="wrap py-20 lg:py-32">
            <Reveal>
              <SectionHeading
                index="03"
                label="Process"
                title="Three steps, no surprises."
                description="You always know what is being built, what it costs, and when it lands."
              />
            </Reveal>

            <div className="mt-20 relative">
              {/* Vertical Progress Line */}
              <div className="absolute left-[31px] top-4 bottom-4 w-px bg-hairline">
                <motion.div
                  className="absolute top-0 bottom-0 w-px bg-accent origin-top"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              </div>

              <div className="space-y-16">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    className="relative pl-20"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <div className="absolute left-0 top-0 size-[64px] rounded-full border border-hairline bg-ink flex items-center justify-center font-serif text-2xl text-accent z-10 shadow-lg">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className="pt-3">
                      <h3 className="text-xl font-medium text-paper">{step.title}</h3>
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing — Tiered Anchoring */}
        <section id="pricing" className="border-b border-hairline">
          <div className="wrap py-20 lg:py-32">
            <Reveal>
              <SectionHeading
                index="04"
                label="Pricing"
                title={
                  <>
                    Fixed scope,{' '}
                    <span className="font-serif italic text-accent">
                      fixed price
                    </span>
                    .
                  </>
                }
                description="Transparency is part of the build. You pay half to start, half on delivery."
              />
            </Reveal>

            <div className="mt-16 grid gap-6 lg:grid-cols-3 items-stretch">
              {plans.map((plan, index) => (
                <Reveal key={plan.name} delay={0.06 * index}>
                  <div
                    className={`relative flex h-full flex-col rounded-3xl border p-8 sm:p-10 transition-all duration-300 ${
                      plan.highlight
                        ? 'border-accent/45 bg-ink-2 shadow-2xl shadow-accent/5'
                        : 'border-hairline bg-ink'
                    }`}
                  >
                    {plan.highlight && (
                      <div className="absolute -top-3.5 left-8 rounded-full bg-accent px-4 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink font-bold">
                        Most common
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className={`text-base font-medium ${plan.highlight ? 'text-paper' : 'text-paper/80'}`}>{plan.name}</h3>
                      <div className="mt-6 flex items-baseline gap-2">
                        <span className="text-4xl tracking-[-0.03em] text-paper">
                          {plan.price}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                          {plan.cadence}
                        </span>
                      </div>
                      <p className="mt-4 text-sm text-muted">{plan.subtitle}</p>
                      <ul className="mt-8 space-y-4">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-3 text-sm text-muted">
                            <Check size={14} className="text-accent" aria-hidden="true" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a href="#contact" className={`btn mt-10 w-full ${plan.highlight ? 'btn-accent' : 'btn-ghost'}`}>
                      Select {plan.name}
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact — Living Contact Surface */}
        <section id="contact" className="border-b border-hairline">
          <div className="wrap py-20 lg:py-32">
            <div className="grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
              <div>
                <Reveal>
                  <p className="label">05 — Contact</p>
                  <h2 className="mt-4 text-3xl leading-[1.1] tracking-[-0.03em] text-paper sm:text-4xl lg:text-[2.75rem]">
                    Let&apos;s build{' '}
                    <span className="font-serif italic text-accent">
                      something
                    </span>{' '}
                    that works.
                  </h2>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                    Tell me what you are trying to ship. I reply within one
                    working day, usually with a scope and a price.
                  </p>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="mt-10 space-y-3">
                    {/* Email — Primary */}
                    <a
                      href={`mailto:${EMAIL}`}
                      className="group relative flex items-center gap-4 rounded-xl border border-hairline bg-ink p-4 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2"
                    >
                      <div className="flex size-11 items-center justify-center rounded-lg bg-accent/10 text-accent shrink-0">
                        <Mail size={18} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Primary</p>
                        <p className="mt-1 text-sm text-paper truncate">{EMAIL}</p>
                        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">Replies within 24h on weekdays</p>
                      </div>
                      <ArrowUpRight size={15} className="text-muted group-hover:text-accent transition-colors" aria-hidden="true" />
                    </a>

                    {/* WhatsApp — Fastest */}
                    <a
                      href="https://wa.me/2349041059110"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex items-center gap-4 rounded-xl border border-hairline bg-ink p-4 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2"
                    >
                      <div className="flex size-11 items-center justify-center rounded-lg bg-green-500/10 text-green-500 shrink-0">
                        <MessageCircle size={18} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Fastest</p>
                        <p className="mt-1 text-sm text-paper">+234 904 105 9110</p>
                        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">Direct message — fastest response</p>
                      </div>
                      <ArrowUpRight size={15} className="text-muted group-hover:text-accent transition-colors" aria-hidden="true" />
                    </a>

                    {/* GitHub — Code */}
                    <a
                      href={GITHUB}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group relative flex items-center gap-4 rounded-xl border border-hairline bg-ink p-4 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2"
                    >
                      <div className="flex size-11 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 shrink-0">
                        <Github size={18} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Code</p>
                        <p className="mt-1 text-sm text-paper">github.com/Dev-Ashy</p>
                        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">24-project build log + repos</p>
                      </div>
                      <ArrowUpRight size={15} className="text-muted group-hover:text-accent transition-colors" aria-hidden="true" />
                    </a>

                    {/* YouTube — Build in Public */}
                    <a
                      href="https://www.youtube.com/channel/UCzZ1ZLLO6-oII5_9OsWIDHg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex items-center gap-4 rounded-xl border border-hairline bg-ink p-4 transition-all duration-300 hover:border-accent/40 hover:bg-ink-2"
                    >
                      <div className="flex size-11 items-center justify-center rounded-lg bg-red-500/10 text-red-500 shrink-0">
                        <Youtube size={18} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Build Log</p>
                        <p className="mt-1 text-sm text-paper">YouTube Channel</p>
                        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">Ships, breakdowns, decisions</p>
                      </div>
                      <ArrowUpRight size={15} className="text-muted group-hover:text-accent transition-colors" aria-hidden="true" />
                    </a>

                    {/* Availability Status */}
                    <div className="mt-6 rounded-xl border border-accent/30 bg-accent/5 p-4">
                      <div className="flex items-center gap-3">
                        <span className="relative flex size-2.5">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                          <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                          Currently accepting 2 projects for Q1 2026
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.12}>
                  <p className="mt-8 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                    Basic projects start at $400 · Remote worldwide · Async
                    friendly
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.1}>
                <div className="card p-7 sm:p-8">
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-hairline">
        <div className="wrap pb-10 pt-12">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-md bg-accent text-[13px] font-bold text-ink">
                D
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Dev-Ashy · Dev-Ashy Limited
              </span>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap gap-6">
              {[
                { href: '#work', label: 'Work' },
                { href: '#services', label: 'Services' },
                { href: '#pricing', label: 'Pricing' },
                { href: GITHUB, label: 'GitHub' },
                { href: `mailto:${EMAIL}`, label: 'Email' },
                { href: 'https://wa.me/2349041059110', label: 'WhatsApp', external: true },
                { href: 'https://www.youtube.com/channel/UCzZ1ZLLO6-oII5_9OsWIDHg', label: 'YouTube', external: true },
                { href: 'https://dev-ashy-limited.vercel.app/', label: 'Dev-Ashy Limited', external: true },
                { href: 'https://www.instagram.com/dev_ashy/', label: 'Instagram', external: true },
                { href: 'https://linkedin.com/in/dev-ashy-369bbb416', label: 'LinkedIn', external: true },
                { href: 'https://reddit.com/user/Dev_Ashy', label: 'Reddit', external: true },
                { href: 'https://snapchat.com/add/dev-ashy', label: 'Snapchat', external: true },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external || link.href.startsWith('http')
                    ? { target: '_blank', rel: 'noreferrer noopener' }
                    : {})}
                  className="inline-flex items-center py-1.5 text-xs text-muted transition-colors hover:text-paper"
                >
                  <span className="link-underline">{link.label}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">
              © 2026 Ashraf Abdul Razak (Dev-Ashy) · Dev-Ashy Limited
            </p>
            <a
              href="#top"
              className="inline-flex w-fit items-center py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-paper"
            >
              <span className="link-underline">Back to top</span>
            </a>
          </div>

          <div aria-hidden="true" className="mt-10 select-none overflow-hidden">
            <span className="block font-serif text-[clamp(3.5rem,14vw,10rem)] leading-none tracking-[-0.03em] text-paper/[0.06]">
              dev-ashy
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}

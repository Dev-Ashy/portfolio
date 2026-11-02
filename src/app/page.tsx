'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import {
  Mail,
  Github,
  Link,
  Code,
  Layers,
  Smartphone,
  Monitor,
  Brain,
  Zap,
  ArrowRight,
  Play,
} from 'lucide-react'

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
}

const hoverCard: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0 },
}

const PROJECTS = [
  {
    id: 1,
    title: 'Portfolio Website',
    category: 'Web Design',
    desc: 'Premium scroll-driven landing page with cinematic hero, Framer Motion animations, and high-conversion pricing.',
    status: 'Live',
    image: 'https://images.unsplash.com/photo-1460925895917-afaf65ae8544?q=80&w=1200&auto=format&fit=crop',
    link: '/',
  },
  {
    id: 4,
    title: 'To-Do List App',
    category: 'Product',
    desc: 'Full-stack task manager with drag-and-drop reordering, dark mode, and local persistence.',
    status: 'In Development',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    link: '/',
  },
  {
    id: 7,
    title: 'Calculator',
    category: 'Utility',
    desc: 'Keyboard-driven calculator with scientific functions, history, and theme switching.',
    status: 'In Development',
    image: 'https://images.unsplash.com/photo-1555072743-d2615224fe0a?q=80&w=1200&auto=format&fit=crop',
    link: '/',
  },
  {
    id: 6,
    title: 'Personal Finance Tracker',
    category: 'Finance',
    desc: 'Income/expense tracking with charts, categories, monthly reports, and CSV export.',
    status: 'Planned',
    image: 'https://images.unsplash.com/photo-1650356041843-5f1a0e80c58a?q=80&w=1200&auto=format&fit=crop',
    link: '/',
  },
  {
    id: 9,
    title: 'Real-time Chat App',
    category: 'Communication',
    desc: 'WebSocket-powered chat with rooms, typing indicators, read receipts, and file sharing.',
    status: 'Planned',
    image: 'https://images.unsplash.com/photo-1612833683221-28674078594e?q=80&w=1200&auto=format&fit=crop',
    link: '/',
  },
  {
    id: 18,
    title: 'AI Code Review Assistant',
    category: 'AI',
    desc: 'Analyzes code for bugs, vulnerabilities, and AI-written patterns. Grades 1–10 with improvement suggestions.',
    status: 'Planned',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    link: '/',
  },
  {
    id: 19,
    title: 'System Monitor + AI Prediction',
    category: 'AI',
    desc: 'Real-time CPU/RAM/disk monitoring with AI-powered failure prediction and prevention advice.',
    status: 'Planned',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    link: '/',
  },
  {
    id: 21,
    title: 'AI Document Generator',
    category: 'AI',
    desc: 'Auto-generates README, install docs, and Python scripts from natural language prompts.',
    status: 'Planned',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    link: '/',
  },
]

const TRUST_LOGOS = [
  { name: 'Amazon', color: '#FF9900' },
  { name: 'Microsoft', color: '#F25022' },
  { name: 'IBM', color: '#006699' },
  { name: 'Google', color: '#4285F4' },
  { name: 'Anthropic', color: '#D97706' },
]

const SERVICE_CARDS = [
  {
    title: 'Mobile Apps',
    desc: 'iOS and Android apps built with React Native and Flutter.',
    icon: Smartphone,
  },
  {
    title: 'Desktop Apps',
    desc: 'Cross-platform desktop applications with Electron and Tauri.',
    icon: Monitor,
  },
  {
    title: 'AI Fine-tuning',
    desc: 'Custom AI models fine-tuned on your data for specific business needs.',
    icon: Brain,
  },
  {
    title: 'AI Automation',
    desc: 'Workflows that automate your repetitive tasks — build once, run forever.',
    icon: Zap,
  },
  {
    title: 'Web Development',
    desc: 'Modern, fast, SEO-optimized websites with Next.js and Tailwind.',
    icon: Code,
  },
  {
    title: 'System Design',
    desc: 'Database architecture, APIs, caching, and scalable infrastructure.',
    icon: Layers,
  },
]

export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#050507] text-[#e5e5e5] selection:bg-[#00d4ff]/30">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 px-6 py-4 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050507]/90 backdrop-blur-md border-b border-[#ffffff]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="container-max flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#00d4ff] flex items-center justify-center">
              <span className="text-[#050507] font-bold text-sm">D</span>
            </div>
            <span className="font-bold text-xl tracking-tighter">DEVASHI</span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#about" className="text-[#8b8c8f]/80 hover:text-[#e5e5e5] transition-colors text-sm font-medium">
              About
            </a>
            <a href="#work" className="text-[#8b8c8f]/80 hover:text-[#e5e5e5] transition-colors text-sm font-medium">
              Work
            </a>
            <a href="#services" className="text-[#8b8c8f]/80 hover:text-[#e5e5e5] transition-colors text-sm font-medium">
              Services
            </a>
            <a href="#contact" className="bg-[#00d4ff] text-[#050507] hover:bg-[#007a9e] hover:text-[#ffffff] transition-all duration-300 rounded-xl px-6 py-2.5 text-sm font-semibold">
              Start a Project
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#050507] via-[#0a0a0b] to-[#141415]" />
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-1/6 left-8 w-[500px] h-[500px] bg-[#00d4ff]/10 rounded-full blur-[120px]"
              animate={{ x: [0, 80, 0], y: [0, -40, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-1/4 right-8 w-[600px] h-[600px] bg-[#00d4ff]/5 rounded-full blur-[140px]"
              animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
          </div>
          <div className="relative z-10 max-w-5xl text-center">
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl font-bold leading-tight mb-8 tracking-tighter"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              I build <br />
              <span className="text-[#00d4ff]">software that ships</span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-[#8b8c8f] mb-10 max-w-2xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Founder of Bashy Limited. I build mobile apps, desktop apps, AI systems,
              and scalable software. Open to client work.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <a href="#contact" className="bg-[#00d4ff] text-[#050507] hover:bg-[#007a9e] hover:text-[#ffffff] transition-all duration-300 rounded-xl px-8 py-4 text-sm font-semibold flex items-center gap-2">
                Start a Project <ArrowRight size={16} />
              </a>
              <a href="#work" className="border border-[#ffffff]/10 hover:border-[#00d4ff]/50 hover:bg-[#00d4ff]/10 transition-all duration-300 rounded-xl px-8 py-4 text-sm font-medium text-[#e5e5e5]">
                View Work <ArrowRight size={16} />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Trust Logos */}
        <section className="border-y border-[#ffffff]/5 bg-[#050507] py-16">
          <div className="container-max">
            <div className="flex items-center justify-between gap-8 flex-wrap opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {TRUST_LOGOS.map((logo) => (
                <motion.div
                  key={logo.name}
                  variants={hoverCard}
                  initial="hidden"
                  whileInView="visible"
                  className="flex items-center justify-center px-6 py-4"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold tracking-tighter"
                      style={{ backgroundColor: logo.color, color: '#ffffff' }}
                    >
                      {logo.name[0]}
                    </div>
                    <span className="text-[#8b8c8f] font-medium text-sm">{logo.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 lg:py-32 lg:px-12">
          <div className="container-max">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                variants={containerVariants}
                className="relative h-[500px] lg:h-[600px]"
              >
                <motion.div
                  variants={itemVariants}
                  className="absolute inset-0 bg-[#00d4ff]/20 rounded-[3rem] blur-[100px]"
                  initial="hidden"
                  whileInView="visible"
                />
                <img
                  src="https://images.unsplash.com/photo-1550684838-f33eab9761b0?q=80&w=1200&auto=format&fit=crop"
                  alt="Tech workspace"
                  className="relative z-10 rounded-[2rem] border border-[#ffffff]/10 shadow-2xl object-cover w-full h-full object-center"
                  loading="lazy"
                />
              </motion.div>
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                className="space-y-8"
              >
                <h2 className="text-4xl font-bold leading-tight mb-6">I'm Devashi</h2>
                <p className="text-[#8b8c8f] leading-relaxed text-lg mb-8">
                  I'm Ashraf Abdul Razak, known as Devashi. Founder of Bashy
                  Limited — a solo operation where I build everything myself.
                </p>
                <p className="text-[#8b8c8f] leading-relaxed text-lg mb-8">
                  I create mobile apps, desktop apps, fine-tune AI models, and
                  build scalable software systems. My goal: help small
                  businesses and startups get online fast without breaking the
                  bank.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {['Mobile Apps', 'Desktop Apps', 'AI Fine-tuning', 'Automation'].map(
                    (skill, i) => (
                      <motion.div
                        key={i}
                        variants={hoverCard}
                        initial="hidden"
                        whileInView="visible"
                        className="p-6 rounded-[1.5rem] border border-[#ffffff]/10 bg-[#0a0a0b]/50"
                      >
                        <div className="text-[#00d4ff] font-semibold mb-2">{skill}</div>
                        <div className="text-xs text-[#8b8c8f]">Built & shipped</div>
                      </motion.div>
                    )
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 px-6 lg:py-32 lg:px-12 bg-[#0a0a0b]/30 border-y border-[#ffffff]/5">
          <div className="container-max">
            <div className="text-center mb-16">
              <motion.h2
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                className="text-4xl font-bold mb-6"
              >
                What I build
              </motion.h2>
              <motion.p
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                className="text-[#8b8c8f] max-w-2xl mx-auto"
              >
                Mobile, desktop, AI, and automation for businesses that want to
                move fast.
              </motion.p>
            </div>
            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-3 gap-8"
            >
              {SERVICE_CARDS.map((service, i) => (
                <motion.div
                  key={service.title}
                  variants={hoverCard}
                  initial="hidden"
                  whileInView="visible"
                  className="p-8 rounded-[2rem] border border-[#ffffff]/10 bg-[#0a0a0b]/50 hover:border-[#00d4ff]/50 transition-all duration-300 group"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-12 h-12 rounded-[1rem] bg-[#00d4ff]/10 flex items-center justify-center text-[#00d4ff] mb-6 group-hover:bg-[#00d4ff] group-hover:text-[#050507]"
                  >
                    <service.icon size={22} />
                  </motion.div>
                  <h3 className="font-bold text-xl mb-4">{service.title}</h3>
                  <p className="text-[#8b8c8f] text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Work Section */}
        <section id="work" className="py-24 px-6 lg:py-32 lg:px-12">
          <div className="container-max">
            <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-4">
              <div>
                <motion.h2
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  className="text-4xl font-bold mb-2"
                >
                  Selected work
                </motion.h2>
                <motion.p
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  className="text-[#8b8c8f]"
                >
                  24 projects planned for 2026. Click to preview.
                </motion.p>
              </div>
              <motion.a
                href="#contact"
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                className="bg-[#00d4ff] text-[#050507] hover:bg-[#007a9e] hover:text-[#ffffff] transition-all duration-300 rounded-xl px-8 py-3 text-sm font-semibold flex items-center gap-2"
              >
                Hire Me <ArrowRight size={16} />
              </motion.a>
            </div>
            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {PROJECTS.map((project) => (
                <motion.div
                  key={project.id}
                  variants={hoverCard}
                  initial="hidden"
                  whileInView="visible"
                  className="group relative rounded-[2rem] overflow-hidden border border-[#ffffff]/10 bg-[#0a0a0b]/30 hover:border-[#00d4ff]/30 transition-all duration-300 cursor-pointer"
                  onClick={() => window.location.href = project.link}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#00d4ff] flex items-center justify-center text-[#050507] text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      {project.status.charAt(0)}
                    </div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 rounded-full bg-[#000000]/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      <Play size={14} className="text-[#ffffff]" />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold tracking-tighter text-[#00d4ff] uppercase">
                        {project.category}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-1 rounded border border-[#ffffff]/10 text-[#8b8c8f]">
                        {project.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-3">{project.title}</h3>
                    <p className="text-[#8b8c8f] text-sm mb-4 line-clamp-3">
                      {project.desc}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#8b8c8f]">View project →</span>
                      <ArrowRight size={14} className="text-[#8b8c8f]" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              className="text-center mt-16"
            >
              <p className="text-[#8b8c8f] text-sm">
                {PROJECTS.length} of 24 projects shown. More in development.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-24 px-6 lg:py-32 lg:px-12">
          <div className="container-max">
            <div className="text-center mb-16">
              <motion.h2
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                className="text-4xl font-bold mb-6"
              >
                Simple, honest pricing
              </motion.h2>
            </div>
            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            >
              {[
                {
                  name: 'Basic',
                  desc: 'Website + mobile app',
                  price: '$400–$500',
                  features: ['Landing page', 'Contact form', 'Mobile app (basic)', '1 week delivery'],
                  highlight: false,
                },
                {
                  name: 'Complex',
                  desc: 'Custom features + integrations',
                  price: '$1,000+',
                  features: ['Custom backend', 'User auth', 'Payments', 'API integrations', '2–4 weeks'],
                  highlight: true,
                },
                {
                  name: 'Monthly Support',
                  desc: 'Ongoing maintenance',
                  price: '$400/month',
                  features: ['Bug fixes', 'Updates', 'Monitoring', 'Priority support', 'Cancel anytime'],
                  highlight: false,
                },
              ].map((plan, i) => (
                <motion.div
                  key={plan.name}
                  variants={hoverCard}
                  initial="hidden"
                  whileInView="visible"
                  className={`p-8 rounded-[2rem] border ${plan.highlight ? 'border-[#00d4ff] bg-[#00d4ff]/5' : 'border-[#ffffff]/10 bg-[#0a0a0b]/50'} relative`}
                >
                  {plan.highlight && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#00d4ff] text-[#050507] text-[10px] font-bold px-3 py-1 rounded-full">
                      Most popular
                    </div>
                  )}
                  <h3 className="font-bold text-xl mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold mb-4">{plan.price}</div>
                  <p className="text-[#8b8c8f] text-sm mb-8">{plan.desc}</p>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-[#8b8c8f]">
                        <div className="w-2 h-2 rounded-full bg-[#00d4ff]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-4 rounded-[1rem] font-semibold transition-all ${
                    plan.highlight
                      ? 'bg-[#00d4ff] text-[#050507] hover:bg-[#007a9e]'
                      : 'border border-[#ffffff]/10 text-[#e5e5e5] hover:bg-[#0a0a0b] hover:text-[#ffffff]'
                  }`}>
                    Get started
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 lg:py-32 lg:px-12">
          <div className="container-max">
            <div className="grid lg:grid-cols-2 gap-16">
              <motion.div
                variants={containerVariants}
                className="space-y-8"
              >
                <h2 className="text-4xl font-bold">Let's build something.</h2>
                <p className="text-[#8b8c8f] text-lg max-w-lg">
                  I'm open to client work — websites, mobile apps, AI integrations,
                  and automation. Basic projects start at $400.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#00d4ff] mt-[3px]" />
                    <div>
                      <div className="font-semibold">meforbello@gmail.com</div>
                      <div className="text-sm text-[#8b8c8f]">Send me a message</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Github className="w-5 h-5 text-[#00d4ff] mt-[3px]" />
                    <div>
                      <div className="font-semibold">github.com/devashi</div>
                      <div className="text-sm text-[#8b8c8f]">View my code</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Link className="w-5 h-5 text-[#00d4ff] mt-[3px]" />
                    <div>
                      <div className="font-semibold">https://portfolio-fawn-three-26.vercel.app</div>
                      <div className="text-sm text-[#8b8c8f]">Live portfolio</div>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                className="p-8 rounded-[2rem] border border-[#ffffff]/10 bg-[#0a0a0b]/50"
              >
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Name"
                      className="w-full bg-[#050507] border border-[#ffffff]/10 rounded-[1rem] px-4 py-3 text-[#e5e5e5] focus:border-[#00d4ff] focus:outline-none transition-all"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full bg-[#050507] border border-[#ffffff]/10 rounded-[1rem] px-4 py-3 text-[#e5e5e5] focus:border-[#00d4ff] focus:outline-none transition-all"
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="What are you building?"
                    className="w-full bg-[#050507] border border-[#ffffff]/10 rounded-[1rem] px-4 py-3 text-[#e5e5e5] focus:border-[#00d4ff] focus:outline-none transition-all"
                  />
                  <button className="bg-[#00d4ff] text-[#050507] hover:bg-[#007a9e] hover:text-[#ffffff] transition-all duration-300 rounded-[1rem] px-8 py-4 w-full font-semibold">
                    Send Message
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#ffffff]/10 bg-[#050507] py-16">
          <div className="container-max flex justify-between items-center">
            <p className="text-[#8b8c8f] text-sm">
              © 2026 Devashi (Ashraf Abdul Razak) — Bashy Limited
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-[#8b8c8f] hover:text-[#e5e5e5] transition-colors text-sm">
                LinkedIn
              </a>
              <a href="#" className="text-[#8b8c8f] hover:text-[#e5e5e5] transition-colors text-sm">
                Twitter
              </a>
              <a href="#" className="text-[#8b8c8f] hover:text-[#e5e5e5] transition-colors text-sm">
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

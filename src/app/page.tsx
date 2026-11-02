'use client'

import { useEffect, useState } from 'react'
import {
  motion,
  AnimatePresence,
  type Variants,
} from 'framer-motion'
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
  DollarSign,
  Clock,
  MailOpen,
} from 'lucide-react'

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const PROJECTS = [
  {
    id: 1,
    title: 'Portfolio Website',
    desc: 'This portfolio site — clean, animated, high-conversion design built with Next.js, Tailwind, and Framer Motion.',
    status: 'Live',
    color: 'text-green-400',
    image: 'https://images.unsplash.com/photo-1460925895917-afaf65ae8544?w=800&q=80',
  },
  {
    id: 4,
    title: 'To-Do List App',
    desc: 'Full-stack task management with CRUD, drag-and-drop reordering, dark mode, and local persistence.',
    status: 'In Development',
    color: 'text-yellow-400',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  },
  {
    id: 7,
    title: 'Calculator',
    desc: 'Polished keyboard-driven calculator with scientific functions, history, and theme switching.',
    status: 'In Development',
    color: 'text-yellow-400',
    image: 'https://images.unsplash.com/photo-1555072743-d2615224fe0a?w=800&q=80',
  },
  {
    id: 17,
    title: 'QR Code Generator',
    desc: 'Paste any URL, get a scannable QR code instantly. Download as PNG or SVG.',
    status: 'Planned',
    color: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1634886752220-1697b0b53e51?w=800&q=80',
  },
  {
    id: 6,
    title: 'Personal Finance Tracker',
    desc: 'Income/expense tracking with charts, categories, monthly reports, and export to CSV.',
    status: 'Planned',
    color: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1650356041843-5f1a0e80c58a?w=800&q=80',
  },
  {
    id: 9,
    title: 'Real-time Chat App',
    desc: 'WebSocket-powered chat with rooms, typing indicators, read receipts, and file sharing.',
    status: 'Planned',
    color: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1612833683221-28674078594e?w=800&q=80',
  },
  {
    id: 11,
    title: 'Algorithm Visualizer',
    desc: 'Visualize sorting, searching, and pathfinding algorithms step by step with adjustable speed.',
    status: 'Planned',
    color: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
  },
  {
    id: 15,
    title: 'Real-time Editor',
    desc: 'Obsidian-like web markdown editor with live preview, collaboration, and file tree.',
    status: 'Planned',
    color: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
  },
  {
    id: 5,
    title: 'AI Chatbot',
    desc: 'Personality-driven AI companion with memory, voice input, and customizable tone.',
    status: 'Planned',
    color: 'text-purple-400',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
  },
  {
    id: 16,
    title: 'Multi-platform Chatbot',
    desc: 'Discord, Telegram, and WhatsApp bots with shared logic and platform-specific adapters.',
    status: 'Planned',
    color: 'text-purple-400',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
  },
  {
    id: 2,
    title: 'My Own Git',
    desc: 'Version control from scratch — init, add, commit, log, checkout, and diff implementation.',
    status: 'Planned',
    color: 'text-pink-400',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80',
  },
  {
    id: 10,
    title: 'My Own Redis',
    desc: 'In-memory key-value store with GET/SET, TTL expiration, and basic persistence.',
    status: 'Planned',
    color: 'text-pink-400',
    image: 'https://images.unsplash.com/photo-1544383835-bda2de6cbfe2?w=800&q=80',
  },
  {
    id: 14,
    title: 'My Own HTTP Server',
    desc: 'Low-level HTTP server handling static files, routing, and basic middleware.',
    status: 'Planned',
    color: 'text-pink-400',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
  },
  {
    id: 13,
    title: 'BitTorrent Client',
    desc: 'Simplified peer-to-peer file downloader with torrent parsing and piece selection.',
    status: 'Planned',
    color: 'text-pink-400',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
  },
  {
    id: 8,
    title: 'Neural Network from Scratch',
    desc: 'Pure NumPy neural network with backpropagation, trained on a simple dataset.',
    status: 'Planned',
    color: 'text-orange-400',
    image: 'https://images.unsplash.com/photo-1636520723231-c0462d9727b6?w=800&q=80',
  },
  {
    id: 18,
    title: 'AI Code Review Assistant',
    desc: 'Analyzes code for bugs, vulnerabilities, and AI-written patterns. Grades 1–10 with improvement suggestions.',
    status: 'Planned',
    color: 'text-orange-400',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
  },
  {
    id: 19,
    title: 'System Monitor + AI Prediction',
    desc: 'Real-time CPU/RAM/disk monitoring with AI-powered failure prediction and prevention advice.',
    status: 'Planned',
    color: 'text-red-400',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
  },
  {
    id: 21,
    title: 'AI Document Generator',
    desc: 'Auto-generates README, install docs, and Python scripts from natural language prompts.',
    status: 'Planned',
    color: 'text-red-400',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
  },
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
    <div className="min-h-screen bg-[#0a0a0b] text-[#ffffff] selection:bg-[#00d4ff]/30">
      <nav
        className={`fixed top-0 w-full z-50 px-6 py-4 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0a0b]/90 backdrop-blur-md border-b border-[#ffffff]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="container-max flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#00d4ff] flex items-center justify-center">
              <span className="text-[#050506] font-bold text-sm">D</span>
            </div>
            <span className="font-bold text-xl tracking-tight">DEVASHI</span>
          </div>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#about" className="text-[#8b8c8f] hover:text-[#ffffff] transition-colors text-sm">
              About
            </a>
            <a href="#projects" className="text-[#8b8c8f] hover:text-[#ffffff] transition-colors text-sm">
              Projects
            </a>
            <a href="#services" className="text-[#8b8c8f] hover:text-[#ffffff] transition-colors text-sm">
              Services
            </a>
            <a href="#contact" className="accent-btn text-sm px-5 py-2">
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#050506] via-[#0a0a0b] to-[#141415]/80" />
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-1/4 left-10 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-3xl"
              animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-3xl"
              animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
          </div>
          <div className="relative z-10 max-w-4xl text-center">
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold leading-tight mb-6 gradient-text"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              I build <br />
              software that ships
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-[#8b8c8f] mb-10 max-w-2xl mx-auto text-balance"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Founder of Bashy Limited. I build mobile apps, desktop apps, AI
              systems, and scalable software. Open to client work.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <a href="#contact" className="accent-btn w-full sm:w-auto">
                Start a Project
              </a>
              <a href="#projects" className="glass-btn w-full sm:w-auto px-6 py-3 font-semibold">
                View Work
              </a>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-[#ffffff]/5 bg-[#141415]/30">
          <div className="container-max section-padding">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl border border-[#ffffff]/10 bg-[#141415]/50"
                >
                  <div className="text-[#00d4ff] text-3xl font-bold mb-2">{['24', '$4k+', '1', '2026'][i - 1]}</div>
                  <div className="text-sm text-[#8b8c8f]">{['Projects', 'Revenue target', 'Company', 'Year'][i - 1]}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section-padding">
          <div className="container-max">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={containerVariants}
                className="relative h-[500px] lg:h-[600px]"
              >
                <motion.div
                  variants={itemVariants}
                  className="absolute inset-0 bg-[#00d4ff]/20 rounded-3xl blur-2xl"
                  initial="hidden"
                  whileInView="visible"
                />
                <img
                  src="https://images.unsplash.com/photo-1550684838-f33eab9761b0?w=1000&q=80"
                  alt="Tech workspace"
                  className="relative z-10 rounded-3xl border border-[#ffffff]/10 shadow-2xl object-cover w-full h-full object-center"
                  loading="lazy"
                />
              </motion.div>
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                className="space-y-8"
              >
                <h2 className="text-3xl font-bold mb-4">I'm Devashi</h2>
                <p className="text-[#8b8c8f] leading-relaxed text-lg mb-6">
                  I'm Ashraf Abdul Razak, known as Devashi. Founder of Bashy
                  Limited — a solo operation where I build everything myself.
                </p>
                <p className="text-[#8b8c8f] leading-relaxed text-lg mb-6">
                  I create mobile apps, desktop apps, fine-tune AI models, and
                  build scalable software systems. My goal: help small
                  businesses and startups get online fast without breaking the
                  bank.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {['Mobile Apps', 'Desktop Apps', 'AI Fine-tuning', 'Automation'].map(
                    (skill, i) => (
                      <motion.div
                        key={i}
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        className="p-4 rounded-xl border border-[#ffffff]/10 bg-[#141415]/50"
                      >
                        <div className="text-[#00d4ff] font-semibold mb-1">{skill}</div>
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
        <section id="services" className="section-padding bg-[#141415]/30 border-y border-[#ffffff]/5">
          <div className="container-max">
            <div className="text-center mb-16">
              <motion.h2
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                className="text-3xl font-bold mb-4"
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
              className="grid md:grid-cols-3 gap-6"
            >
              {SERVICE_CARDS.map((service, i) => (
                <motion.div
                  key={service.title}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  className="p-8 rounded-2xl border border-[#ffffff]/10 bg-[#141415]/50 hover:border-[#00d4ff]/50 transition-all group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 rounded-lg bg-[#00d4ff]/10 flex items-center justify-center text-[#00d4ff] mb-6 group-hover:bg-[#00d4ff] group-hover:text-[#050506]"
                  >
                    <service.icon size={24} />
                  </motion.div>
                  <h3 className="font-bold text-lg mb-3">{service.title}</h3>
                  <p className="text-[#8b8c8f] text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section-padding">
          <div className="container-max">
            <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <motion.h2
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  className="text-3xl font-bold mb-2"
                >
                  Selected work
                </motion.h2>
                <motion.p
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  className="text-[#8b8c8f]"
                >
                  24 projects planned for 2026. These are the ones in motion.
                </motion.p>
              </div>
              <motion.a
                href="#contact"
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                className="accent-btn"
              >
                Hire Me →
              </motion.a>
            </div>
            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {PROJECTS.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  className="group relative rounded-2xl overflow-hidden border border-[#ffffff]/10 bg-[#141415]/50 hover:border-[#00d4ff]/50 transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#00d4ff] flex items-center justify-center text-[#050506] text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      {project.status.charAt(0)}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg">{project.title}</h3>
                      <span className={`text-xs font-bold px-2 py-1 rounded border ${project.color}`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="text-[#8b8c8f] text-sm mb-4 line-clamp-2">
                      {project.desc}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#8b8c8f]">Case study →</span>
                      <Link size={18} className="text-[#00d4ff] hover:text-[#00d4ff]Dark" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              className="text-center mt-12"
            >
              <p className="text-[#8b8c8f] text-sm">
                {'24 projects total — ' + (PROJECTS.length)} shown here. The rest are in development.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="section-padding bg-[#141415]/30">
          <div className="container-max">
            <div className="text-center mb-16">
              <motion.h2 variants={itemVariants} initial="hidden" whileInView="visible" className="text-3xl font-bold mb-4">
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
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  className={`p-8 rounded-2xl border ${plan.highlight ? 'border-[#00d4ff] bg-[#00d4ff]/5' : 'border-[#ffffff]/10 bg-[#141415]/50'} relative`}
                >
                  {plan.highlight && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#00d4ff] text-[#050506] text-xs font-bold px-3 py-1 rounded-full">
                      Most popular
                    </div>
                  )}
                  <h3 className="font-bold text-xl mb-2">{plan.name}</h3>
                  <div className="text-2xl font-bold mb-4">{plan.price}</div>
                  <p className="text-[#8b8c8f] text-sm mb-6">{plan.desc}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[#8b8c8f]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.highlight
                      ? 'bg-[#00d4ff] text-[#050506] hover:bg-[#00d4ff]Dark'
                      : 'glass-btn hover:bg-[#141415]/100'
                  }`}>
                    Get started
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding">
          <div className="container-max">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                variants={containerVariants}
                className="space-y-8"
              >
                <h2 className="text-3xl font-bold">Let's build something.</h2>
                <p className="text-[#8b8c8f] text-lg max-w-lg">
                  I'm open to client work — websites, mobile apps, AI
      integrations, and automation. Basic projects start at $400.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#00d4ff] mt-0.5" />
                    <div>
                      <div className="font-semibold">meforbello@gmail.com</div>
                      <div className="text-sm text-[#8b8c8f]">Send me a message</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Link className="w-5 h-5 text-[#00d4ff] mt-0.5" />
                    <div>
                      <div className="font-semibold">github.com/devashi</div>
                      <div className="text-sm text-[#8b8c8f]">View my code</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <DollarSign className="w-5 h-5 text-[#00d4ff] mt-0.5" />
                    <div>
                      <div className="font-semibold">$400–$500 per project</div>
                      <div className="text-sm text-[#8b8c8f]">Basic site + mobile app</div>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                className="p-8 rounded-2xl border border-[#ffffff]/10 bg-[#141415]/50"
              >
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Name"
                      className="w-full bg-[#0a0a0b] border border-[#ffffff]/10 rounded-xl px-4 py-3 text-[#ffffff] focus:border-[#00d4ff] focus:outline-none transition-all"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full bg-[#0a0a0b] border border-[#ffffff]/10 rounded-xl px-4 py-3 text-[#ffffff] focus:border-[#00d4ff] focus:outline-none transition-all"
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="What are you building?"
                    className="w-full bg-[#0a0a0b] border border-[#ffffff]/10 rounded-xl px-4 py-3 text-[#ffffff] focus:border-[#00d4ff] focus:outline-none transition-all"
                  />
                  <button className="accent-btn w-full">
                    Send Message
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#ffffff]/10 bg-[#0a0a0b] py-12">
          <div className="container-max flex justify-between items-center">
            <p className="text-[#8b8c8f] text-sm">
              '© 2026 Devashi (Ashraf Abdul Razak) — Bashy Limited'
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[#8b8c8f] hover:text-[#ffffff] transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-[#8b8c8f] hover:text-[#ffffff] transition-colors">
                Twitter
              </a>
              <a href="#" className="text-[#8b8c8f] hover:text-[#ffffff] transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

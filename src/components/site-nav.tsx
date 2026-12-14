'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X, Terminal, Sparkles, Layout } from 'lucide-react'
import { useViewMode } from '@/lib/view-mode'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
]

export function SiteNav() {
  const { mode, setMode } = useViewMode()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-colors duration-300 ${
          scrolled || open
            ? 'border-b border-hairline bg-ink/85 backdrop-blur-xl'
            : 'border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="wrap flex h-16 items-center justify-between gap-6"
        >
          <a
            href="#top"
            className="group flex items-center gap-2.5"
            aria-label="Dev-Ashy — back to top"
          >
            <span className="flex size-7 items-center justify-center rounded-md bg-accent text-[13px] font-bold text-ink transition-colors group-hover:bg-paper">
              D
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-paper uppercase">
              Dev-Ashy
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="mr-2 flex items-center rounded-full border border-hairline bg-ink/50 p-1">
              {[
                { id: 'founder', icon: Sparkles },
                { id: 'engineer', icon: Terminal },
                { id: 'designer', icon: Layout },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id as any)}
                  className={`flex size-7 items-center justify-center rounded-full transition-all ${
                    mode === m.id ? 'bg-accent text-ink' : 'text-muted hover:text-paper'
                  }`}
                  aria-label={`Switch to ${m.id} mode`}
                >
                  <m.icon size={14} />
                </button>
              ))}
            </div>
            <a
              href="#contact"
              className="btn btn-accent hidden h-9 px-4 text-[13px] sm:inline-flex"
            >
              Start a project
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex size-9 items-center justify-center rounded-full border border-hairline text-paper transition-colors hover:border-accent/50 md:hidden"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="border-b border-hairline bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="wrap flex flex-col py-4">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-hairline/60 py-3.5 text-base text-paper last:border-none"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn btn-accent mt-4 w-full"
              >
                Start a project
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

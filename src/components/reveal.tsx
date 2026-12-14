'use client'

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  /** Vertical offset in px before the element enters. */
  offset?: number
  /** Maximum time (ms) to wait before forcing visibility as a safety net. */
  fallbackTimeout?: number
}

export function Reveal({
  children,
  className,
  delay = 0,
  offset = 18,
  fallbackTimeout = 2500,
}: RevealProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [forcedVisible, setForcedVisible] = useState(false)

  // Safety net: force visibility after timeout if observer never fires
  useEffect(() => {
    if (reduceMotion) return
    const timer = setTimeout(() => setForcedVisible(true), fallbackTimeout)
    return () => clearTimeout(timer)
  }, [reduceMotion, fallbackTimeout])

  const shouldAnimate = !reduceMotion && (isInView || forcedVisible)

  if (reduceMotion || forcedVisible) {
    // No animation: render children directly, visible by default
    return <div className={className} ref={ref}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={shouldAnimate ? { opacity: 0, y: offset } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

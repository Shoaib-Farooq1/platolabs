'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  /** Seconds to stagger this element behind its neighbours. */
  delay?: number
  /** Distance in px to travel on the way in. */
  y?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'span'
}

/**
 * Scroll-reveal wrapper: fades and slides content up as it enters the viewport,
 * once. Collapses to a plain fade when the visitor prefers reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  as = 'div',
}: RevealProps) {
  const reduceMotion = useReducedMotion()
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.75,
        delay: reduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </Tag>
  )
}

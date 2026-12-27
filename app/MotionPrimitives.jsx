'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1]

export function CurtainText({ lines, className = '', delay = 0.08, immediate = false }) {
  const reduced = useReducedMotion()
  return (
    <>
      {lines.map((line, i) => (
        <span className={`headline-line ${className}`} key={line}>
          <motion.span
            initial={reduced ? false : { y: '115%', rotate: 2 }}
            animate={immediate ? { y: 0, rotate: 0 } : undefined}
            whileInView={!immediate ? { y: 0, rotate: 0 } : undefined}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : delay + i * 0.14, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </>
  )
}

export function ParallaxFrame({ children, className = '', offset = 42 }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [offset, -offset])

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  )
}

export function SectionReveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 34, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduced ? 0 : 0.72, delay: reduced ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
'use client'
import { useRef } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useReducedMotion, useScroll, useTransform } from 'motion/react'

export default function PortraitFeature() {
  const reduced = useReducedMotion()
  const dialog = useRef(null)
  const portrait = useRef(null)
  const { scrollYProgress } = useScroll({ target: portrait, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 22])
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateY = useSpring(x, { stiffness: 160, damping: 22 })
  const rotateX = useSpring(y, { stiffness: 160, damping: 22 })
  function track(event) {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientX - rect.left) / rect.width - .5) * 8)
    y.set(-((event.clientY - rect.top) / rect.height - .5) * 8)
  }
  function reset() { x.set(0); y.set(0) }
  return <>
    <motion.button type="button" ref={portrait} className="portrait-feature" style={{ rotateX, rotateY, "--portrait-x": x, "--portrait-y": y }} onPointerMove={track} onPointerLeave={reset} onBlur={reset} onClick={() => dialog.current?.showModal()} aria-label="Enlarge portrait of Thruptha MP">
      <span className="portrait-light" aria-hidden="true" />
      <motion.span className="portrait-image-layer" style={{ y: drift }}>
        <Image src="/thruptha-client-portrait.png" alt="Thruptha MP" width={400} height={400} sizes="(max-width: 820px) 90vw, 42vw" />
      </motion.span>
      <span className="portrait-caption"><span><small>FOUNDER & COACH</small><strong>Thruptha MP</strong></span><span className="portrait-expand" aria-hidden="true">↗</span></span>
    </motion.button>
    <dialog ref={dialog} className="portrait-dialog" onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}>
      <button type="button" onClick={() => dialog.current.close()} aria-label="Close portrait">×</button>
      <Image src="/thruptha-client-portrait.png" alt="Thruptha MP" width={400} height={400} />
    </dialog>
  </>
}

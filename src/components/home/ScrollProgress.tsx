'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin accent bar across the top that fills as the page scrolls. */
export function ScrollProgress() {
  let { scrollYProgress } = useScroll()
  let scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-accent motion-reduce:hidden"
    />
  )
}

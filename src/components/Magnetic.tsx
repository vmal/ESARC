'use client'

import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'

const PULL = 0.2 // fraction of the cursor offset followed
const MAX = 5 // px

/**
 * Pulls its child a few px toward a mouse cursor and springs back. Mouse
 * only (touch and pen get nothing), off under reduced motion. Moves with
 * transform, so layout, hit area and focus ring are unchanged.
 */
export function Magnetic({ children }: { children: React.ReactNode }) {
  let ref = useRef<HTMLSpanElement>(null)
  let reduce = useReducedMotion()
  let spring = { stiffness: 260, damping: 20, mass: 0.5 }
  let x = useSpring(useMotionValue(0), spring)
  let y = useSpring(useMotionValue(0), spring)
  let clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v))

  return (
    <motion.span
      ref={ref}
      style={{ x, y }}
      className="inline-flex"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return
        let r = ref.current!.getBoundingClientRect()
        x.set(clamp((e.clientX - (r.left + r.width / 2)) * PULL))
        y.set(clamp((e.clientY - (r.top + r.height / 2)) * PULL))
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.span>
  )
}

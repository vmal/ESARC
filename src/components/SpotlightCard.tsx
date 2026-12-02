'use client'

import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'

const MAX_TILT = 4 // degrees
const spring = { stiffness: 220, damping: 22, mass: 0.6 }

/**
 * Card with a soft glow that follows the cursor and a light 3D tilt toward it.
 * Tilt is mouse-only and off under reduced motion; the glow is CSS vars.
 */
export function SpotlightCard({
  className = '',
  glow = 0.22,
  children,
}: {
  className?: string
  /** Peak alpha of the accent glow; use a lower value on light cards. */
  glow?: number
  children: React.ReactNode
}) {
  let ref = useRef<HTMLDivElement>(null)
  let reduce = useReducedMotion()
  let rx = useSpring(useMotionValue(0), spring)
  let ry = useSpring(useMotionValue(0), spring)

  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        let r = ref.current!.getBoundingClientRect()
        let x = e.clientX - r.left
        let y = e.clientY - r.top
        ref.current!.style.setProperty('--x', `${x}px`)
        ref.current!.style.setProperty('--y', `${y}px`)
        if (reduce || e.pointerType !== 'mouse') return
        ry.set((x / r.width - 0.5) * 2 * MAX_TILT)
        rx.set(-(y / r.height - 0.5) * 2 * MAX_TILT)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative overflow-hidden rounded-3xl ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
        style={{
          background: `radial-gradient(280px circle at var(--x,50%) var(--y,50%), rgba(255,90,31,${glow}), transparent 70%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  )
}

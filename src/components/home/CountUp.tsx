'use client'

import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

/**
 * Counts a published figure up once when it scrolls into view. The server
 * HTML, no-JS and reduced motion all show the final value.
 */
export function CountUp({ value }: { value: string }) {
  let ref = useRef<HTMLSpanElement>(null)
  let reduce = useReducedMotion()
  let inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  let m = /^([^\d]*)(\d+)(.*)$/.exec(value)

  useEffect(() => {
    let el = ref.current
    if (!el || !m || reduce) return
    let [, pre, num, post] = m
    if (!inView) {
      el.textContent = `${pre}0${post}`
      return
    }
    let c = animate(0, Number(num), {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el!.textContent = `${pre}${Math.round(v)}${post}`),
      onComplete: () => (el!.textContent = value),
    })
    return () => {
      c.stop()
      el!.textContent = value
    }
  }, [inView, reduce, value]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  )
}

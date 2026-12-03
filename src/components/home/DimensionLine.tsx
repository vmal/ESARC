'use client'

import { useEffect, useRef } from 'react'

/**
 * Drawing-set dimension line (end ticks plus a rule) that draws in once when
 * its sheet enters view. Static in the server HTML, with no JS, and under
 * reduced motion. See .dim-* in base.css.
 */
export function DimensionLine() {
  let ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    let el = ref.current
    if (
      !el ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window) ||
      el.getBoundingClientRect().top < window.innerHeight
    ) {
      return
    }
    el.dataset.dim = 'hidden'
    let io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.dim = 'shown'
        io.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 32 10"
      className="dim h-2.5 w-8 shrink-0 overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path className="dim-tick" d="M0.6 1v8" />
      <path className="dim-main" d="M0.6 5h30.8" pathLength="1" />
      <path className="dim-tick" d="M31.4 1v8" />
    </svg>
  )
}

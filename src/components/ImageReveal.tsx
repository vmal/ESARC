'use client'

import { useEffect, useRef } from 'react'

/**
 * Clip-path wipe (top to bottom) for images that start below the fold.
 * Server HTML is never clipped: it is armed after mount, only if the box is
 * still off screen, so above-the-fold and LCP images paint at once. Static
 * under reduced motion. See [data-mask] in base.css.
 */
export function ImageReveal({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  let ref = useRef<HTMLDivElement>(null)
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
    el.dataset.mask = 'hidden'
    let io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el!.dataset.mask = 'shown'
        io.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

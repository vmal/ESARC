'use client'

import { Fragment, useEffect, useRef } from 'react'

/**
 * Masked word reveal for headings. The real text stays in the DOM once, as
 * sr-only text; the animated words are aria-hidden. Nothing starts hidden in
 * the server HTML, so no-JS and reduced-motion visitors see plain text.
 *
 * - `immediate` (above the fold): pure CSS keyframes that begin partly visible,
 *   so the text paints (and counts for LCP) on the first frame.
 * - default (below the fold): armed after mount only if the heading is still
 *   off screen, then revealed once by an IntersectionObserver.
 */
export function RevealText({
  text,
  className,
  immediate = false,
}: {
  text: string
  className?: string
  immediate?: boolean
}) {
  let ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let el = ref.current
    if (immediate || !el) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window) ||
      el.getBoundingClientRect().top < window.innerHeight
    ) {
      return
    }
    el.dataset.reveal = 'hidden'
    let io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.reveal = 'shown'
        io.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [immediate])

  let words = text.split(' ')
  return (
    <span
      ref={ref}
      className={[className, immediate && 'reveal-css']
        .filter(Boolean)
        .join(' ')}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="reveal-mask inline-block">
              <span
                className="reveal-inner inline-block"
                style={{ '--d': `${i * 0.05}s` } as React.CSSProperties}
              >
                {w}
              </span>
            </span>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}

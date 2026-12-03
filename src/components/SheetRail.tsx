'use client'

import { useEffect, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'

type Sheet = { id: string; sheet: string; title: string }

/**
 * Slim right-edge rail listing the page's sheets (h2[id][data-sheet] in
 * main). Current sheet from scroll position, thin line fills with scroll.
 * Shown only where it cannot overlap the 80rem content column (>= 1400px).
 */
export function SheetRail() {
  let [sheets, setSheets] = useState<Sheet[]>([])
  let [current, setCurrent] = useState<string | null>(null)
  let [away, setAway] = useState(false)
  // Below 1600px the active chip would sit over content, so it shows briefly
  // on each change (and on hover/focus) instead of staying.
  let [flash, setFlash] = useState(false)
  let { scrollY, scrollYProgress } = useScroll()
  // Stay out of the hero (which has its own title block) until scrolled.
  useMotionValueEvent(scrollY, 'change', (y) => setAway(y > 480))
  let scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    let found = Array.from(
      document.querySelectorAll<HTMLElement>('main h2[id][data-sheet]'),
    )
    setSheets(
      found.map((h) => ({
        id: h.id,
        sheet: h.dataset.sheet!,
        title: (h.querySelector('.sr-only') ?? h).textContent ?? '',
      })),
    )
  }, [])

  // Current = last heading above the 40% line. Computed on scroll (not a
  // thin IO band) so a jump past a heading never skips it.
  useMotionValueEvent(scrollY, 'change', () => {
    let cur: string | null = null
    for (let s of sheets) {
      let el = document.getElementById(s.id)
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4)
        cur = s.id
    }
    setCurrent(cur)
  })

  useEffect(() => {
    if (!current) return
    setFlash(true)
    let t = window.setTimeout(() => setFlash(false), 2200)
    return () => window.clearTimeout(t)
  }, [current])

  if (sheets.length < 2) return null

  let currentIndex = sheets.findIndex((s) => s.id === current)

  return (
    <nav
      aria-label="Page sections"
      className={`fixed right-2 top-1/2 z-30 hidden -translate-y-1/2 transition-opacity duration-300 min-[1400px]:block ${
        away ? 'opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="bg-neutral-950/15 absolute bottom-3.5 right-[4.5px] top-3.5 w-px"
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-3.5 right-[4.5px] top-3.5 w-px origin-top bg-accent motion-reduce:hidden"
        />
        <ol className="relative flex flex-col">
          {sheets.map((s, idx) => {
            let active = s.id === current
            let done = currentIndex > idx
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active ? 'location' : undefined}
                  aria-label={`Sheet ${s.sheet}: ${s.title}`}
                  onClick={(e) => {
                    let el = document.getElementById(s.id)
                    if (!el) return
                    e.preventDefault()
                    let smooth = !window.matchMedia(
                      '(prefers-reduced-motion: reduce)',
                    ).matches
                    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
                    history.pushState(null, '', `#${s.id}`)
                    el.tabIndex = -1
                    el.focus({ preventScroll: true })
                  }}
                  className="group relative flex h-7 w-[10px] items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className={`ring-neutral-950/15 pointer-events-none absolute right-5 whitespace-nowrap rounded-full bg-paper px-3 py-1 font-condensed text-xs font-semibold uppercase tracking-wide text-neutral-950 shadow-sm ring-1 transition-opacity ${
                      active && flash
                        ? 'opacity-100'
                        : `opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                            active ? 'min-[1600px]:opacity-100' : ''
                          }`
                    }`}
                  >
                    Sheet {s.sheet} · {s.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`rounded-full transition-all ${
                      active
                        ? 'h-2.5 w-2.5 bg-accent ring-4 ring-accent/20'
                        : done
                        ? 'h-[7px] w-[7px] bg-accent'
                        : 'h-[7px] w-[7px] border border-neutral-400 bg-paper group-hover:border-neutral-950'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}

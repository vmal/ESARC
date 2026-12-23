'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

const NAMES: Record<string, string> = {
  '': 'Home',
  services: 'Services',
  solutions: 'Solutions',
  insights: 'Insights',
  work: 'Work',
  about: 'About',
  contact: 'Contact',
  book: 'Book',
}

// Frame time (ms) at which the iris starts; fast-forward jumps here.
const IRIS_AT = 945

/**
 * Route change as an "orbit iris": a graphite cover, the planet mark rising
 * in the centre and spinning, a drawing-set sequence drafting around it
 * (orbit track, crosshair, registration brackets, ticks, "Sheet / <route>"),
 * then the planet seals to a ring that opens into a circular hole growing past
 * the corners. ~1.35 s, CSS only (see .iris-* in base.css), no per-frame React
 * state. The new route is already rendered underneath, so navigation is never
 * delayed. Any key press or pointer down fast-forwards to the iris.
 *
 * Skipped on first load (and for ~1.2 s after it, so it never stacks with
 * DrawingFrame), for hash-only changes (pathname unchanged) and for reduced
 * motion. Mounted client-side only, aria-hidden, pointer-events none. Also
 * moves focus to <main> after a client navigation, because the layout remounts
 * per route and would otherwise drop focus to <body>.
 */
export function SheetChange() {
  let pathname = usePathname()
  let [prev, setPrev] = useState(pathname)
  let [run, setRun] = useState(0)
  let first = useRef(true)
  let root = useRef<HTMLDivElement>(null)

  // Render-phase state update: the cover is in the same commit as the new
  // route, so the new page never paints uncovered.
  if (prev !== pathname) {
    setPrev(pathname)
    if (
      performance.now() > 1200 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setRun((n) => n + 1)
    }
  }

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!window.location.hash) {
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname])

  useEffect(() => {
    if (!run) return
    let t = window.setTimeout(() => setRun(0), 1800) // safety net
    let ff = (e: Event) => {
      if ((e as KeyboardEvent).repeat) return
      root.current?.getAnimations({ subtree: true }).forEach((a) => {
        if (Number(a.currentTime) < IRIS_AT) a.currentTime = IRIS_AT
      })
    }
    // keydown, not keyup: the Enter that started navigation is still held.
    document.addEventListener('keydown', ff, true)
    document.addEventListener('pointerdown', ff, true)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', ff, true)
      document.removeEventListener('pointerdown', ff, true)
    }
  }, [run])

  if (!run) return null

  let name = NAMES[pathname.split('/')[1] ?? '']
  let R = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight) / 2) + 4

  return (
    <div
      key={run}
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[85]"
      style={{ '--R': `${R}px`, '--s0': 44 / R } as React.CSSProperties}
    >
      <div
        className="iris-cover absolute inset-0 bg-[#1A1D29]"
        onAnimationEnd={(e) =>
          e.target === e.currentTarget &&
          e.animationName === 'iris-open' &&
          setRun(0)
        }
      >
        <Stage />
        {name ? (
          <p className="iris-label absolute inset-x-0 top-1/2 mt-[108px] text-center font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-[#F4F1EA]/60 sm:text-[13px]">
            Sheet <span className="text-[#FF5A1F]">/ {name}</span>
          </p>
        ) : null}
      </div>
      <svg
        className="iris-ring absolute left-1/2 top-1/2 overflow-visible"
        width={2 * R}
        height={2 * R}
        style={{ marginLeft: -R, marginTop: -R }}
      >
        <circle
          cx={R}
          cy={R}
          r={R}
          fill="none"
          stroke="#FF5A1F"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}

// Satellite: x and y sines a quarter turn apart trace the ring ellipse.
const SAT = (
  <g className="iris-ox">
    <circle className="iris-oy" cx="50" cy="50" r="3.5" fill="#F4F1EA" />
  </g>
)

// 260 px drafting stage, centred. Planet mark is 88 px inside it.
function Stage() {
  return (
    <svg
      viewBox="0 0 260 260"
      width="260"
      height="260"
      className="absolute left-1/2 top-1/2 -ml-[130px] -mt-[130px] overflow-visible"
    >
      <defs>
        <radialGradient id="iris-g" cx="34%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FF9B70" />
          <stop offset="0.55" stopColor="#C93C0A" />
          <stop offset="1" stopColor="#6E1F04" />
        </radialGradient>
        <radialGradient id="iris-h">
          <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="iris-sphere">
          <circle cx="50" cy="50" r="21" />
        </clipPath>
        <clipPath id="iris-front">
          <rect x="-20" y="50" width="140" height="60" />
        </clipPath>
        <clipPath id="iris-back">
          <rect x="-20" y="-10" width="140" height="60" />
        </clipPath>
      </defs>
      {/* Drawing set: track, crosshair, brackets, ticks. */}
      <g fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <circle
          className="iris-draw"
          cx="130"
          cy="130"
          r="78"
          pathLength="1"
          stroke="#FF5A1F"
          strokeOpacity="0.7"
          style={{ animationDelay: '0.3s' }}
        />
        <path
          className="iris-draw"
          d="M130 28V232M28 130H232"
          pathLength="1"
          stroke="#F4F1EA"
          strokeOpacity="0.28"
          style={{ animationDelay: '0.36s' }}
        />
        <g
          className="iris-fade"
          stroke="#F4F1EA"
          strokeOpacity="0.8"
          style={{ animationDelay: '0.5s' }}
        >
          <path d="M72 84V72H84M176 72H188V84M188 176V188H176M84 188H72V176" />
        </g>
        <circle
          className="iris-ticks"
          cx="130"
          cy="130"
          r="86"
          stroke="#F4F1EA"
          strokeOpacity="0.55"
          strokeWidth="5"
          strokeDasharray="1 10.27"
          style={{ animationDelay: '0.55s' }}
        />
      </g>
      <g className="iris-planet">
        <g transform="translate(86 86) scale(0.88)">
          <g className="iris-tilt" fill="none" strokeWidth="1.5">
            <g clipPath="url(#iris-back)">
              <ellipse
                cx="50"
                cy="50"
                rx="44"
                ry="13"
                stroke="#F4F1EA"
                strokeOpacity="0.4"
              />
              {SAT}
            </g>
            <circle cx="50" cy="50" r="21" fill="url(#iris-g)" stroke="none" />
            <g clipPath="url(#iris-sphere)">
              <circle
                className="iris-shine"
                cx="50"
                cy="50"
                r="12"
                fill="url(#iris-h)"
                stroke="none"
              />
            </g>
            <g clipPath="url(#iris-front)">
              <ellipse
                cx="50"
                cy="50"
                rx="44"
                ry="13"
                stroke="#F4F1EA"
                strokeOpacity="0.85"
              />
              {SAT}
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

'use client'

import { useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'

/** Engineering-drawing title block: real facts about the studio, in a ruled table. */
const rows: Array<[string, string]> = [
  ['Studio', 'ESARC'],
  ['Location', 'Vancouver, BC'],
  ['Discipline', 'Software · Robotics · AI · Data'],
  ['Method', 'Agent-drafted, partner-reviewed'],
]

/**
 * Status follows the page: Draft, In review, Shipped. The server HTML (and
 * reduced motion) keeps the static "Shipping"; the scroll-driven labels
 * crossfade in place, so nothing shifts.
 */
function Status() {
  let reduce = useReducedMotion()
  let { scrollYProgress: p } = useScroll()
  let live = useMotionValue(0)
  useEffect(() => {
    if (!reduce) live.set(1)
  }, [reduce, live])
  let still = useTransform(live, (v) => 1 - v)
  let o = [
    useTransform([p, live], ([v, l]: number[]) => (v < 0.2 ? l : 0)),
    useTransform([p, live], ([v, l]: number[]) =>
      v >= 0.2 && v < 0.85 ? l : 0,
    ),
    useTransform([p, live], ([v, l]: number[]) => (v >= 0.85 ? l : 0)),
  ]
  return (
    <div className="flex justify-between gap-6 py-2">
      <dt className="font-condensed font-semibold uppercase tracking-wide text-neutral-500">
        Status
      </dt>
      <dd className="grid text-right font-semibold text-neutral-950">
        <motion.span
          data-stack
          style={{ opacity: still }}
          className="col-start-1 row-start-1"
        >
          Shipping
        </motion.span>
        {['Draft', 'In review', 'Shipped'].map((t, i) => (
          <motion.span
            key={t}
            data-stack
            style={{ opacity: o[i] }}
            className="col-start-1 row-start-1"
          >
            {t}
          </motion.span>
        ))}
      </dd>
    </div>
  )
}

export function TitleBlock({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`ring-neutral-950/15 relative rounded-2xl bg-white/70 p-1 ring-1 ${className}`}
    >
      <span className="absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-accent" />
      <span className="absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-accent" />
      <dl className="divide-y divide-neutral-950/10 px-4 py-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-6 py-2">
            <dt className="font-condensed font-semibold uppercase tracking-wide text-neutral-500">
              {k}
            </dt>
            <dd className="text-right font-semibold text-neutral-950">{v}</dd>
          </div>
        ))}
        <Status />
      </dl>
      <p className="border-t border-neutral-950/10 px-4 py-2 font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
        Sheet 01 / Rev. 2026-11
      </p>
    </div>
  )
}

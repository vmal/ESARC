'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'

import { Button } from '@/components/Button'

type Rec = { name: string; duration: string; price: string; why: string }

const what = [
  'A software product (web or mobile)',
  'Robotics or IoT software',
  'An AI agent or voice agent',
  'A data platform or search over our data',
]
const stages = [
  { label: 'Just an idea', id: 'discovery' },
  { label: 'I have a spec and need a first version', id: 'mvp-sprint' },
  {
    label: 'I have a product and need one feature or workflow',
    id: 'pilot-sprint',
  },
  { label: 'I need ongoing engineering', id: 'build-partner' },
]

/**
 * Two questions, then one of the real engagements. Prices come from
 * src/config/pricing.ts via the server wrapper. No numbers are invented here.
 */
export function ScoperClient({
  recs,
  bookingUrl,
  bookingLabel,
}: {
  recs: Record<string, Rec>
  bookingUrl: string
  bookingLabel: string
}) {
  let [choice, setChoice] = useState<string>()
  let [stage, setStage] = useState<string>()
  let rec = stage ? recs[stage] : undefined
  let step = !choice ? 0 : !rec ? 1 : 2
  let panel = useRef<HTMLDivElement>(null)
  // After a user action, move focus to the new step's heading once it has
  // animated in, so keyboard and screen-reader users aren't dropped on <body>.
  let focusNext = useRef(false)

  return (
    <div className="mt-10 rounded-[2rem] bg-white p-6 shadow-xl shadow-neutral-950/5 ring-1 ring-neutral-950/5 sm:p-10">
      <p className="font-condensed text-sm font-semibold text-accent">
        Step {step + 1} of 3
      </p>
      <p role="status" aria-live="polite" className="sr-only">
        Step {step + 1} of 3
      </p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          ref={panel}
          onAnimationComplete={(definition) => {
            // Only the enter animation (opacity 1) counts, not the old step's exit.
            if (
              typeof definition !== 'object' ||
              (definition as { opacity?: number }).opacity !== 1
            )
              return
            if (!focusNext.current) return
            focusNext.current = false
            panel.current
              ?.querySelector<HTMLElement>('[data-step-heading]')
              ?.focus()
          }}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
        >
          {step === 0 && (
            <Question title="What do you want to build?">
              {what.map((w) => (
                <Option
                  key={w}
                  onClick={() => {
                    focusNext.current = true
                    setChoice(w)
                  }}
                >
                  {w}
                </Option>
              ))}
            </Question>
          )}
          {step === 1 && (
            <Question title="Where are you today?">
              {stages.map((s) => (
                <Option
                  key={s.id}
                  onClick={() => {
                    focusNext.current = true
                    setStage(s.id)
                  }}
                >
                  {s.label}
                </Option>
              ))}
            </Question>
          )}
          {step === 2 && rec && (
            <div className="mt-4">
              <h3
                tabIndex={-1}
                data-step-heading
                className="font-display text-3xl font-semibold text-neutral-950 focus:outline-none"
              >
                {rec.name}
              </h3>
              <p className="mt-2 text-lg text-neutral-700">
                {rec.duration} · {rec.price}
              </p>
              <p className="mt-4 max-w-2xl text-neutral-600">
                For “{choice?.toLowerCase()}”: {rec.why}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={bookingUrl}>{bookingLabel}</Button>
                <Link
                  href="/contact"
                  className="min-h-11 inline-flex items-center text-sm font-semibold underline underline-offset-4"
                >
                  Or send us a note
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    focusNext.current = true
                    setChoice(undefined)
                    setStage(undefined)
                  }}
                  className="min-h-11 inline-flex items-center text-sm font-semibold text-neutral-600 underline underline-offset-4"
                >
                  Start over
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function Question({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="mt-4">
      <h3
        tabIndex={-1}
        data-step-heading
        className="font-display text-2xl font-semibold text-neutral-950 focus:outline-none"
      >
        {title}
      </h3>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">{children}</div>
    </div>
  )
}

function Option(props: React.ComponentPropsWithoutRef<'button'>) {
  return (
    <button
      type="button"
      {...props}
      className="border-neutral-950/15 min-h-14 rounded-2xl border px-5 py-4 text-left text-base font-semibold text-neutral-950 transition hover:-translate-y-0.5 hover:bg-accent hover:text-white"
    />
  )
}

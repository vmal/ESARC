'use client'

import { useEffect, useRef } from 'react'
import {
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Planet, STORY, useRamp } from '@/components/home/Planet'
import { SectionHeader } from '@/components/home/SectionHeader'
import { GridTexture } from '@/components/home/Texture'

const disciplines = [
  'Software',
  'Mobile',
  'Robotics and IoT',
  'AI agents',
  'Data',
]

const steps = [
  {
    name: 'Draft',
    // Static planet progress for the stacked (below lg) layout.
    at: 0.2,
    body: 'Agents draft code, tests and checks in parallel, so a partner has real work to read instead of a status deck.',
    points: [
      'Agents draft, test and check',
      'Claude, GPT and open-weight models',
      'Pull requests and short written notes',
      'Evals, tracing and spending limits on AI features',
    ],
  },
  {
    name: 'Build',
    at: 0.62,
    body: 'One team builds across the stack, from the app to the device to the model.',
    points: [
      'Software: web and mobile, React Native, Android and iOS',
      'Robotics and IoT: device telemetry, remote control, fleet monitoring',
      'AI agents: voice agents with Vapi and ElevenLabs',
      'Data: RAG search with citations, and data platforms',
    ],
  },
  {
    name: 'Review',
    at: 0.78,
    body: 'A senior partner reads every diff and owns the call.',
    points: [
      'Every diff read before it ships',
      'Evals catch a model change that would quietly break things',
      'Tracing shows what the system actually did',
      'Spending limits keep AI costs in bounds',
    ],
  },
  {
    name: 'Ship',
    at: 1,
    body: 'A staging demo every week; code, evals and a runbook in your repo.',
    points: [
      'Weekly staging demos',
      'Code, evals and a runbook handed off in your repo',
      'A 4-week pilot or a 6-week MVP',
      'Take it in-house, or keep us on monthly',
    ],
  },
]

const spec: Array<[string, string]> = [
  ['Method', 'Agent-drafted, partner-reviewed'],
  ['Review', 'Every diff, by a senior partner'],
  ['Delivery', 'Weekly staging demos'],
  ['Handoff', 'Code, evals and a runbook'],
]

/** Spec readout in the title-block style (ruled table, registration corners). */
function SpecReadout({ className = '' }: { className?: string }) {
  return (
    <div
      className={`ring-neutral-950/15 relative rounded-2xl bg-white/70 p-1 ring-1 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-accent"
      />
      <dl className="grid grid-cols-1 px-4 py-1 text-sm sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1 xl:grid-cols-2">
        {spec.map(([k, v]) => (
          <div
            key={k}
            className="flex justify-between gap-4 border-b border-neutral-950/10 py-2 last:border-b-0 sm:max-lg:[&:nth-last-child(2)]:border-b-0 xl:[&:nth-last-child(2)]:border-b-0"
          >
            <dt className="font-condensed font-semibold uppercase tracking-wide text-neutral-500">
              {k}
            </dt>
            <dd className="text-right font-semibold text-neutral-950">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

const chips = ['Draft', 'Building', 'In review', 'Shipped']
const [c1, c2, c3] = STORY.chips

/** Status chip: four stacked labels crossfading with progress (no React state). */
function Chip({ p }: { p: MotionValue<number> }) {
  let o = [
    useTransform(p, [c1 - 0.012, c1], [1, 0]),
    useTransform(p, [c1 - 0.012, c1, c2 - 0.012, c2], [0, 1, 1, 0]),
    useTransform(p, [c2 - 0.012, c2, c3 - 0.012, c3], [0, 1, 1, 0]),
    useTransform(p, [c3 - 0.012, c3], [0, 1]),
  ]
  let tone = [
    'border-dashed border-neutral-500 text-neutral-600',
    'border-neutral-950 text-neutral-950',
    'border-redline text-redline',
    'border-accent bg-accent text-white',
  ]
  return (
    <div
      aria-hidden="true"
      className="inline-grid font-condensed text-sm font-semibold uppercase tracking-wide"
    >
      {chips.map((c, i) => (
        <motion.span
          key={c}
          data-stack
          style={{ opacity: o[i] }}
          className={`col-start-1 row-start-1 flex items-center gap-2 rounded-full border px-4 py-1.5 ${tone[i]}`}
        >
          {i === 3 ? (
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
              <path
                d="M2 6.5l2.5 2.5L10 3"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <span className="h-2 w-2 rounded-full bg-current" />
          )}
          {c}
        </motion.span>
      ))}
    </div>
  )
}

function StepPlanet({ at }: { at: number }) {
  let p = useMotionValue(at)
  return <Planet story={{ progress: p }} className="w-44 sm:w-48" />
}

function StepRule({ p, from }: { p: MotionValue<number>; from: number }) {
  let scaleX = useRamp(p, from - 0.05, from)
  return (
    <motion.span
      aria-hidden="true"
      style={{ scaleX }}
      className="h-px w-12 origin-left bg-accent"
    />
  )
}

/**
 * Scroll-driven build story. Below lg: a plain stack of four steps, each with
 * a small static planet. lg+: the planet is pinned (sticky) and driven by the
 * section's scroll progress while the steps scroll natively on the right.
 * Reduced motion / no JS: progress stays at 1 (finished planet), no motion.
 */
export function BuildStory() {
  let reduce = useReducedMotion()
  let wrap = useRef<HTMLDivElement>(null)
  let source = useMotionValue(1)
  let p = useSpring(source, { stiffness: 140, damping: 30, mass: 0.5 })
  let { scrollYProgress } = useScroll({
    target: wrap,
    offset: ['start 70%', 'end end'],
  })

  useEffect(() => {
    if (reduce) return
    let set = (v: number) => source.set(v)
    p.jump(scrollYProgress.get())
    set(scrollYProgress.get())
    return scrollYProgress.on('change', set)
  }, [reduce, scrollYProgress, source, p])

  return (
    <section className="relative mt-24 sm:mt-32 lg:mt-40">
      <GridTexture />
      <Container>
        <FadeIn>
          <SectionHeader title="From draft to shipped" sheet="03" />
        </FadeIn>
        <div
          ref={wrap}
          className="relative mt-12 grid grid-cols-1 gap-x-10 lg:mt-16 lg:grid-cols-[1.4fr_1fr] xl:gap-x-16"
        >
          <div className="hidden lg:block">
            <div className="sticky top-0 flex h-screen max-h-[56rem] flex-col items-start justify-center gap-5">
              <Chip p={p} />
              <Planet
                className="w-full max-w-[44rem]"
                story={{ progress: p, labels: disciplines }}
              />
              <SpecReadout className="w-full max-w-[44rem]" />
            </div>
          </div>
          <ol className="flex flex-col gap-14 lg:gap-0">
            {steps.map((s, i) => (
              <li
                key={s.name}
                className="flex flex-col items-start gap-6 sm:flex-row sm:items-start sm:gap-10 lg:min-h-[80vh] lg:items-center lg:justify-start"
              >
                <div className="shrink-0 lg:hidden">
                  <StepPlanet at={s.at} />
                </div>
                <div className="max-w-md">
                  <p className="flex items-center gap-3 font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
                    Step 0{i + 1}
                    <StepRule p={p} from={[0.06, c1, c2, c3][i]} />
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-neutral-950">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-lg text-neutral-600">{s.body}</p>
                  <ul className="border-neutral-950/15 mt-4 space-y-2 border-l pl-4 text-base text-neutral-700">
                    {s.points.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <SpecReadout className="mt-14 lg:hidden" />
      </Container>
    </section>
  )
}

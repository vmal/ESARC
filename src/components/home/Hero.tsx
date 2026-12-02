'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Planet } from '@/components/home/Planet'
import { TitleBlock } from '@/components/home/TitleBlock'
import { siteConfig } from '@/config/site'

const disciplines = ['software', 'AI', 'robotics']
const lead = ['We', 'engineer']
const tail = ['that', 'ships', 'to', 'production.']

const ease = [0.22, 1, 0.36, 1] as const

export function HomeHero() {
  let reduce = useReducedMotion()
  let [index, setIndex] = useState(0)
  // WCAG 2.2.2: the rotating word moves for under 5 seconds, then settles.
  let [engaged, setEngaged] = useState(false)

  // Cursor spotlight: a soft accent glow that follows the pointer.
  let mx = useMotionValue(50)
  let my = useMotionValue(40)
  let spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, rgba(255,90,31,0.07), transparent 70%)`

  // Parallax: headline drifts up slower than the page as you scroll.
  let { scrollY } = useScroll()
  let y = useSpring(useTransform(scrollY, [0, 600], [0, reduce ? 0 : -60]), {
    stiffness: 120,
    damping: 30,
  })

  useEffect(() => {
    if (reduce || engaged) return
    // Cycle through the disciplines once (about 4 seconds), then stop.
    let steps = 0
    let id = window.setInterval(() => {
      steps += 1
      setIndex((i) => (i + 1) % disciplines.length)
      if (steps >= disciplines.length) window.clearInterval(id)
    }, 1300)
    return () => window.clearInterval(id)
  }, [reduce, engaged])

  // No entrance animation: the headline is painted (and LCP-eligible) at once.
  let word = (text: string) => (
    <span key={text} className="inline-block">
      {text}&nbsp;
    </span>
  )

  return (
    <div
      className="relative mt-12 sm:mt-24 lg:mt-32"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
      onPointerMove={(e) => {
        let r = e.currentTarget.getBoundingClientRect()
        if (reduce) return
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 inset-x-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(rgba(26,29,41,0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'linear-gradient(to bottom, black 20%, transparent 85%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 20%, transparent 85%)',
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 inset-x-0 -z-10"
        style={{ background: spotlight }}
      />
      {/* Capped so the art stays beside the 80rem column on wide screens. */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[90rem] lg:block">
        <Planet className="absolute right-6 top-0 w-[19rem] xl:-top-16 xl:right-10 xl:w-[25rem]" />
        <div className="absolute bottom-2 right-8 hidden w-[22rem] xl:block">
          <TitleBlock />
        </div>
      </div>
      <Container>
        <motion.div style={{ y }}>
          <h1 className="max-w-5xl font-display text-[clamp(2.25rem,6.5vw,5.75rem)] font-semibold leading-[1.02] tracking-tight text-neutral-950 [text-wrap:balance]">
            {/* Full sentence for crawlers and screen readers. */}
            <span className="sr-only">
              We engineer software, AI and robotics that ships to production.
            </span>
            <span aria-hidden="true">
              <span className="reveal-mask reveal-css block">
                <span className="reveal-inner block">{lead.map(word)}</span>
              </span>
              {/* Every discipline is laid out invisibly in one grid cell, so
                  line 2 keeps the width of the longest word and nothing ever
                  reflows when the word swaps. */}
              <span className="reveal-mask reveal-css block">
                <span
                  className="reveal-inner block"
                  style={{ '--d': '0.07s' } as React.CSSProperties}
                >
                  <span className="relative inline-grid overflow-hidden align-bottom text-accent">
                    {disciplines.map((d) => (
                      <span
                        key={d}
                        className="invisible col-start-1 row-start-1"
                      >
                        {d}&nbsp;
                      </span>
                    ))}
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={disciplines[index]}
                        className="col-start-1 row-start-1"
                        initial={reduce ? false : { y: '110%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '-110%' }}
                        transition={{ duration: 0.5, ease }}
                      >
                        {disciplines[index]}&nbsp;
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  {tail.slice(0, 2).map(word)}
                </span>
              </span>
              <span className="reveal-mask reveal-css block">
                <span
                  className="reveal-inner block"
                  style={{ '--d': '0.14s' } as React.CSSProperties}
                >
                  {tail.slice(2).map(word)}
                </span>
              </span>
            </span>
          </h1>

          <motion.div
            className="mt-8 max-w-2xl lg:mt-12"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.7 }}
          >
            <p className="mb-4 font-display text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
              We use AI to move fast. Senior engineers make it right.
            </p>
            <p className="text-base text-neutral-700 sm:text-lg lg:text-xl">
              ESARC is a senior engineering studio in Vancouver. We build
              software products, AI systems and robotics for startups and small
              teams across North America. Agents write code in parallel; a
              partner reviews every change before it ships. You get a system you
              can run, not a prototype.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={siteConfig.bookingUrl}>
                {siteConfig.bookingLabel}
              </Button>
              <Link
                href="/work"
                className="min-h-11 inline-flex items-center text-sm font-semibold text-neutral-950 underline decoration-neutral-950/30 underline-offset-4 hover:decoration-neutral-950"
              >
                See our work
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  )
}

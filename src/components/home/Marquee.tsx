'use client'

import { Fragment } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const items = [
  'Web and mobile apps',
  'Robotics software',
  'AI agents',
  'Voice agents',
  'Data platforms',
  'Embedded systems',
  'RAG and search',
  'Evals and monitoring',
]

/**
 * A ticker that moves only while the visitor scrolls (scroll-driven, so it
 * never auto-animates and needs no pause control). The list is doubled so the
 * loop is seamless. Under prefers-reduced-motion it stops and wraps into a
 * static list.
 */
export function Marquee() {
  let { scrollY } = useScroll()
  let x = useTransform(scrollY, (v) => `${-((v * 0.035) % 50)}%`)

  return (
    <div className="relative mt-20 border-y-2 border-neutral-950 sm:mt-28">
      <div aria-hidden="true" className="overflow-hidden py-4">
        <motion.div
          style={{ x }}
          className="flex w-max gap-x-10 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:px-6 motion-reduce:[transform:none!important]"
        >
          {[0, 1].map((copy) => (
            <Fragment key={copy}>
              {items.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className={`flex items-center gap-x-10 whitespace-nowrap font-display text-2xl font-semibold text-neutral-950 sm:text-4xl ${
                    copy === 1 ? 'motion-reduce:hidden' : ''
                  }`}
                >
                  {item}
                  <span className="h-2 w-2 rotate-45 bg-accent" />
                </span>
              ))}
            </Fragment>
          ))}
        </motion.div>
      </div>
      {/* The ticker is decorative (aria-hidden); the same list is below. */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

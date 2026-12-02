'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, motion } from 'framer-motion'

const KEY = 'esarc-frame-seen'

/**
 * "Drawing set" load frame: a sheet border and title block draw in over the
 * page once per browser session (~0.9 s). Never part of server HTML, never
 * blocks (pointer-events none), skipped for reduced motion, bots and repeat
 * visits in the same session.
 */
export function DrawingFrame() {
  let [show, setShow] = useState(false)
  let counter = useRef<HTMLSpanElement>(null)

  // True once this mount has decided to play. React StrictMode runs effects
  // twice in dev; without this the second run would see the "seen" flag set
  // by the first and leave the frame mounted.
  let started = useRef(false)

  useEffect(() => {
    try {
      if (!started.current) {
        if (
          window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
          /bot|crawl|spider|slurp/i.test(navigator.userAgent) ||
          sessionStorage.getItem(KEY)
        ) {
          return
        }
        // Mark it seen straight away: leaving within 0.9 s must not replay it.
        sessionStorage.setItem(KEY, '1')
        started.current = true
      }
    } catch {
      return // storage blocked: skip rather than replay on every page
    }
    setShow(true)
    let t = window.setTimeout(() => setShow(false), 900)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!show) return
    let c = animate(0, 100, {
      duration: 0.6,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (counter.current) {
          counter.current.textContent = String(Math.round(v)).padStart(3, '0')
        }
      },
    })
    return () => c.stop()
  }, [show])

  if (!show) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90]"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 0.9, times: [0, 0.7, 1] }}
    >
      <svg className="size-[calc(100%-1rem)] sm:size-[calc(100%-2rem)] absolute inset-2 sm:inset-4">
        <motion.rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx="12"
          fill="none"
          stroke="#C93C0A"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute bottom-4 right-4 sm:bottom-7 sm:right-7">
        <svg
          width="188"
          height="44"
          className="absolute inset-0 overflow-visible"
        >
          <motion.rect
            x="0.5"
            y="0.5"
            width="187"
            height="43"
            rx="8"
            fill="#F4F1EA"
            stroke="#1A1D29"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="relative flex h-11 w-[188px] items-center justify-between px-3 font-condensed text-xs font-semibold uppercase tracking-wide text-neutral-950">
          <span>
            Sheet 01 <span className="text-accent">/ Loading</span>
          </span>
          <span ref={counter} className="tabular-nums">
            000
          </span>
        </div>
      </div>
    </motion.div>
  )
}

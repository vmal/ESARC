'use client'

import { createContext, useContext } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const FadeInStaggerContext = createContext(false)

const viewport = { once: true, margin: '0px 0px -200px' }

export function FadeIn({
  priority = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof motion.div> & {
  priority?: boolean
}) {
  let shouldReduceMotion = useReducedMotion()
  let isInStaggerGroup = useContext(FadeInStaggerContext)

  if (priority) {
    return <motion.div {...props} />
  }

  return (
    <motion.div
      variants={{
        // Same on server and client (no hydration mismatch); reduced motion
        // gets an instant transition, and base.css shows it at once.
        hidden: { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0 },
      }}
      // Short, firm spring on y with a hair of overshoot; opacity just fades.
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              default: {
                type: 'spring',
                stiffness: 420,
                damping: 26,
                mass: 0.7,
              },
              opacity: { duration: 0.25 },
            }
      }
      {...(isInStaggerGroup
        ? {}
        : {
            initial: 'hidden',
            whileInView: 'visible',
            viewport,
          })}
      {...props}
    />
  )
}

export function FadeInStagger({
  faster = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof motion.div> & { faster?: boolean }) {
  return (
    <FadeInStaggerContext.Provider value={true}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ staggerChildren: faster ? 0.07 : 0.12 }}
        {...props}
      />
    </FadeInStaggerContext.Provider>
  )
}

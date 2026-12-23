'use client'

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Footer } from '@/components/Footer'
import { GridPattern } from '@/components/GridPattern'
import { Logo } from '@/components/Logo'
import { Roll } from '@/components/Roll'
import { SocialMedia } from '@/components/SocialMedia'
import { siteConfig } from '@/config/site'

/** Desktop shows these inline; the mobile menu shows the same items. */
const navItems = [
  { title: 'Work', href: '/work' },
  { title: 'Services', href: '/services' },
  { title: 'Solutions', href: '/solutions' },
  { title: 'About', href: '/about' },
  { title: 'Insights', href: '/insights' },
]

const RootLayoutContext = createContext<{
  logoHovered: boolean
  setLogoHovered: React.Dispatch<React.SetStateAction<boolean>>
} | null>(null)

function XIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="m5.636 4.223 14.142 14.142-1.414 1.414L4.222 5.637z" />
      <path d="M4.222 18.363 18.364 4.22l1.414 1.414L5.636 19.777z" />
    </svg>
  )
}

function MenuIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M2 6h20v2H2zM2 16h20v2H2z" />
    </svg>
  )
}

function Header({
  panelId,
  icon: Icon,
  expanded,
  onToggle,
  toggleRef,
  invert = false,
}: {
  panelId: string
  icon: React.ComponentType<{ className?: string }>
  expanded: boolean
  onToggle: () => void
  toggleRef: React.RefObject<HTMLButtonElement | null>
  invert?: boolean
}) {
  let { logoHovered, setLogoHovered } = useContext(RootLayoutContext)!
  let pathname = usePathname()

  return (
    <Container>
      <div className="flex items-center justify-between">
        <Link
          href="/"
          aria-label="ESARC home"
          className="min-h-11 inline-flex items-center"
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
        >
          <Logo className="h-8 w-auto" invert={invert} filled={logoHovered} />
        </Link>
        <div className="flex items-center gap-x-3 min-[380px]:gap-x-5 sm:gap-x-8">
          <nav aria-label="Main" className="hidden lg:block">
            <ul role="list" className="flex items-center gap-x-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={
                      pathname.startsWith(item.href) ? 'page' : undefined
                    }
                    className={clsx(
                      'min-h-11 inline-flex items-center text-sm font-semibold transition',
                      invert
                        ? 'text-white hover:text-neutral-300'
                        : 'text-neutral-950 hover:text-neutral-600',
                    )}
                  >
                    <Roll>{item.title}</Roll>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            href={siteConfig.bookingUrl}
            invert={invert}
            magnetic
            className="whitespace-nowrap max-[379px]:px-4"
          >
            <span className="min-[380px]:hidden">Book a call</span>
            <span className="max-[379px]:hidden">Book a free call</span>
          </Button>
          <button
            ref={toggleRef}
            type="button"
            onClick={onToggle}
            aria-expanded={expanded ? 'true' : 'false'}
            aria-controls={panelId}
            className={clsx(
              'group -m-1 inline-flex h-11 w-11 items-center justify-center rounded-full transition lg:hidden',
              invert ? 'hover:bg-white/10' : 'hover:bg-neutral-950/10',
            )}
            aria-label="Toggle navigation"
          >
            <Icon
              className={clsx(
                'h-6 w-6',
                invert
                  ? 'fill-white group-hover:fill-neutral-200'
                  : 'fill-neutral-950 group-hover:fill-neutral-700',
              )}
            />
          </button>
        </div>
      </div>
    </Container>
  )
}

function NavigationItem({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  let pathname = usePathname()
  let current = pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className={clsx(
        'min-h-16 flex items-center justify-between rounded-3xl px-6 py-4 transition hover:bg-white/20 sm:px-8 sm:py-6',
        current ? 'bg-white/20' : 'bg-white/[0.07]',
      )}
    >
      {children}
      <span aria-hidden="true" className="text-accent-300">
        &rarr;
      </span>
    </Link>
  )
}

function Navigation() {
  return (
    <nav
      aria-label="Menu"
      className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl"
    >
      <Container>
        <ul role="list" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavigationItem href={item.href}>{item.title}</NavigationItem>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  )
}

function RootLayoutInner({ children }: { children: React.ReactNode }) {
  let panelId = useId()
  let [expanded, setExpanded] = useState(false)
  let openRef = useRef<React.ElementRef<'button'>>(null)
  let closeRef = useRef<React.ElementRef<'button'>>(null)
  let navRef = useRef<React.ElementRef<'div'>>(null)
  let shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest('a')?.href === window.location.href
      ) {
        setExpanded(false)
      }
    }

    window.addEventListener('click', onClick)

    return () => {
      window.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setExpanded(false)
        window.setTimeout(() => openRef.current?.focus({ preventScroll: true }))
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [expanded])

  return (
    <MotionConfig transition={shouldReduceMotion ? { duration: 0 } : undefined}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-neutral-950"
      >
        Skip to content
      </a>
      <header>
        <div
          className="absolute left-0 right-0 top-2 z-40 pt-14"
          aria-hidden={expanded ? 'true' : undefined}
          inert={expanded}
        >
          <Header
            panelId={panelId}
            icon={MenuIcon}
            toggleRef={openRef}
            expanded={expanded}
            onToggle={() => {
              setExpanded((expanded) => !expanded)
              window.setTimeout(
                () => closeRef.current?.focus({ preventScroll: true }),
              )
            }}
          />
        </div>

        <motion.div
          layout
          id={panelId}
          style={{ height: expanded ? 'auto' : '0.5rem' }}
          className="relative z-50 overflow-hidden bg-neutral-950 pt-2"
          aria-hidden={expanded ? undefined : 'true'}
          // React 19 treats inert as a boolean; '' would leave it focusable.
          inert={!expanded}
        >
          <motion.div layout className="bg-neutral-800">
            <div ref={navRef} className="bg-neutral-950 pb-16 pt-14">
              <Header
                invert
                panelId={panelId}
                icon={XIcon}
                toggleRef={closeRef}
                expanded={expanded}
                onToggle={() => {
                  setExpanded((expanded) => !expanded)
                  window.setTimeout(
                    () => openRef.current?.focus({ preventScroll: true }),
                  )
                }}
              />
            </div>
            <div className="bg-neutral-950">
              <Navigation />
            </div>
            <div className="relative bg-neutral-950">
              <Container>
                <div className="grid grid-cols-1 gap-y-10 pb-16 pt-10 sm:grid-cols-2 sm:pt-16">
                  <div>
                    <h2 className="font-display text-base font-semibold text-white">
                      Talk to us
                    </h2>
                    <p className="mt-6 text-base text-neutral-300">
                      A partner reads every message. We reply within one
                      business day.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Button href={siteConfig.bookingUrl} invert>
                        Book a free call
                      </Button>
                      <Link
                        href="/contact"
                        className="min-h-11 inline-flex items-center text-sm font-semibold text-white underline underline-offset-4"
                      >
                        Or send us a note
                      </Link>
                    </div>
                  </div>
                  <div className="sm:border-l sm:border-transparent sm:pl-16">
                    <h2 className="font-display text-base font-semibold text-white">
                      Elsewhere
                    </h2>
                    <SocialMedia className="mt-6" invert />
                  </div>
                </div>
              </Container>
            </div>
          </motion.div>
        </motion.div>
      </header>

      <motion.div
        layout
        style={{ borderTopLeftRadius: 40, borderTopRightRadius: 40 }}
        className="relative flex flex-auto overflow-clip bg-paper pt-14"
        aria-hidden={expanded ? 'true' : undefined}
        inert={expanded}
      >
        <motion.div
          layout
          className="relative isolate flex w-full flex-col pt-9"
        >
          <GridPattern
            className="absolute inset-x-0 -top-14 -z-10 h-[1000px] w-full fill-blueprint/40 stroke-accent-500/[0.08] [mask-image:linear-gradient(to_bottom_left,white_40%,transparent_50%)]"
            yOffset={-96}
            interactive
          />

          <main
            id="main"
            tabIndex={-1}
            className="w-full flex-auto focus:outline-none"
          >
            {children}
          </main>

          <Footer />
        </motion.div>
      </motion.div>
    </MotionConfig>
  )
}

export function RootLayout({ children }: { children: React.ReactNode }) {
  let pathname = usePathname()
  let [logoHovered, setLogoHovered] = useState(false)

  return (
    <RootLayoutContext.Provider value={{ logoHovered, setLogoHovered }}>
      <RootLayoutInner key={pathname}>{children}</RootLayoutInner>
    </RootLayoutContext.Provider>
  )
}

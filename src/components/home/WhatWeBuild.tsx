import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { SectionHeader } from '@/components/home/SectionHeader'
import { RegMarks } from '@/components/home/Texture'
import { SpotlightCard } from '@/components/SpotlightCard'

/** Tiny schematic per offering, drawn as hairlines (decorative). */
const glyphs = [
  // Software: app window with a code bracket pair
  <>
    <rect x="4" y="4" width="56" height="40" rx="4" />
    <path d="M4 14h56" />
    <circle cx="10" cy="9" r="1" />
    <circle cx="15" cy="9" r="1" />
    <path d="M26 24l-6 6 6 6M38 24l6 6-6 6M33 22l-4 16" />
  </>,
  // Robotics and IoT: device node with signal links
  <>
    <rect x="22" y="14" width="20" height="20" rx="3" />
    <path d="M28 14V8M36 14V8M28 34v6M36 34v6M22 24h-8M42 24h8" />
    <circle cx="10" cy="24" r="3" />
    <circle cx="54" cy="24" r="3" />
    <rect x="28" y="20" width="8" height="8" />
  </>,
  // AI agents: voice waveform feeding a node graph
  <>
    <path d="M4 24v0M9 18v12M14 12v24M19 17v14M24 21v6" />
    <path d="M30 24h8M38 24l10-10M38 24l10 10" />
    <circle cx="52" cy="14" r="4" />
    <circle cx="52" cy="34" r="4" />
  </>,
  // RAG, evals, monitoring: document with citation marks and a trace line
  <>
    <path d="M12 4h26l10 10v30H12z" />
    <path d="M38 4v10h10M18 22h20M18 28h14M18 34h20" />
    <path d="M42 30l4 4 8-10" />
  </>,
]

const offerings = [
  {
    href: '/solutions/custom-software-development',
    name: 'Software products, web and mobile',
    detail:
      'Full-stack apps, APIs and data platforms built from zero to production, with weekly staging demos and code you own.',
  },
  {
    href: '/solutions/iot-and-robotics-software',
    name: 'Robotics and embedded software',
    detail:
      'Device and robotics software: firmware-facing services, telemetry, remote control and fleet monitoring, built by engineers with an electrical-engineering background and shipped IoT hardware.',
  },
  {
    href: '/solutions/ai-agents-and-voice-agents',
    name: 'AI agents and voice agents',
    detail:
      'Agents that use your tools to finish real tasks, and voice agents that answer the phone, qualify leads and book appointments.',
  },
  {
    href: '/solutions/rag-and-enterprise-search',
    name: 'Search over your data (RAG), evals and monitoring',
    detail:
      'Cited answers from your own documents, plus tests, tracing and spending limits so a model change can’t quietly break things.',
  },
]

export function WhatWeBuild() {
  return (
    <div
      data-orb="dark"
      className="relative mx-3 mt-24 overflow-hidden rounded-[2.5rem] bg-neutral-950 py-20 sm:mx-6 sm:mt-32 sm:py-28 lg:mt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'linear-gradient(to bottom, black, transparent 60%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 60%)',
        }}
      />
      <RegMarks className="text-white/25" />
      <Container className="relative">
        <FadeIn>
          <SectionHeader title="What we build" sheet="02" invert />
        </FadeIn>
        <FadeInStagger faster className="mt-12">
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {offerings.map((item, i) => (
              <li key={item.name}>
                <FadeIn className="h-full">
                  <SpotlightCard className="h-full border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-accent-300/60">
                    <span className="flex items-start justify-between">
                      <span className="font-condensed text-sm font-semibold text-accent-300">
                        0{i + 1}
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 64 48"
                        className="h-12 w-16 text-accent-300"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {glyphs[i]}
                      </svg>
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white [text-wrap:balance]">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-base text-neutral-300">
                      {item.detail}
                    </p>
                    <Link
                      href={item.href}
                      className="mt-5 inline-block text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                    >
                      Learn more
                      <span className="sr-only"> about {item.name}</span> &rarr;
                    </Link>
                  </SpotlightCard>
                </FadeIn>
              </li>
            ))}
          </ul>
        </FadeInStagger>
        <p className="mt-10 text-base text-neutral-300">
          Also: mobile apps, data platforms and more.{' '}
          <Link
            href="/solutions"
            className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            See all solutions &rarr;
          </Link>
        </p>
      </Container>
    </div>
  )
}

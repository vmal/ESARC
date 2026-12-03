import Link from 'next/link'

import { LogoTile } from '@/components/CompanyLogo'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { Container } from '@/components/Container'
import { SectionHeader } from '@/components/home/SectionHeader'
import { SpotlightCard } from '@/components/SpotlightCard'

type Item = {
  href: string
  client: string
  kind: string
  title: string
  outcome: string
  /** Same vocabulary as the build-story status chip. */
  status: 'Shipped' | 'Building'
  tags: Array<string>
}

/** Only approved figures go here. Don't add a number a client hasn't approved. */
const featured: Array<Item> = [
  {
    href: '/work/stuf-sidney-ai',
    client: 'Stuf Storage',
    kind: 'Voice agent',
    title: 'Sidney, a voice agent that handles sales calls',
    outcome:
      '150+ qualified leads at the industry’s biggest trade show and 90% better conversion of leads into customers.',
    status: 'Shipped',
    tags: ['AI agents', 'OpenAI', 'ElevenLabs', 'AWS'],
  },
  {
    href: '/work/scrubs-co-pilot',
    client: 'Scrubs Co-Pilot',
    kind: 'Clinical documentation',
    title: 'Structured doctor notes from recorded visits',
    outcome: 'Clinicians spent 60% less time finishing their documentation.',
    status: 'Shipped',
    tags: ['RAG', 'Whisper', 'Next.js', 'Azure'],
  },
  {
    href: '/work/wrangle',
    client: 'Wrangle',
    kind: 'Consumer mobile app',
    title: 'A travel app that turns camera-roll photos into guides',
    outcome: 'Built from zero by ESARC: mobile app, API and AI photo pipeline.',
    status: 'Building',
    tags: ['React Native', 'NestJS', 'Python AI worker', 'Supabase'],
  },
]

export function SelectedWork() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeader title="Selected work" sheet="04" />
        <Link
          href="/work"
          className="text-sm font-semibold text-neutral-950 underline decoration-neutral-950/30 underline-offset-4 hover:decoration-neutral-950"
        >
          All work
        </Link>
      </div>
      <FadeInStagger faster className="mt-12">
        <ul className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {featured.map((item, i) => (
            <li
              key={item.href}
              className={i === 2 ? 'md:col-span-2 lg:col-span-1' : undefined}
            >
              <FadeIn className="h-full">
                <SpotlightCard
                  glow={0.1}
                  className="h-full bg-white shadow-sm ring-1 ring-neutral-950/5 transition-shadow duration-300 hover:shadow-xl"
                >
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-3xl p-6 focus-visible:outline-offset-[-4px] sm:p-7"
                  >
                    <span className="flex items-start justify-between gap-4">
                      <LogoTile name={item.client} />
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-0.5 font-condensed text-xs font-semibold uppercase tracking-wide ${
                          item.status === 'Shipped'
                            ? 'border-accent bg-accent text-white'
                            : 'border-neutral-950 text-neutral-950'
                        }`}
                      >
                        {item.status === 'Building' && (
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        )}
                        {item.status}
                      </span>
                    </span>
                    <span className="mt-5 text-sm text-neutral-600">
                      <span className="font-semibold text-neutral-950">
                        {item.client}
                      </span>{' '}
                      · {item.kind}
                    </span>
                    <span className="mt-2 font-display text-2xl font-semibold tracking-tight text-neutral-950 decoration-accent decoration-2 underline-offset-4 [text-wrap:balance] group-hover:underline">
                      {item.title}
                    </span>
                    <span className="mt-4 text-base text-neutral-600">
                      {item.outcome}
                    </span>
                    <span className="mt-5 flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="ring-neutral-950/15 rounded-full px-2.5 py-0.5 font-condensed text-xs font-semibold uppercase tracking-wide text-neutral-700 ring-1"
                        >
                          {t}
                        </span>
                      ))}
                    </span>
                    <span className="mt-auto pt-6 text-sm font-semibold text-neutral-950">
                      Read case study
                      <span className="sr-only"> for {item.client}</span>{' '}
                      <span
                        aria-hidden="true"
                        className="inline-block text-accent transition-transform group-hover:translate-x-1"
                      >
                        &rarr;
                      </span>
                    </span>
                  </Link>
                </SpotlightCard>
              </FadeIn>
            </li>
          ))}
        </ul>
      </FadeInStagger>
    </Container>
  )
}

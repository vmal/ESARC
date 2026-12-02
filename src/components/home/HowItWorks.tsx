import Link from 'next/link'

import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { Container } from '@/components/Container'
import { SectionHeader } from '@/components/home/SectionHeader'
import { DotTexture, RegMarks } from '@/components/home/Texture'
import { findPackage, formatPackagePrice } from '@/config/pricing'

export function HowItWorks({ production }: { production: boolean }) {
  let discovery = findPackage('discovery')
  let discoveryPrice = discovery
    ? formatPackagePrice(discovery.price, { production }).label
    : null

  let steps = [
    {
      title: 'A free 30-minute call',
      time: '30 minutes',
      detail:
        'Tell us what you want to build. We’ll say honestly whether we’re the right team and what a first version could look like.',
    },
    {
      title: 'A discovery week',
      time: '1 week',
      detail: `In one week${
        discoveryPrice ? ` (${discoveryPrice})` : ''
      } we turn your idea into a spec and a fixed quote. The fee is credited to your sprint if you go ahead.`,
    },
    {
      title: 'A build sprint',
      time: '4 or 6 weeks',
      detail:
        'A 4-week pilot or 6-week MVP at a fixed price, with a staging demo every week. Then take it in-house, or keep us on monthly.',
    },
  ]

  return (
    <div className="relative mx-3 mt-24 overflow-hidden rounded-[2.5rem] bg-blueprint py-20 sm:mx-6 sm:mt-32 sm:py-28 lg:mt-40">
      <DotTexture color="rgba(26,29,41,0.10)" />
      <RegMarks className="text-neutral-950/30" />
      <Container className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader title="How to work with us" sheet="06" />
          <Link
            href="/services"
            className="text-sm font-semibold text-neutral-950 underline decoration-neutral-950/30 underline-offset-4 hover:decoration-neutral-950"
          >
            Details and pricing
          </Link>
        </div>
        <FadeInStagger className="mt-12">
          <ol className="grid grid-cols-1 gap-y-10 md:grid-cols-3 md:gap-x-8">
            {steps.map((step, index) => (
              <li key={step.title} className="relative pl-14 md:pl-0 md:pt-14">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-accent font-display text-lg font-semibold tabular-nums text-white ring-4 ring-blueprint"
                >
                  {index + 1}
                </span>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-2.5rem] left-[21px] top-11 w-px border-l border-dashed border-neutral-950/40 md:bottom-auto md:left-12 md:right-[-2rem] md:top-[21px] md:h-px md:w-auto md:border-l-0 md:border-t"
                  />
                )}
                <FadeIn className="h-full rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-neutral-950/5 sm:p-7">
                  <p className="font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
                    Step {index + 1} · {step.time}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-neutral-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base text-neutral-600">
                    {step.detail}
                  </p>
                </FadeIn>
              </li>
            ))}
          </ol>
        </FadeInStagger>
      </Container>
    </div>
  )
}

import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { ScoperClient } from '@/components/home/ScoperClient'
import { SectionHeader } from '@/components/home/SectionHeader'
import { findPackage, formatPackagePrice } from '@/config/pricing'
import { isProductionDeploy, siteConfig } from '@/config/site'

const why: Record<string, string> = {
  discovery:
    'a one-week discovery turns the idea into a spec and a fixed quote, and the fee is credited to your sprint.',
  'mvp-sprint':
    'a fixed-price sprint gets a whole first version live, with a staging demo every week.',
  'pilot-sprint':
    'a fixed-price pilot puts one feature or workflow in front of real users.',
  'build-partner':
    'a monthly retainer keeps senior engineers shipping every week.',
}

function rec(id: string) {
  let pkg = findPackage(id)
  return {
    name: pkg?.name ?? 'Monthly retainer',
    duration: pkg?.duration ?? 'Month to month',
    price: pkg
      ? formatPackagePrice(pkg.price, { production: isProductionDeploy }).label
      : 'From $5K a month',
    why: why[id],
  }
}

export function Scoper() {
  let recs = Object.fromEntries(Object.keys(why).map((id) => [id, rec(id)]))
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <SectionHeader title="Find the right way to start" sheet="07">
          <p>Two questions, and we’ll point you to the engagement that fits.</p>
        </SectionHeader>
        <ScoperClient
          recs={recs}
          bookingUrl={siteConfig.bookingUrl}
          bookingLabel={siteConfig.bookingLabel}
        />
        <Link
          href="/roi"
          className="group mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-blueprint px-6 py-5 ring-1 ring-accent/20 transition hover:bg-accent hover:text-white"
        >
          <span>
            <span className="block font-display text-xl font-semibold">
              Is it worth building? Try the ROI calculator.
            </span>
            <span className="mt-1 block text-sm opacity-80">
              Uses your own numbers, not our prices.
            </span>
          </span>
          <span className="text-sm font-semibold underline underline-offset-4">
            Open the calculator
          </span>
        </Link>
      </FadeIn>
    </Container>
  )
}

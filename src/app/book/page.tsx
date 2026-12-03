import { type Metadata } from 'next'

import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { siteConfig } from '@/config/site'

import { BookingFlow } from './BookingFlow'

const description =
  "Free 30-minute call. Tell us what you want to build and we'll say honestly whether we're the right team. We confirm by email within one business day."

// TURNSTILE_SITE_KEY is a runtime var (wrangler.jsonc), so don't bake it in at build.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Book a free 30-minute call | ESARC',
  description,
  alternates: { canonical: '/book' },
  openGraph: {
    type: 'website',
    url: '/book',
    title: 'Book a free 30-minute call | ESARC',
    description,
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://esarc.dev',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Book a call',
      item: 'https://esarc.dev/book',
    },
  ],
}

export default function BookPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <PageIntro eyebrow="Book a call" title="Book a free 30-minute call.">
        <p>
          Free 30-minute call. Tell us what you want to build and we&rsquo;ll
          say honestly whether we&rsquo;re the right team. We reply within one
          business day.
        </p>
      </PageIntro>

      <Container className="mt-16 sm:mt-24">
        <BookingFlow
          turnstileSiteKey={process.env.TURNSTILE_SITE_KEY}
          serverNow={Date.now()}
        />
        <p className="mt-8 text-sm text-neutral-600">
          Prefer to use Google Calendar?{' '}
          <a
            href={siteConfig.googleCalendarFallbackUrl}
            className="min-h-11 inline-block py-3 font-semibold text-neutral-950 underline underline-offset-4"
          >
            Open our Google Calendar page
          </a>
        </p>
      </Container>
    </>
  )
}

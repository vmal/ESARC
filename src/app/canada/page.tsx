import { type Metadata } from 'next'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { SectionHeader } from '@/components/home/SectionHeader'

const description =
  'ESARC is a senior software, AI and robotics engineering studio in Vancouver working with US and Canadian teams. USD invoicing, Pacific time and a standard MSA.'

export const metadata: Metadata = {
  title: 'Canadian software, AI and robotics engineering for US teams',
  description,
  alternates: { canonical: '/canada' },
  openGraph: {
    type: 'website',
    url: '/canada',
    title:
      'Canadian software, AI and robotics engineering for US teams | ESARC',
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Canadian software, AI and robotics engineering for US teams | ESARC',
    description,
  },
}

const reasons = [
  {
    eyebrow: '01',
    title: 'CAD costs, USD invoice',
    body: 'Our costs are in Canadian dollars and we invoice US clients in USD. It is part of how we can offer fixed prices that make sense for a startup.',
  },
  {
    eyebrow: '02',
    title: 'SR&ED, where it fits',
    body: 'If you are a Canadian taxpayer, some R&D work may be eligible for SR&ED. We are not tax advisers; please confirm with your accountant. We don’t promise a refund amount.',
  },
  {
    eyebrow: '03',
    title: 'Your working hours',
    body: 'We work Pacific time from Vancouver, which overlaps with the working day across North America. Calls and demos happen live, not across a 12-hour gap.',
  },
  {
    eyebrow: '04',
    title: 'Simple to contract',
    body: 'A standard cross-border services agreement. We work under your MSA or NDA, and there is no immigration paperwork.',
  },
]

function Reasons() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <SectionHeader
          title="Why US teams work with us from Canada"
          sheet="01"
        />
      </FadeIn>
      <FadeInStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {reasons.map((r) => (
          <FadeIn key={r.eyebrow} className="h-full">
            <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 sm:p-8">
              <p className="font-condensed text-sm font-semibold text-accent">
                {r.eyebrow}
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-neutral-950">
                {r.title}
              </h3>
              <p className="mt-4 text-base text-neutral-600">{r.body}</p>
            </div>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Container>
  )
}

const details = [
  {
    label: 'Where we are',
    value: 'Vancouver, BC, on Pacific time.',
  },
  {
    label: 'Where our clients are',
    value: 'Across North America. We work remotely.',
  },
  {
    label: 'How we invoice',
    value: 'We invoice US clients in USD.',
  },
  {
    label: 'How we contract',
    value: 'Your MSA or NDA and, where needed, a data-processing agreement.',
  },
  {
    label: 'Where the work runs',
    value: 'Your cloud, your region.',
  },
  {
    label:
      'Where our partners have shipped (some through ESARC, some in earlier roles)',
    value:
      'Meta, Amazon, McGraw Hill, and startups like Stuf Storage and Scrubs Co-Pilot.',
  },
]

function Details() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <SectionHeader title="The practical details" sheet="02" />
      </FadeIn>
      <FadeInStagger className="mt-12">
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((d) => (
            <FadeIn
              key={d.label}
              className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5"
            >
              <dt className="font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
                {d.label}
              </dt>
              <dd className="mt-3 text-base text-neutral-700">{d.value}</dd>
            </FadeIn>
          ))}
        </dl>
      </FadeInStagger>
    </Container>
  )
}

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType:
    'Software, AI and robotics engineering from Canada for US companies',
  name: 'ESARC Canadian engineering studio',
  description: `${description} If you are a Canadian taxpayer, some R&D work may be eligible for SR&ED. We are not tax advisers; please confirm with your accountant. We don’t promise a refund amount.`,
  provider: { '@id': 'https://esarc.dev/#org' },
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Canada' },
  ],
  url: 'https://esarc.dev/canada',
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://esarc.dev/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Canada',
      item: 'https://esarc.dev/canada',
    },
  ],
}

export default function CanadaPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <PageIntro
        eyebrow="Canada"
        title="A Canadian engineering team for US companies."
      >
        <p>
          ESARC is a senior software, AI and robotics engineering studio in
          Vancouver. We work remotely with clients across North America, invoice
          in USD, and keep your working hours.
        </p>
      </PageIntro>

      <Reasons />
      <Details />
      <ContactSection />
    </>
  )
}

import { type Metadata } from 'next'
import Link from 'next/link'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { solutions } from '@/lib/solutions'

const title = 'Software, AI and IoT Solutions | ESARC'
const description =
  'Custom software, mobile apps, IoT and robotics software, AI agents, data platforms and RAG search, built by senior Vancouver engineers on fixed prices.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/solutions' },
  openGraph: { type: 'website', url: '/solutions', title, description },
  twitter: { card: 'summary_large_image', title, description },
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
      name: 'Solutions',
      item: 'https://esarc.dev/solutions',
    },
  ],
}

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: solutions.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: s.name,
    url: `https://esarc.dev/solutions/${s.slug}`,
  })),
}

export default function Solutions() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={itemListJsonLd} />
      <PageIntro eyebrow="Solutions" title="What we build, and how we build it">
        <p>
          Six areas where we do most of our work. Each page covers who it is
          for, our architecture approach, how an engagement runs and what it
          costs.
        </p>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {solutions.map((s, i) => (
            <li key={s.slug}>
              <FadeIn className="h-full">
                <Link
                  href={`/solutions/${s.slug}`}
                  className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0 sm:p-10"
                >
                  <span className="font-condensed text-sm font-semibold text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-neutral-950">
                    {s.name}
                  </h2>
                  <p className="mt-3 text-base text-neutral-600">
                    {s.cardSummary}
                  </p>
                  <span className="mt-6 text-sm font-semibold text-neutral-950">
                    Read more &rarr;
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Container>

      <ContactSection />
    </>
  )
}

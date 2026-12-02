import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { CompanyLogo } from '@/components/CompanyLogo'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { SectionHeader } from '@/components/home/SectionHeader'
import { SpotlightCard } from '@/components/SpotlightCard'
import { partners } from '@/lib/partners'

const description =
  'ESARC is a senior software, AI and robotics engineering studio in Vancouver, led by Vaibhav Malhotra and Bhimesh Chauhan. AI agents write the code in parallel; a partner reviews every change before it ships.'

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'profile',
    url: '/about',
    title:
      'About ESARC | Senior software, AI and robotics engineers in Vancouver',
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'About ESARC | Senior software, AI and robotics engineers in Vancouver',
    description,
  },
}

function Partners() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <SectionHeader title="Who you&rsquo;ll work with" sheet="01" />
      </FadeIn>

      <FadeInStagger className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-2">
        {partners.map((partner) => (
          <FadeIn key={partner.name} className="h-full">
            <article
              id={partner.id}
              className="h-full scroll-mt-32 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 sm:p-8"
            >
              <div className="flex items-start gap-6">
                <Image
                  src={partner.image}
                  alt={`Portrait of ${partner.name}`}
                  width={120}
                  height={120}
                  className="h-24 w-24 flex-none rounded-full object-cover ring-1 ring-neutral-950/10"
                />
                <div>
                  <p className="font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
                    {partner.role}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-neutral-950">
                    {partner.name}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-500">
                    {partner.location}
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-5 text-base text-neutral-700">
                <p className="font-display text-xl font-medium text-neutral-950">
                  {partner.shortBio}
                </p>
                <p>{partner.bio}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {partner.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-semibold text-neutral-950 underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-6">
                <p className="font-condensed text-sm font-semibold uppercase tracking-wide text-neutral-500">
                  Company experience
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {partner.companies.map((company) => (
                    <span
                      key={company}
                      className="rounded-full bg-blueprint px-3 py-1 text-sm font-semibold text-neutral-600"
                    >
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </FadeInStagger>

      <FadeIn className="mt-12">
        <Link
          href="/work"
          className="text-sm font-semibold text-neutral-950 underline-offset-4 hover:underline"
        >
          See our work &rarr;
        </Link>
      </FadeIn>
    </Container>
  )
}

const principles = [
  {
    num: '01',
    title: 'A partner on every project',
    body: 'A senior engineer is on your project from the first call to the handover. Nothing gets passed down to junior staff.',
  },
  {
    num: '02',
    title: 'Agent-built, partner-reviewed',
    body: 'Agents draft, test and check the work quickly. A senior partner sets direction, reads every diff and owns the call, so what ships is reviewed, tested and built to last.',
  },
  {
    num: '03',
    title: 'Working software over slides',
    body: 'You get pull requests and a staging link, not status decks. Every milestone is something you can click.',
  },
  {
    num: '04',
    title: 'Written updates, few meetings',
    body: 'Progress shows up as pull requests, short written notes and staging demos, so your team keeps its day.',
  },
  {
    num: '05',
    title: 'Clean handoff',
    body: 'Code, evals and a runbook live in your repo. When we finish, your team can run it on day one.',
  },
]

function Principles() {
  return (
    <div className="mx-3 mt-24 rounded-[2.5rem] bg-neutral-950 py-20 sm:mx-6 sm:mt-32 sm:py-28 lg:mt-40">
      <Container>
        <FadeIn>
          <SectionHeader
            title="Five rules we don&rsquo;t bend on"
            sheet="02"
            invert
          />
        </FadeIn>
        <FadeInStagger className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <FadeIn key={p.num} className="h-full">
              <SpotlightCard className="h-full border border-white/10 bg-white/[0.04] p-7">
                <p className="font-condensed text-sm font-semibold text-accent-300">
                  {p.num}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-neutral-300">{p.body}</p>
              </SpotlightCard>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </div>
  )
}

const clientLogos = [
  'Meta',
  'Amazon',
  'McGraw Hill',
  'Springhouse',
  'MyMethod',
  'Spicychat',
  'Stuf Storage',
  'Scrubs Co-Pilot',
  'Wrangle',
]

function ClientLogos() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <SectionHeader
          title="Teams our partners have built production systems for"
          sheet="03"
        />
        <p className="mt-6 max-w-2xl text-base text-neutral-600">
          Some of this was client work through ESARC and some was in-house work
          before it.
        </p>
      </FadeIn>
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-950/5 sm:grid-cols-3 sm:gap-x-8 sm:p-8 lg:grid-cols-4">
        {clientLogos.map((name) => (
          <li key={name} className="flex h-16 items-center justify-center">
            <CompanyLogo
              name={name}
              className="[--u:0.8125rem] min-[400px]:[--u:1rem] sm:[--u:1.125rem] lg:[--u:1.375rem]"
            />
          </li>
        ))}
      </ul>
    </Container>
  )
}

const partnersJsonLd = {
  '@context': 'https://schema.org',
  '@graph': partners.map((partner) => ({
    '@type': 'Person',
    '@id': `https://esarc.dev/about#${partner.id}`,
    name: partner.name,
    jobTitle: partner.role,
    url: `https://esarc.dev/about#${partner.id}`,
    image: `https://esarc.dev${partner.image}`,
    worksFor: { '@id': 'https://esarc.dev/#org' },
    homeLocation: {
      '@type': 'Place',
      name: 'Vancouver, British Columbia, Canada',
    },
    sameAs: partner.links.map((link) => link.href),
  })),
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
      name: 'About',
      item: 'https://esarc.dev/about',
    },
  ],
}

export default function About() {
  return (
    <>
      <JsonLd data={partnersJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <PageIntro
        eyebrow="About"
        title="Senior engineers. Agent-built, partner-reviewed."
      >
        <p>
          ESARC is a senior engineering studio in Vancouver, led by partners
          Vaibhav Malhotra and Bhimesh Chauhan. We build software, AI and
          robotics products for startups and small teams across North America.
          AI agents write the code in parallel; a partner reviews every change
          before it ships.
        </p>
      </PageIntro>

      <Partners />
      <Principles />
      <ClientLogos />
      <ContactSection />
    </>
  )
}

import { type Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { SheetRail } from '@/components/SheetRail'
import { SectionHeader } from '@/components/home/SectionHeader'
import { findPackage, formatPackagePrice } from '@/config/pricing'
import { isProductionDeploy, siteConfig } from '@/config/site'
import { loadArticles } from '@/lib/mdx'
import { getSolution, solutions } from '@/lib/solutions'

type Params = { slug: string }

export function generateStaticParams(): Array<Params> {
  return solutions.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  let solution = getSolution((await params).slug)
  if (!solution) return {}
  let url = `/solutions/${solution.slug}`
  return {
    title: { absolute: solution.title },
    description: solution.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: solution.title,
      description: solution.metaDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: solution.title,
      description: solution.metaDescription,
    },
  }
}

function Bullets({ items }: { items: Array<string> }) {
  return (
    <ul className="space-y-3 text-base text-neutral-700">
      {items.map((item) => (
        <li key={item} className="flex gap-x-3">
          <span
            aria-hidden="true"
            className="mt-3 h-1 w-3 flex-none rounded-full bg-accent"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<Params>
}) {
  let solution = getSolution((await params).slug)
  if (!solution) notFound()

  let articles = await loadArticles()
  let relatedArticles = solution.relatedArticles
    .map((slug) => articles.find((a) => a.href === `/insights/${slug}`))
    .filter((a) => a != null)
  let relatedSolutions = solution.relatedSolutions
    .map((slug) => getSolution(slug))
    .filter((s) => s != null)
  let packages = solution.packageIds
    .map((id) => findPackage(id))
    .filter((p) => p != null)

  let url = `https://esarc.dev/solutions/${solution.slug}`

  let serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: solution.name,
    serviceType: solution.serviceType,
    description: solution.metaDescription,
    url,
    provider: { '@id': 'https://esarc.dev/#org' },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Canada' },
    ],
  }

  let breadcrumbJsonLd = {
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
      { '@type': 'ListItem', position: 3, name: solution.name, item: url },
    ],
  }

  let faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: solution.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <>
      <SheetRail />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd} />

      <PageIntro eyebrow={solution.name} title={solution.h1}>
        <p>{solution.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={siteConfig.bookingUrl}>
            {siteConfig.bookingLabel}
          </Button>
          <Link
            href="/services"
            className="text-sm font-semibold text-neutral-950 underline underline-offset-4"
          >
            See services and pricing
          </Link>
        </div>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <FadeIn>
            <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-neutral-950">
                Who it&rsquo;s for
              </h2>
              <div className="mt-6">
                <Bullets items={solution.whoFor} />
              </div>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-neutral-950">
                The problem
              </h2>
              <div className="mt-6 space-y-4 text-base text-neutral-700">
                {solution.problem.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <SectionHeader title="What we build" sheet="01" />
        </FadeIn>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {solution.build.map((item) => (
            <FadeIn key={item.name}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5">
                <h3 className="font-display text-lg font-semibold text-neutral-950">
                  {item.name}
                </h3>
                <p className="mt-3 text-base text-neutral-600">{item.detail}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <SectionHeader title="Our architecture approach" sheet="02" />
        </FadeIn>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {solution.architecture.map((item, i) => (
            <FadeIn key={item.title}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5">
                <p className="font-condensed text-sm font-semibold text-accent">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-neutral-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-base text-neutral-600">{item.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <SectionHeader title="How an engagement runs" sheet="03">
            <p>{solution.engagementNote}</p>
          </SectionHeader>
        </FadeIn>
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map((pkg) => {
            let price = formatPackagePrice(pkg.price, {
              production: isProductionDeploy,
            })
            return (
              <FadeIn key={pkg.id}>
                <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5">
                  <p className="font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
                    {pkg.duration}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-neutral-950">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 font-display text-2xl font-semibold text-neutral-950">
                    {price.label}
                  </p>
                  {price.note && (
                    <p className="mt-1 text-sm text-neutral-500">
                      {price.note}
                    </p>
                  )}
                  <p className="mt-4 text-sm text-neutral-700">{pkg.bestFor}</p>
                </div>
              </FadeIn>
            )
          })}
        </div>
        <p className="mt-8 text-base text-neutral-700">
          <Link
            href="/services"
            className="font-semibold text-neutral-950 underline underline-offset-4"
          >
            See every package on the services page
          </Link>
        </p>
      </Container>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <SectionHeader title="Proof" sheet="04" />
        </FadeIn>
        <FadeIn>
          <div className="mt-12 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 sm:p-10">
            <div className="max-w-3xl space-y-4 text-base text-neutral-700">
              {solution.proof.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              {solution.proof.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-neutral-950 underline underline-offset-4"
                  >
                    {link.label} &rarr;
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </Container>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <SectionHeader title="Common questions" sheet="05" />
        </FadeIn>
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {solution.faq.map((item) => (
            <FadeIn key={item.q}>
              <div className="h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-950/5">
                <h3 className="font-display text-lg font-semibold text-neutral-950">
                  {item.q}
                </h3>
                <p className="mt-3 text-sm text-neutral-600">{item.a}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <FadeIn>
            <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-neutral-950">
                Related field notes
              </h2>
              <ul className="mt-6 space-y-3">
                {relatedArticles.map((a) => (
                  <li key={a.href}>
                    <Link
                      href={a.href}
                      className="text-base font-semibold text-neutral-950 underline underline-offset-4"
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-neutral-950">
                Related solutions
              </h2>
              <ul className="mt-6 space-y-3">
                {relatedSolutions.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/solutions/${s.slug}`}
                      className="text-base font-semibold text-neutral-950 underline underline-offset-4"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Container>

      <ContactSection />
    </>
  )
}

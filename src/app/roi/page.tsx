import { type Metadata } from 'next'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { RoiCalculator } from '@/components/RoiCalculator'
import { workflowPresets } from '@/lib/roi'

const SITE_URL = 'https://esarc.dev'

export const dynamic = 'force-dynamic'

const description =
  'Estimate the yearly value of one AI workflow: hours reclaimed, rework avoided, risk and confidence. The estimate uses your numbers, not our prices.'

export const metadata: Metadata = {
  title: 'AI ROI calculator',
  description,
  alternates: { canonical: '/roi' },
  openGraph: {
    type: 'website',
    url: '/roi',
    title: 'AI ROI calculator | ESARC',
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI ROI calculator | ESARC',
    description,
  },
}

const faq = [
  {
    q: 'How accurate is the ROI calculator?',
    a: 'It is a directional business-case model. Accuracy depends on how well you know current weekly hours, affected headcount, loaded labor cost, rework rate, and realistic automation coverage.',
  },
  {
    q: 'Can I share a calculator scenario with my team?',
    a: 'Yes. The calculator keeps the workflow and assumptions in the URL query string, so a copied link restores the same scenario without a login or stored account state.',
  },
  {
    q: 'Does the estimate include what ESARC charges?',
    a: 'No. The estimate uses your numbers, not our prices. Our prices are on the services page: a $2,500 discovery week, fixed-price sprints and monthly retainers.',
  },
  {
    q: 'When should we talk to ESARC?',
    a: 'Talk to ESARC when the value looks material, the workflow touches real customers or regulated operations, or your team needs evals, observability, and a production rollout plan before building.',
  },
]

const formulas = [
  {
    label: 'Baseline annual workflow hours',
    formula: 'hours per week x people affected x 50 working weeks',
    body: 'This estimates the yearly operating load around the workflow before automation.',
  },
  {
    label: 'Direct time savings',
    formula: 'baseline hours x effective automation coverage',
    body: 'Effective coverage keeps the estimate conservative by reducing target coverage for sensitive, regulated, or frontier-risk workflows.',
  },
  {
    label: 'Rework reduction',
    formula:
      'baseline hours x error/rework rate x workflow reduction assumption',
    body: 'This separates avoided correction loops from direct time savings.',
  },
  {
    label: 'Opportunity cost',
    formula: 'direct time savings x loaded hourly cost',
    body: 'This values reclaimed time using your internal loaded cost, not ESARC rates.',
  },
  {
    label: 'Risk and confidence adjustment',
    formula: 'workflow complexity + risk profile + observable assumptions',
    body: 'Higher-risk workflows reduce effective coverage and confidence while increasing implementation complexity.',
  },
]

function WorkflowTypes() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <h2 className="flex items-center gap-3 font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Workflow coverage
        </h2>
        <p className="mt-4 max-w-3xl font-display text-3xl font-medium tracking-tight text-neutral-950 [text-wrap:balance] sm:text-4xl">
          Model the AI surface you are actually considering.
        </p>
      </FadeIn>
      <FadeInStagger className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workflowPresets.map((workflow) => (
          <FadeIn key={workflow.slug}>
            <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5">
              <h3 className="font-display text-lg font-semibold text-neutral-950">
                {workflow.name}
              </h3>
              <p className="mt-3 text-sm text-neutral-600">
                {workflow.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Container>
  )
}

function FormulaSection() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <h2 className="flex items-center gap-3 font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Transparent math
        </h2>
        <p className="mt-4 max-w-3xl font-display text-3xl font-medium tracking-tight text-neutral-950 [text-wrap:balance] sm:text-4xl">
          The model separates time, rework, opportunity cost, and risk.
        </p>
      </FadeIn>
      <FadeInStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {formulas.map((item) => (
          <FadeIn key={item.label} className="h-full">
            <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5">
              <h3 className="font-display text-lg font-semibold text-neutral-950">
                {item.label}
              </h3>
              <p className="mt-3 font-condensed text-sm font-semibold uppercase tracking-wide text-neutral-500">
                {item.formula}
              </p>
              <p className="mt-3 text-sm text-neutral-600">{item.body}</p>
            </div>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Container>
  )
}

function FAQ() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <h2 className="flex items-center gap-3 font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Calculator FAQ
        </h2>
        <p className="mt-4 max-w-3xl font-display text-3xl font-medium tracking-tight text-neutral-950 [text-wrap:balance] sm:text-4xl">
          What the estimate can and cannot tell you.
        </p>
      </FadeIn>
      <FadeInStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {faq.map((item) => (
          <FadeIn key={item.q} className="h-full">
            <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5">
              <h3 className="font-display text-lg font-semibold text-neutral-950">
                {item.q}
              </h3>
              <p className="mt-3 text-sm text-neutral-600">{item.a}</p>
            </div>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Container>
  )
}

const webApplicationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'ESARC AI ROI Calculator',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: `${SITE_URL}/roi`,
  description,
  provider: { '@id': `${SITE_URL}/#org` },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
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
      item: `${SITE_URL}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'AI ROI Calculator',
      item: `${SITE_URL}/roi`,
    },
  ],
}

export default function RoiPage() {
  return (
    <>
      <JsonLd data={webApplicationJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <PageIntro
        eyebrow="AI ROI calculator"
        title="Put one AI workflow into business-case math."
      >
        <p>
          Estimate the hours reclaimed, rework avoided, complexity and
          confidence for one AI workflow, and the first step that fits. The
          estimate uses your numbers, not our prices.
        </p>
      </PageIntro>

      <Container className="mt-16 sm:mt-20">
        <FadeIn>
          <RoiCalculator />
        </FadeIn>
      </Container>

      <WorkflowTypes />
      <FormulaSection />
      <FAQ />
      <ContactSection />
    </>
  )
}

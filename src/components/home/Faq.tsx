import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { JsonLd } from '@/components/JsonLd'
import { SectionHeader } from '@/components/home/SectionHeader'

/**
 * Plain-answer Q&A. The same text is rendered on the page and published as
 * FAQPage JSON-LD, so search engines and AI assistants can quote it directly.
 * Prices match public/llms.txt and src/config/pricing.ts.
 */
export const faqs = [
  {
    q: 'What does ESARC do?',
    a: 'ESARC is a senior software, AI and robotics engineering studio in Vancouver, Canada. We build software products, device and IoT software, AI agents and voice agents, search over company data (RAG), and evals and monitoring for existing AI, for startups and small teams across North America.',
  },
  {
    q: 'Is ESARC an AI software development agency?',
    a: 'Yes. ESARC is an AI and software development agency run by two senior partners. AI agents draft code and tests and a senior partner reviews what merges, so projects move in weeks and end in a production system you can run.',
  },
  {
    q: 'Does ESARC build robotics or IoT software?',
    a: 'Yes. Partner Bhimesh Chauhan studied electrical engineering and led a platform running hundreds of real-time smart kiosks, with Modbus RS485 hardware integration for telemetry, control and fault handling. Earlier he built remote control and monitoring for aeroponics firmware. We build device-facing services, telemetry, remote control and fleet monitoring.',
  },
  {
    q: 'How much does it cost to work with ESARC?',
    a: 'A free 30-minute call comes first. Then a one-week discovery for $2,500 (credited to your sprint), a fixed-price 4-week pilot sprint at $18K to $24K or a 6-week MVP sprint at $32K to $45K, and an optional monthly retainer from $5K to $19K.',
  },
  {
    q: 'Where is ESARC based and who does it work with?',
    a: 'ESARC is based in Vancouver, BC and works remotely on Pacific time with startups and small teams in the United States and Canada. We invoice in USD. If you are a Canadian taxpayer, some R&D work may be eligible for SR&ED. We are not tax advisers; please confirm with your accountant. We don’t promise a refund amount.',
  },
  {
    q: 'How do I start a project with ESARC?',
    a: 'Book a free 30-minute call at esarc.dev or email vaibhav@esarc.dev. A partner reads every message and replies within one business day.',
  },
]

export function Faq() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <FadeIn>
        <SectionHeader title="Common questions" sheet="09" />
      </FadeIn>
      <div className="mt-12 max-w-3xl space-y-3">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-2xl bg-white px-6 py-5 shadow-sm ring-1 ring-neutral-950/5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold text-neutral-950 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
              {f.q}
              <span
                aria-hidden="true"
                className="text-2xl text-accent transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 text-base text-neutral-600">{f.a}</p>
          </details>
        ))}
      </div>
    </Container>
  )
}

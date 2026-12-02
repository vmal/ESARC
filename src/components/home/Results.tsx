import Link from 'next/link'

import { LogoTile } from '@/components/CompanyLogo'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { CountUp } from '@/components/home/CountUp'
import { SectionHeader } from '@/components/home/SectionHeader'
import { RegMarks } from '@/components/home/Texture'

type Group = {
  href: string
  client: string
  what: string
  figures: Array<{ value: string; label: string }>
  note?: string
}

/** Published figures only, worded as on the case studies. */
const groups: Array<Group> = [
  {
    href: '/work/stuf-sidney-ai',
    client: 'Stuf Storage',
    what: 'Sidney, a voice agent that handles sales calls',
    figures: [
      {
        value: '150+',
        label: 'qualified leads at the industry’s biggest trade show',
      },
      {
        value: '90%',
        label: 'better conversion of leads into customers',
      },
    ],
    note: 'Also published: +25% demo success and 60% fewer fallback prompts.',
  },
  {
    href: '/work/scrubs-co-pilot',
    client: 'Scrubs Co-Pilot',
    what: 'Structured doctor notes from recorded visits',
    figures: [
      {
        value: '60%',
        label: 'less time spent finishing documentation',
      },
      { value: '85%', label: 'better documentation accuracy' },
    ],
  },
]

export function Results() {
  return (
    <div className="relative mx-3 mt-24 overflow-hidden rounded-[2.5rem] bg-accent py-20 sm:mx-6 sm:mt-32 sm:py-28 lg:mt-40">
      <RegMarks className="text-white/50" />
      <Container>
        <FadeIn>
          <SectionHeader
            title="Results"
            sheet="05"
            invert
            className="[&>div]:text-white [&>p:first-child]:text-white"
          >
            <p>Figures from our published case studies.</p>
          </SectionHeader>
        </FadeIn>
        <FadeInStagger faster className="mt-12">
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {groups.map((g) => (
              <li key={g.href}>
                <FadeIn className="h-full">
                  <div className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-col items-start gap-3 min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-4">
                      <LogoTile name={g.client} />
                      <p className="text-sm text-neutral-600">
                        <span className="font-semibold text-neutral-950">
                          {g.client}
                        </span>
                        <br />
                        {g.what}
                      </p>
                    </div>
                    <dl className="mt-8 grid grid-cols-1 gap-6 min-[420px]:grid-cols-2">
                      {g.figures.map((f) => (
                        <div
                          key={f.value}
                          className="border-neutral-950/15 border-t pt-4"
                        >
                          <dt className="font-display text-5xl font-semibold tracking-tight text-accent sm:text-6xl">
                            <CountUp value={f.value} />
                          </dt>
                          <dd className="mt-2 text-base text-neutral-700">
                            {f.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    {g.note && (
                      <p className="mt-6 text-sm text-neutral-600">{g.note}</p>
                    )}
                    <Link
                      href={g.href}
                      className="mt-auto inline-flex pt-6 text-sm font-semibold text-neutral-950 underline decoration-neutral-950/30 underline-offset-4 hover:decoration-neutral-950"
                    >
                      Read case study
                      <span className="sr-only"> for {g.client}</span>
                      &nbsp;&rarr;
                    </Link>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </FadeInStagger>
      </Container>
    </div>
  )
}

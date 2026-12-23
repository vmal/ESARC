import { CompanyLogo } from '@/components/CompanyLogo'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'

/**
 * Companies the partners have shipped production systems for. Some of this
 * was employment rather than ESARC client work, hence the label. Logos come
 * from src/lib/logos.ts and are all one-colour graphite, so the rows stay
 * consistent. Household names get the large top row; the startups sit in a
 * smaller row underneath.
 */
const featured = ['Meta', 'Amazon', 'McGraw Hill']

const startups = [
  'Stuf Storage',
  'Springhouse',
  'MyMethod',
  'Scrubs Co-Pilot',
  'Spicychat',
  'KitchenMate',
  'BenchSci',
  'Preply',
  'DataRobot',
  'Pitchly',
  'Nebullam',
]

export function ShippedFor() {
  return (
    <Container className="mt-20 sm:mt-28">
      <div className="rounded-3xl bg-white px-4 py-8 shadow-sm ring-1 ring-neutral-950/5 sm:px-6">
        <h2 className="text-center font-condensed text-sm font-semibold text-neutral-600">
          Companies our partners have built production software for, through
          ESARC and in earlier roles
        </h2>
        <FadeInStagger faster>
          <ul className="mt-8 grid grid-cols-1 items-center gap-x-6 min-[480px]:grid-cols-3">
            {featured.map((name) => (
              <li
                key={name}
                className="flex h-16 items-center justify-center px-2 sm:h-20"
              >
                <FadeIn>
                  <CompanyLogo
                    name={name}
                    className="[--u:1.25rem] sm:[--u:2.25rem]"
                  />
                </FadeIn>
              </li>
            ))}
          </ul>
        </FadeInStagger>
        <p className="mt-10 text-center font-condensed text-sm font-semibold text-neutral-600">
          and startups including
        </p>
        <FadeInStagger faster>
          <ul className="mt-5 grid grid-cols-2 items-center gap-x-4 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
            {startups.map((name) => (
              <li
                key={name}
                className="flex h-14 items-center justify-center px-1 sm:h-16"
              >
                <FadeIn>
                  <CompanyLogo
                    name={name}
                    className="[--u:0.8125rem] min-[400px]:[--u:1rem] sm:[--u:1.25rem] lg:[--u:1.375rem]"
                  />
                </FadeIn>
              </li>
            ))}
          </ul>
        </FadeInStagger>
      </div>
    </Container>
  )
}

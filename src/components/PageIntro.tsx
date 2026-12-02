import clsx from 'clsx'

import { Container } from '@/components/Container'
import { RevealText } from '@/components/RevealText'

export function PageIntro({
  eyebrow,
  title,
  children,
  centered = false,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
  centered?: boolean
}) {
  return (
    <Container
      className={clsx('mt-24 sm:mt-32 lg:mt-40', centered && 'text-center')}
    >
      <div>
        <h1>
          <span
            className={clsx(
              'flex items-center gap-3 font-condensed text-sm font-semibold uppercase tracking-wide text-accent',
              centered && 'justify-center',
            )}
          >
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            <span aria-hidden="true">Sheet &mdash;</span>
            {eyebrow}
          </span>
          <span className="sr-only"> - </span>
          <span
            className={clsx(
              'mt-6 block max-w-5xl font-display text-5xl font-medium tracking-tight text-neutral-950 [text-wrap:balance] sm:text-6xl',
              centered && 'mx-auto',
            )}
          >
            <RevealText text={title} immediate />
          </span>
        </h1>
        <div
          className={clsx(
            'mt-6 max-w-3xl text-xl text-neutral-600',
            centered && 'mx-auto',
          )}
        >
          {children}
        </div>
      </div>
    </Container>
  )
}

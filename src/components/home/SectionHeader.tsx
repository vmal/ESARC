import clsx from 'clsx'

import { DimensionLine } from '@/components/home/DimensionLine'
import { RevealText } from '@/components/RevealText'

const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/**
 * Section opening used across the homepage: a wide display title with an
 * optional lead paragraph. Deliberately no eyebrow label.
 */
export function SectionHeader({
  id,
  title,
  children,
  invert = false,
  className,
  sheet,
}: {
  id?: string
  title: string
  children?: React.ReactNode
  invert?: boolean
  className?: string
  sheet?: string
}) {
  return (
    <div className={clsx('max-w-3xl', className)}>
      {sheet && (
        <p
          className={clsx(
            'mb-4 flex items-center gap-3 font-condensed text-sm font-semibold uppercase tracking-wide',
            invert ? 'text-accent-300' : 'text-accent',
          )}
        >
          <DimensionLine />
          Sheet {sheet}
        </p>
      )}
      <h2
        id={id ?? (sheet ? slug(title) : undefined)}
        data-sheet={sheet}
        className={clsx(
          'font-display text-4xl font-medium tracking-tight [text-wrap:balance] sm:text-5xl',
          invert ? 'text-white' : 'text-neutral-950',
        )}
      >
        <RevealText text={title} />
      </h2>
      {children && (
        <div
          className={clsx(
            'mt-6 max-w-2xl text-lg',
            invert ? 'text-neutral-300' : 'text-neutral-600',
          )}
        >
          {children}
        </div>
      )}
    </div>
  )
}

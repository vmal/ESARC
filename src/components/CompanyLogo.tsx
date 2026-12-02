import clsx from 'clsx'

import { findLogo } from '@/lib/logos'

const tones = {
  ink: 'text-neutral-950',
  white: 'text-white',
  inherit: '',
} as const

/**
 * Any company's logo as a one-colour silhouette. Size it with a `--u` unit on
 * the className (e.g. `[--u:1.5rem] sm:[--u:1.75rem]`); each logo's optical
 * scale in src/lib/logos.ts then gives wordmarks and square marks equal
 * weight. Width and height are always explicit, so nothing shifts on load.
 */
export function CompanyLogo({
  name,
  tone = 'ink',
  className,
}: {
  name: string
  tone?: keyof typeof tones
  className?: string
}) {
  let logo = findLogo(name)
  let scale = logo.scale ?? 1
  let url = logo.file ? `url(${logo.file})` : undefined

  return (
    <span
      role="img"
      aria-label={logo.name}
      className={clsx(
        'inline-flex max-w-full items-center gap-[calc(var(--u,1.5rem)*0.4)] align-middle',
        tones[tone],
        className,
      )}
    >
      {url && (
        <span
          aria-hidden="true"
          className="block max-w-full flex-none bg-current"
          style={{
            height: `calc(var(--u, 1.5rem) * ${scale})`,
            width: `calc(var(--u, 1.5rem) * ${scale * (logo.ratio ?? 1)})`,
            WebkitMaskImage: url,
            maskImage: url,
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
          }}
        />
      )}
      {logo.label && (
        <span
          aria-hidden="true"
          className="whitespace-nowrap font-display font-semibold leading-none tracking-tight"
          style={{
            fontSize: `calc(var(--u, 1.5rem) * ${logo.labelScale ?? 1})`,
          }}
        >
          {logo.label}
        </span>
      )}
    </span>
  )
}

/** Same-size bone tile for cards, so every client logo sits in one frame. */
export function LogoTile({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  return (
    <span
      className={clsx(
        'flex h-16 w-44 min-w-0 shrink items-center justify-center overflow-hidden rounded-xl bg-paper px-3 sm:w-56',
        className,
      )}
    >
      <CompanyLogo name={name} className="[--u:1.125rem] sm:[--u:1.375rem]" />
    </span>
  )
}

import Link from 'next/link'
import clsx from 'clsx'

import { Magnetic } from '@/components/Magnetic'

type ButtonProps = {
  invert?: boolean
  /** Subtle cursor pull for primary calls to action (mouse only). */
  magnetic?: boolean
} & (
  | React.ComponentPropsWithoutRef<typeof Link>
  | (React.ComponentPropsWithoutRef<'button'> & { href?: undefined })
)

export function Button({
  invert = false,
  magnetic = false,
  className,
  children,
  ...props
}: ButtonProps) {
  className = clsx(
    className,
    'inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:active:scale-100',
    invert
      ? 'bg-white text-neutral-950 hover:bg-neutral-200'
      : 'bg-neutral-950 text-white hover:bg-neutral-800',
  )

  let inner = <span className="relative top-px">{children}</span>

  let el =
    typeof props.href === 'undefined' ? (
      <button className={className} {...props}>
        {inner}
      </button>
    ) : (
      <Link className={className} {...props}>
        {inner}
      </Link>
    )

  return magnetic ? <Magnetic>{el}</Magnetic> : el
}

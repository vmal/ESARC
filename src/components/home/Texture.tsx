/** Decorative drawing-set textures. All aria-hidden, no motion, no layout. */

/** Faint blueprint grid, fading toward the bottom. Put inside a `relative` parent. */
export function GridTexture({
  tone = 'dark',
  className = '',
}: {
  tone?: 'dark' | 'light'
  className?: string
}) {
  let line = tone === 'dark' ? 'rgba(26,29,41,0.07)' : 'rgba(255,255,255,0.08)'
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
      style={{
        backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        maskImage:
          'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
      }}
    />
  )
}

/** Dot texture clipped to the parent's rounded corners. */
export function DotTexture({
  color = 'rgba(26,29,41,0.14)',
  className = '',
}: {
  color?: string
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: `radial-gradient(${color} 1px, transparent 1px)`,
        backgroundSize: '22px 22px',
      }}
    />
  )
}

/** Corner registration marks (circle plus crosshair) in the four corners. */
export function RegMarks({ className = 'text-neutral-950/40' }) {
  let mark = (pos: string) => (
    <svg
      viewBox="0 0 20 20"
      className={`absolute h-5 w-5 ${pos}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="10" cy="10" r="4" />
      <path d="M10 0v20M0 10h20" />
    </svg>
  )
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      {mark('left-4 top-4 sm:left-6 sm:top-6')}
      {mark('right-4 top-4 sm:right-6 sm:top-6')}
      {mark('bottom-4 left-4 sm:bottom-6 sm:left-6')}
      {mark('bottom-4 right-4 sm:bottom-6 sm:right-6')}
    </div>
  )
}

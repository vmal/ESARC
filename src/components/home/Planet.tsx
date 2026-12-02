'use client'

import { useEffect, useId, useRef } from 'react'
import {
  type MotionValue,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

type Tone = 'light' | 'accent'

const tones = {
  // Orange planet, graphite ring: sits on bone.
  light: {
    sphere: ['#FF9B70', '#C93C0A', '#6E1F04'],
    ring: 'rgba(26,29,41,0.55)',
    sat: '#1A1D29',
    shadow: 'rgba(26,29,41,0.16)',
  },
  // Graphite planet, white ring: sits on the orange band.
  accent: {
    sphere: ['#4A5070', '#1A1D29', '#07080D'],
    ring: 'rgba(255,255,255,0.8)',
    sat: '#FFFFFF',
    shadow: 'rgba(0,0,0,0.22)',
  },
} as const

/**
 * Build-story mode: `progress` (0..1) drives the planet from blueprint outline
 * to shipped. Timings below are shared with BuildStory's status chip.
 */
export type PlanetStory = { progress: MotionValue<number>; labels?: string[] }
export const STORY = {
  draw: [0, 0.14],
  fill: [0.12, 0.32],
  sats: 0.36,
  check: [0.64, 0.78],
  lock: [0.84, 0.97],
  chips: [0.34, 0.62, 0.88],
} as const
// Satellite angles once locked (deg). All sit left or right of the sphere so
// leader lines and labels stay outside it. Left column top to bottom: 0, 1, 2;
// right column top to bottom: 3, 4.
const EVEN = [225, 180, 135, 320, 40]
const JIT = [10, -10, 12, -12, 8]
// Label slots in viewBox units: elbow x, label y, side.
const SLOTS = [
  { x: -6, y: 122, side: -1 },
  { x: -14, y: 200, side: -1 },
  { x: -6, y: 278, side: -1 },
  { x: 406, y: 156, side: 1 },
  { x: 406, y: 246, side: 1 },
] as const
const REDLINE = '#C2292E'
const ramp = (v: number, a: number, b: number) => {
  let t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
export function useRamp(p: MotionValue<number>, a: number, b: number) {
  return useTransform(p, (v) => ramp(v, a, b))
}

const CX = 200
const CY = 200
const R = 88
const A = 168

/**
 * A shaded planet with a tilted ring and one satellite: the ESARC mark (ring
 * plus dot) as an object. The ring is drawn twice, clipped, so it passes
 * behind and in front of the sphere. Scroll tilts and turns it; the cursor
 * nudges the light and the tilt. Decorative: aria-hidden, no pointer events,
 * static under reduced motion.
 */
export function Planet({
  tone = 'light',
  className = '',
  story,
}: {
  tone?: Tone
  className?: string
  story?: PlanetStory
}) {
  let c = tones[tone]
  let id = useId().replace(/:/g, '')
  let reduce = useReducedMotion()
  let ref = useRef<SVGSVGElement>(null)
  let inView = useInView(ref)

  let idle = useMotionValue(1)
  let P = story?.progress ?? idle
  let lock = useRamp(P, STORY.lock[0], STORY.lock[1])
  let fill = useRamp(P, STORY.fill[0], STORY.fill[1])
  let outlineOut = useTransform(P, (v) => 1 - ramp(v, 0.22, 0.34))
  let draw = useRamp(P, STORY.draw[0], STORY.draw[1])
  let guides = useTransform(
    P,
    (v) => ramp(v, 0, 0.12) * (1 - ramp(v, 0.5, 0.7)),
  )
  let ringOp = useTransform(P, (v) => 0.45 + 0.55 * ramp(v, 0.12, 0.32))
  let check = useRamp(P, STORY.check[0], STORY.check[1])
  let checkOn = useTransform(check, (v) => (v > 0.01 ? 1 : 0))

  let { scrollYProgress } = useScroll()
  let sp = useSpring(scrollYProgress, { stiffness: 70, damping: 22 })
  let px = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 })
  let py = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 })

  // Ring tilt (how open the ellipse is) and in-plane turn follow the scroll.
  let ry = useTransform([sp, py, P, lock], ([p, y, q, l]: number[]) =>
    story
      ? A * (0.28 + 0.1 * (1 - l) * Math.sin(q * 6))
      : A * (0.26 + 0.16 * Math.sin(p * Math.PI * 2) + y * 0.05),
  )
  let turn = useTransform([sp, px, P, lock], ([p, x, q, l]: number[]) =>
    story ? -12 + (1 - l) * (-12 + 20 * Math.sin(q * 9)) : -22 + p * 70 + x * 8,
  )
  let hx = useTransform(px, [-1, 1], [-9, 9])
  let hy = useTransform(py, [-1, 1], [-7, 7])

  let t = useMotionValue(0.9)
  let satX = useMotionValue(CX + A * Math.cos(0.9))
  let satY = useMotionValue(CY)
  let backOpacity = useMotionValue(0)
  let frontOpacity = useMotionValue(1)
  let satR = useMotionValue(6)

  useAnimationFrame((time) => {
    if (reduce || !inView || story) return
    let angle = 0.9 + time * 0.00042 + sp.get() * 6
    t.set(angle)
    let s = Math.sin(angle)
    satX.set(CX + A * Math.cos(angle))
    satY.set(CY + ry.get() * s)
    frontOpacity.set(s > 0 ? 1 : 0)
    backOpacity.set(s > 0 ? 0 : 1)
    satR.set(6 + 2.2 * s)
  })

  useEffect(() => {
    if (reduce || story) return
    function move(e: PointerEvent) {
      px.set((e.clientX / window.innerWidth) * 2 - 1)
      py.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [reduce, story, px, py])

  let upper = `${id}-up`
  let lower = `${id}-lo`
  let clip = `${id}-sph`

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox={
        story
          ? story.labels
            ? '-122 50 640 312'
            : '10 40 380 320'
          : '0 0 400 400'
      }
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={`${id}-g`} cx="34%" cy="30%" r="80%">
          <stop offset="0" stopColor={c.sphere[0]} />
          <stop offset="0.55" stopColor={c.sphere[1]} />
          <stop offset="1" stopColor={c.sphere[2]} />
        </radialGradient>
        <radialGradient id={`${id}-h`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-s`}>
          <stop offset="0" stopColor={c.shadow} />
          <stop offset="1" stopColor={c.shadow} stopOpacity="0" />
        </radialGradient>
        <clipPath id={upper}>
          <rect x="-100" y="0" width="600" height={CY} />
        </clipPath>
        <clipPath id={lower}>
          <rect x="-100" y={CY} width="600" height="200" />
        </clipPath>
        <clipPath id={clip}>
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      {/* Soft ground shadow */}
      <motion.ellipse
        cx={CX}
        cy={CY + R + 54}
        rx={R + 20}
        ry="14"
        fill={`url(#${id}-s)`}
        style={story ? { opacity: fill } : undefined}
      />

      {story && (
        <motion.g
          style={{ opacity: guides }}
          stroke={c.sat}
          strokeWidth="1"
          strokeDasharray="2 6"
          strokeLinecap="round"
          fill="none"
        >
          <circle cx={CX} cy={CY} r={R + 24} />
          <line x1="20" y1={CY} x2="380" y2={CY} />
          <line x1={CX} y1="60" x2={CX} y2="340" />
          <line x1="90" y1="90" x2="310" y2="310" />
        </motion.g>
      )}

      {/* Ring, far half (behind the planet) and its satellite */}
      <motion.g
        style={{
          rotate: turn,
          originX: `${CX}px`,
          originY: `${CY}px`,
          opacity: story ? ringOp : 1,
        }}
      >
        <motion.ellipse
          cx={CX}
          cy={CY}
          rx={A}
          ry={ry}
          fill="none"
          stroke={c.ring}
          strokeWidth="1.5"
          strokeOpacity="0.55"
          clipPath={`url(#${upper})`}
        />
        {!story && (
          <motion.circle
            cx={satX}
            cy={satY}
            r={satR}
            fill={c.sat}
            style={{ opacity: backOpacity }}
          />
        )}
      </motion.g>

      {story &&
        EVEN.map((_, i) =>
          Math.sin((EVEN[i] * Math.PI) / 180) < 0 ? (
            <SatNode
              part="dot"
              key={i}
              i={i}
              story={story}
              ry={ry}
              turn={turn}
              lock={lock}
              color={c.sat}
            />
          ) : null,
        )}

      {/* The planet */}
      <motion.circle
        cx={CX}
        cy={CY}
        r={R}
        fill={`url(#${id}-g)`}
        style={story ? { opacity: fill } : undefined}
      />
      {story && (
        <motion.circle
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke={c.sat}
          strokeWidth="1.75"
          style={{ pathLength: draw, opacity: outlineOut }}
        />
      )}
      <motion.g
        clipPath={`url(#${clip})`}
        style={story ? { opacity: fill } : undefined}
      >
        {[0.32, 0.62].map((k) => (
          <ellipse
            key={k}
            cx={CX}
            cy={CY}
            rx={R}
            ry={R * k}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.1"
          />
        ))}
        <motion.circle
          cx={CX - 28}
          cy={CY - 34}
          r="62"
          fill={`url(#${id}-h)`}
          style={{ x: hx, y: hy }}
        />
      </motion.g>

      {/* Ring, near half (in front of the planet) and its satellite */}
      <motion.g
        style={{
          rotate: turn,
          originX: `${CX}px`,
          originY: `${CY}px`,
          opacity: story ? ringOp : 1,
        }}
      >
        <motion.ellipse
          cx={CX}
          cy={CY}
          rx={A}
          ry={ry}
          fill="none"
          stroke={c.ring}
          strokeWidth="2"
          clipPath={`url(#${lower})`}
        />
        {!story && (
          <motion.circle
            cx={satX}
            cy={satY}
            r={satR}
            fill={c.sat}
            style={{ opacity: frontOpacity }}
          />
        )}
      </motion.g>

      {story &&
        EVEN.map((_, i) =>
          Math.sin((EVEN[i] * Math.PI) / 180) >= 0 ? (
            <SatNode
              part="dot"
              key={i}
              i={i}
              story={story}
              ry={ry}
              turn={turn}
              lock={lock}
              color={c.sat}
            />
          ) : null,
        )}

      {story &&
        EVEN.map((_, i) => (
          <SatNode
            key={i}
            part="label"
            i={i}
            story={story}
            ry={ry}
            turn={turn}
            lock={lock}
            color={c.sat}
          />
        ))}

      {story && <Redline progress={check} tag={!!story.labels} />}
    </svg>
  )
}

/** One discipline node on the ring; eases from a loose angle to an even slot. */
function SatNode({
  i,
  story,
  ry,
  turn,
  lock,
  color,
  part,
}: {
  part: 'dot' | 'label'
  i: number
  story: PlanetStory
  ry: MotionValue<number>
  turn: MotionValue<number>
  lock: MotionValue<number>
  color: string
}) {
  let a = STORY.sats + i * 0.05
  let appear = useRamp(story.progress, a, a + 0.06)
  let pos = useTransform([ry, turn, lock], ([r, t, l]: number[]) => {
    let th = ((EVEN[i] + JIT[i] * (1 - l)) * Math.PI) / 180
    let u = A * Math.cos(th)
    let v = r * Math.sin(th)
    let tr = (t * Math.PI) / 180
    // Rounded: server and client trig can differ in the last digit.
    return [
      Math.round((CX + u * Math.cos(tr) - v * Math.sin(tr)) * 100) / 100,
      Math.round((CY + u * Math.sin(tr) + v * Math.cos(tr)) * 100) / 100,
    ]
  })
  let x = useTransform(pos, (q) => q[0])
  let y = useTransform(pos, (q) => q[1])
  let r = useTransform(appear, (v) => 7.5 * v)
  let label = story.labels?.[i]
  let slot = SLOTS[i]
  let leader = useTransform([x, y], ([px, py]: number[]) => {
    let sx = px + slot.side * 9
    return `M ${sx} ${py} L ${slot.x} ${slot.y} H ${slot.x + slot.side * 8}`
  })
  return (
    <>
      {part === 'dot' && <motion.circle cx={x} cy={y} r={r} fill={color} />}
      {part === 'label' && label && (
        <>
          <motion.path
            d={leader}
            fill="none"
            stroke={color}
            strokeWidth="1"
            strokeOpacity="0.55"
            vectorEffect="non-scaling-stroke"
            style={{ opacity: appear }}
          />
          <motion.text
            x={slot.x + slot.side * 14}
            y={slot.y + 4.5}
            textAnchor={slot.side < 0 ? 'end' : 'start'}
            fill={color}
            fontSize="14"
            fontWeight="600"
            className="font-condensed uppercase"
            style={{ opacity: appear, letterSpacing: '0.06em' }}
          >
            {label}
          </motion.text>
        </>
      )}
    </>
  )
}

/**
 * Review annotation in the drawing-set language: a hairline revision circle
 * around the planet, a thin leader to a small "Reviewed by a partner" tag with
 * a circled check, and a dimension line under the sphere. All 1px redline
 * (non-scaling), drawn in order as `progress` runs 0..1.
 */
function Redline({
  progress,
  tag,
}: {
  progress: MotionValue<number>
  tag: boolean
}) {
  let circle = useTransform(progress, (v) => 0.94 * ramp(v, 0, 0.55))
  let dim = useRamp(progress, 0.15, 0.6)
  let leader = useRamp(progress, 0.45, 0.8)
  let tagOp = useRamp(progress, 0.75, 1)
  let on = useTransform(progress, (v) => (v > 0.01 ? 1 : 0))
  let ro = R + 9
  let sx = CX + ro * 0.5
  let sy = CY - ro * 0.866
  let line = {
    fill: 'none',
    stroke: REDLINE,
    strokeWidth: 1,
    vectorEffect: 'non-scaling-stroke',
    strokeLinecap: 'round',
  } as const
  return (
    <motion.g style={{ opacity: on }}>
      <motion.circle
        cx={CX}
        cy={CY}
        r={ro}
        {...line}
        style={{
          pathLength: circle,
          rotate: -135,
          originX: `${CX}px`,
          originY: `${CY}px`,
        }}
      />
      {/* Crop-mark brackets framing the sphere */}
      <motion.path
        d={[
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]
          .map(
            ([a, b]) =>
              `M ${CX + a * 112} ${CY + b * 100} h ${-a * 14} M ${
                CX + a * 112
              } ${CY + b * 100} v ${-b * 14}`,
          )
          .join(' ')}
        {...line}
        style={{ pathLength: dim }}
      />
      {tag ? (
        <>
          <motion.path
            d={`M ${sx} ${sy} L 282 92 H 328`}
            {...line}
            style={{ pathLength: leader }}
          />
          <motion.g style={{ opacity: tagOp }}>
            <rect
              x="328"
              y="78"
              width="164"
              height="28"
              rx="14"
              fill="#F4F1EA"
              stroke={REDLINE}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="343" cy="92" r="6.5" {...line} />
            <path d="M 340 92.2 l 2.2 2.3 l 4.2 -4.6" {...line} />
            <text
              x="356"
              y="96"
              fill={REDLINE}
              fontSize="12"
              fontWeight="600"
              className="font-condensed uppercase"
              style={{ letterSpacing: '0.05em' }}
            >
              Reviewed by a partner
            </text>
          </motion.g>
        </>
      ) : (
        <>
          <motion.path
            d={`M ${sx} ${sy} L 292 96`}
            {...line}
            style={{ pathLength: leader }}
          />
          <motion.g style={{ opacity: tagOp }}>
            <circle
              cx="308"
              cy="92"
              r="11"
              fill="#F4F1EA"
              stroke={REDLINE}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path d="M 302.5 92.4 l 3.6 3.6 l 6.4 -7" {...line} />
          </motion.g>
        </>
      )}
    </motion.g>
  )
}

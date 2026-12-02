import { bookingAvailability } from '@/config/site'

export type Availability = {
  timeZone: string
  days: readonly number[]
  startHour: number
  endHour: number
  slotMinutes: number
  leadHours: number
  businessDaysAhead: number
}

export type BookingDay = {
  /** Calendar date in the availability time zone, YYYY-MM-DD. */
  date: string
  /** Slot start times as UTC ISO strings. */
  slots: string[]
}

export const TOPICS = [
  'Software product',
  'Mobile app',
  'Robotics / IoT',
  'AI agent',
  'Data platform',
  'Not sure',
] as const

const MIN = 60_000

const offsetFormatters = new Map<string, Intl.DateTimeFormat>()

/** Offset (ms) of `timeZone` from UTC at the instant `ms`. */
function zoneOffset(ms: number, timeZone: string) {
  // Building an Intl formatter is slow; one slot check builds hundreds of times.
  let fmt = offsetFormatters.get(timeZone)
  if (!fmt) {
    fmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    })
    offsetFormatters.set(timeZone, fmt)
  }
  const p = Object.fromEntries(
    fmt.formatToParts(new Date(ms)).map((x) => [x.type, Number(x.value)]),
  )
  return (
    Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) -
    Math.floor(ms / 1000) * 1000
  )
}

/** UTC ms for a wall-clock time in `timeZone` (DST-aware). */
export function zonedTimeToUtc(
  y: number,
  mo: number,
  d: number,
  h: number,
  mi: number,
  timeZone: string,
) {
  const wall = Date.UTC(y, mo - 1, d, h, mi)
  // Two passes settle the offset even when it changes between the guess and the answer.
  let ms = wall - zoneOffset(wall, timeZone)
  ms = wall - zoneOffset(ms, timeZone)
  return ms
}

function zonedDate(ms: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(ms))
  const [y, m, d] = parts.split('-').map(Number)
  return { y, m, d }
}

/**
 * Bookable days and slots from `now`. Pure: pass `now` and `cfg` to test.
 * Counts `businessDaysAhead` configured days starting today (in the
 * availability zone); days left with no slot after the lead time are dropped.
 */
export function generateSlots(
  now: Date = new Date(),
  cfg: Availability = bookingAvailability,
): BookingDay[] {
  const earliest = now.getTime() + cfg.leadHours * 60 * MIN
  const start = zonedDate(now.getTime(), cfg.timeZone)
  const perDay = Math.floor(
    ((cfg.endHour - cfg.startHour) * 60) / cfg.slotMinutes,
  )
  const out: BookingDay[] = []
  let counted = 0
  // Cap the scan so an empty `days` config can't loop forever.
  for (
    let i = 0;
    counted < cfg.businessDaysAhead && i < cfg.businessDaysAhead * 7 + 14;
    i++
  ) {
    // Calendar arithmetic only; UTC avoids any DST effect on the date itself.
    const day = new Date(Date.UTC(start.y, start.m - 1, start.d + i))
    if (!cfg.days.includes(day.getUTCDay())) continue
    counted++
    const y = day.getUTCFullYear()
    const mo = day.getUTCMonth() + 1
    const d = day.getUTCDate()
    const slots: string[] = []
    for (let n = 0; n < perDay; n++) {
      const mins = cfg.startHour * 60 + n * cfg.slotMinutes
      const ms = zonedTimeToUtc(
        y,
        mo,
        d,
        Math.floor(mins / 60),
        mins % 60,
        cfg.timeZone,
      )
      if (ms >= earliest) slots.push(new Date(ms).toISOString())
    }
    if (slots.length) {
      out.push({
        date: `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(
          2,
          '0',
        )}`,
        slots,
      })
    }
  }
  return out
}

/** True when `iso` is exactly a slot the generator offers right now. */
export function isOfferedSlot(
  iso: string,
  now: Date = new Date(),
  cfg: Availability = bookingAvailability,
) {
  return generateSlots(now, cfg).some((d) => d.slots.includes(iso))
}

/** e.g. "Tue, Nov 3, 9:00 AM PST" in the given zone. */
export function formatSlot(iso: string, timeZone: string) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(new Date(iso))
}

/** A .ics file for the requested (tentative) slot. */
export function buildIcs(iso: string, slotMinutes: number, stamp = new Date()) {
  const f = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '')
  const start = new Date(iso)
  const end = new Date(start.getTime() + slotMinutes * MIN)
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ESARC//Booking request//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${f(start)}-request@esarc.dev`,
    `DTSTAMP:${f(stamp)}`,
    `DTSTART:${f(start)}`,
    `DTEND:${f(end)}`,
    'SUMMARY:ESARC intro call (requested)',
    'DESCRIPTION:Requested time. A partner will confirm by email.',
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

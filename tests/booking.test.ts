import assert from 'node:assert/strict'
import test from 'node:test'

import { buildIcs, generateSlots, isOfferedSlot } from '../src/lib/booking'

const cfg = {
  // A zone that still observes DST, so these tests check the DST logic
  // regardless of tzdata (BC moved to permanent UTC-7 on 2026-11-01).
  timeZone: 'America/Los_Angeles',
  days: [1, 2, 3, 4, 5],
  startHour: 9,
  endHour: 16,
  slotMinutes: 30,
  leadHours: 24,
  businessDaysAhead: 14,
}

test('14 slots per business day, Mon-Fri only, 14 days', () => {
  // Sat 2026-06-06 12:00 UTC; first day is Mon the 8th after 24h lead.
  const days = generateSlots(new Date('2026-06-06T12:00:00Z'), cfg)
  assert.equal(days.length, 14)
  assert.ok(days.every((d) => d.slots.length === 14))
  for (const d of days) {
    const dow = new Date(`${d.date}T12:00:00Z`).getUTCDay()
    assert.ok(dow >= 1 && dow <= 5, d.date)
  }
  assert.equal(days[0].date, '2026-06-08')
  // 9:00 PDT = 16:00Z
  assert.equal(days[0].slots[0], '2026-06-08T16:00:00.000Z')
  assert.equal(days[0].slots[13], '2026-06-08T22:30:00.000Z')
})

test('lead time drops slots inside the window', () => {
  // Mon 2026-06-08 09:00 PDT = 16:00Z. Now = Sun 15:30Z -> earliest Mon 15:30Z.
  const days = generateSlots(new Date('2026-06-07T15:30:00Z'), cfg)
  assert.equal(days[0].slots[0], '2026-06-08T16:00:00.000Z')
  // Now = Sun 16:30Z -> earliest Mon 16:30Z, so 9:00 PT is gone.
  const later = generateSlots(new Date('2026-06-07T16:30:00Z'), cfg)
  assert.equal(later[0].slots[0], '2026-06-08T16:30:00.000Z')
  assert.equal(later[0].slots.length, 13)
})

test('a day with no slots left is dropped', () => {
  // Fri 20:00Z, lead pushes past all of Saturday/Sunday and Monday morning is fine.
  const days = generateSlots(new Date('2026-06-12T23:30:00Z'), cfg)
  assert.equal(days[0].date, '2026-06-15')
})

test('DST: spring forward 2026-03-08 keeps 9:00 local', () => {
  const days = generateSlots(new Date('2026-03-05T12:00:00Z'), {
    ...cfg,
    businessDaysAhead: 5,
  })
  const fri = days.find((d) => d.date === '2026-03-06')!
  const mon = days.find((d) => d.date === '2026-03-09')!
  assert.equal(fri.slots[0], '2026-03-06T17:00:00.000Z') // PST, UTC-8
  assert.equal(mon.slots[0], '2026-03-09T16:00:00.000Z') // PDT, UTC-7
})

test('DST: fall back 2026-11-01 keeps 9:00 local', () => {
  const days = generateSlots(new Date('2026-10-28T12:00:00Z'), {
    ...cfg,
    businessDaysAhead: 6,
  })
  const fri = days.find((d) => d.date === '2026-10-30')!
  const mon = days.find((d) => d.date === '2026-11-02')!
  assert.equal(fri.slots[0], '2026-10-30T16:00:00.000Z') // PDT
  assert.equal(mon.slots[0], '2026-11-02T17:00:00.000Z') // PST
})

test('isOfferedSlot accepts generated slots only', () => {
  const now = new Date('2026-06-06T12:00:00Z')
  assert.ok(isOfferedSlot('2026-06-08T16:00:00.000Z', now, cfg))
  assert.ok(!isOfferedSlot('2026-06-08T16:15:00.000Z', now, cfg))
  assert.ok(!isOfferedSlot('2026-06-06T16:00:00.000Z', now, cfg)) // Saturday
  assert.ok(!isOfferedSlot('2026-06-07T16:00:00.000Z', now, cfg)) // Sunday
  assert.ok(!isOfferedSlot('2026-06-08T16:00:00Z', now, cfg)) // non-canonical
})

test('ics has start/end for the slot', () => {
  const ics = buildIcs('2026-06-08T16:00:00.000Z', 30)
  assert.match(ics, /DTSTART:20260608T160000Z/)
  assert.match(ics, /DTEND:20260608T163000Z/)
})

test('a sparse schedule still returns all requested days', () => {
  // One day a week needs 98 calendar days to find 14 days: the scan must not stop early.
  const weekly = { ...cfg, days: [3] }
  const days = generateSlots(new Date('2026-11-02T12:00:00Z'), weekly)
  assert.equal(days.length, 14)
})

'use client'

import clsx from 'clsx'
import { useEffect, useId, useMemo, useRef, useState } from 'react'

import { Button } from '@/components/Button'
import { TurnstileWidget } from '@/components/TurnstileWidget'
import { bookingAvailability } from '@/config/site'
import {
  buildIcs,
  formatSlot,
  generateSlots,
  TOPICS,
  type BookingDay,
} from '@/lib/booking'
import { HONEYPOT_FIELD, RENDERED_AT_FIELD } from '@/lib/contact-spam'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const field =
  'block min-h-11 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-950 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/40 aria-[invalid=true]:border-red-700'

// Native radios (arrow keys, grouping and announcements come for free), the
// input is visually hidden and its label is the 44px pill.
const pill =
  'flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-accent/40 motion-reduce:transition-none'

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-condensed text-sm font-semibold uppercase tracking-wide text-accent">
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  )
}

export function BookingFlow({
  turnstileSiteKey,
  serverNow,
}: {
  turnstileSiteKey?: string
  /** Server clock at render. Slots and the render-time check use it, so a
   * visitor whose own clock is off still gets slots the server accepts. */
  serverNow: number
}) {
  const uid = useId()
  const [days, setDays] = useState<BookingDay[] | null>(null)
  const [tz, setTz] = useState('UTC')
  const [renderedAt, setRenderedAt] = useState(0)
  // Server time minus this device's time, applied to every "now" below.
  const clockOffset = useRef(0)
  const serverDate = () => new Date(Date.now() + clockOffset.current)
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [sending, setSending] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  // Turnstile tokens are single use: remount the widget after any failed send.
  const [attempt, setAttempt] = useState(0)

  // Computed after mount so the visitor's own clock and zone are used.
  useEffect(() => {
    setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC')
    clockOffset.current = serverNow - Date.now()
    setDays(generateSlots(serverDate()))
    setRenderedAt(serverNow)
  }, [serverNow])

  // Move focus to the new step's heading so screen readers and keyboard users land on it.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    heading.current?.focus()
  }, [step])

  const day = useMemo(() => days?.find((d) => d.date === date), [days, date])
  const dayLabel = (d: string) =>
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(new Date(`${d}T12:00:00Z`))
  const timeLabel = (iso: string) =>
    new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso))

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const v = (k: string) => String(f.get(k) ?? '').trim()
    const next: Record<string, string> = {}
    if (!v('name')) next.name = 'Enter your name.'
    if (!EMAIL_RE.test(v('email'))) next.email = 'Enter a valid work email.'
    if (!v('topic')) next.topic = 'Choose what you want to build.'
    setErrors(next)
    setFormError('')
    if (Object.keys(next).length) {
      // aria-invalid isn't in the DOM yet (state is async), so focus by id.
      document.getElementById(`${uid}-${Object.keys(next)[0]}`)?.focus()
      return
    }
    setSending(true)
    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          slot,
          timezone: tz,
          name: v('name'),
          email: v('email'),
          topic: v('topic'),
          message: v('message'),
          [HONEYPOT_FIELD]: v(HONEYPOT_FIELD),
          [RENDERED_AT_FIELD]: String(renderedAt),
          'cf-turnstile-response': v('cf-turnstile-response'),
        }),
      })
      const body = (await res.json().catch(() => null)) as {
        ok?: boolean
        error?: string
      } | null
      if (res.ok && body?.ok) {
        setStep(3)
      } else if (res.status === 409) {
        setFormError(`${body?.error ?? 'That time is gone.'}`)
        setDays(generateSlots(serverDate()))
        setSlot('')
        setStep(1)
      } else {
        setAttempt((n) => n + 1)
        setFormError(
          `${
            body?.error ?? 'Something went wrong.'
          } Please try again, or email vaibhav@esarc.dev.`,
        )
      }
    } catch {
      setAttempt((n) => n + 1)
      setFormError(
        'Network error. Please try again, or email vaibhav@esarc.dev.',
      )
    } finally {
      setSending(false)
    }
  }

  function downloadIcs() {
    const blob = new Blob([buildIcs(slot, bookingAvailability.slotMinutes)], {
      type: 'text/calendar',
    })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'esarc-call-request.ics'
    a.click()
    // Revoking synchronously can cancel the download in Safari/Firefox.
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  const card =
    'rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-950/5 sm:p-10'
  const h2 =
    'font-display text-2xl font-medium text-neutral-950 focus:outline-none'
  const err = (k: string) =>
    errors[k]
      ? { 'aria-invalid': true, 'aria-describedby': `${uid}-${k}-err` }
      : {}
  const errMsg = (k: string) => (
    <p
      id={`${uid}-${k}-err`}
      className="mt-2 text-sm font-semibold text-red-800"
    >
      {errors[k]}
    </p>
  )

  return (
    <div className="mx-auto max-w-3xl">
      <div aria-live="polite" role="status" className="sr-only">
        {step === 3 ? 'Request received.' : `Step ${step} of 2`}
      </div>
      <div role="alert">
        {formError && (
          <p className="mb-6 rounded-2xl border border-red-700/40 bg-red-50 p-4 text-sm font-semibold text-red-800">
            {formError}
          </p>
        )}
      </div>

      {step === 1 && (
        <div className={card}>
          <Eyebrow>Sheet &mdash; Step 1 of 2</Eyebrow>
          <h2 ref={heading} tabIndex={-1} className={clsx(h2, 'mt-4')}>
            Pick a day and time
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Times are shown in your time zone ({tz}). Slots are generated in
            Pacific Time ({bookingAvailability.timeZone}), Monday to Friday.
          </p>

          {!days ? (
            <p className="mt-8 text-neutral-600">Loading times&hellip;</p>
          ) : (
            <>
              <fieldset className="mt-8">
                <legend className="font-display text-base font-semibold text-neutral-950">
                  Day
                </legend>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {days.map((d) => (
                    <div key={d.date} className="relative">
                      <input
                        type="radio"
                        name="day"
                        id={`${uid}-d-${d.date}`}
                        value={d.date}
                        checked={date === d.date}
                        onChange={() => {
                          setDate(d.date)
                          setSlot('')
                          setErrors({})
                        }}
                        className="peer sr-only"
                      />
                      <label htmlFor={`${uid}-d-${d.date}`} className={pill}>
                        {dayLabel(d.date)}
                      </label>
                    </div>
                  ))}
                </div>
              </fieldset>

              {day && (
                <fieldset className="mt-8">
                  <legend className="font-display text-base font-semibold text-neutral-950">
                    Time on {dayLabel(day.date)}
                  </legend>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {day.slots.map((iso) => (
                      <div key={iso} className="relative">
                        <input
                          type="radio"
                          name="slot"
                          id={`${uid}-s-${iso}`}
                          value={iso}
                          checked={slot === iso}
                          onChange={() => setSlot(iso)}
                          className="peer sr-only"
                        />
                        <label htmlFor={`${uid}-s-${iso}`} className={pill}>
                          {timeLabel(iso)}
                        </label>
                      </div>
                    ))}
                  </div>
                </fieldset>
              )}

              <Button
                type="button"
                className="mt-10"
                disabled={!slot}
                onClick={() => {
                  setFormError('')
                  setStep(2)
                }}
              >
                Continue
              </Button>
              {!slot && (
                <p className="mt-3 text-sm text-neutral-600">
                  Choose a day, then a time, to continue.
                </p>
              )}
            </>
          )}
        </div>
      )}

      {step === 2 && (
        <form onSubmit={submit} noValidate className={card}>
          <Eyebrow>Sheet &mdash; Step 2 of 2</Eyebrow>
          <h2 ref={heading} tabIndex={-1} className={clsx(h2, 'mt-4')}>
            Tell us about it
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Requested: {formatSlot(slot, tz)} (
            {formatSlot(slot, bookingAvailability.timeZone)}).{' '}
            <button
              type="button"
              onClick={() => setStep(1)}
              className="min-h-11 inline-flex items-center font-semibold text-neutral-950 underline underline-offset-4"
            >
              Change time
            </button>
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor={`${uid}-name`}
                className="mb-2 block text-sm font-semibold text-neutral-950"
              >
                Name
              </label>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={200}
                className={field}
                {...err('name')}
              />
              {errors.name && errMsg('name')}
            </div>
            <div>
              <label
                htmlFor={`${uid}-email`}
                className="mb-2 block text-sm font-semibold text-neutral-950"
              >
                Work email
              </label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className={field}
                {...err('email')}
              />
              {errors.email && errMsg('email')}
            </div>
            <div>
              <label
                htmlFor={`${uid}-topic`}
                className="mb-2 block text-sm font-semibold text-neutral-950"
              >
                What do you want to build?
              </label>
              <select
                id={`${uid}-topic`}
                name="topic"
                required
                defaultValue=""
                className={field}
                {...err('topic')}
              >
                <option value="" disabled>
                  Choose one
                </option>
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.topic && errMsg('topic')}
            </div>
            <div>
              <label
                htmlFor={`${uid}-message`}
                className="mb-2 block text-sm font-semibold text-neutral-950"
              >
                Anything we should know? (optional)
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={4}
                maxLength={5000}
                className={field}
              />
            </div>
          </div>

          {/* Spam protection, same as the contact form: honeypot + Turnstile + render time. */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 -z-10 h-px w-px overflow-hidden opacity-0"
          >
            <label>
              Leave this field empty
              <input
                type="text"
                name={HONEYPOT_FIELD}
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </label>
          </div>
          {turnstileSiteKey && (
            <TurnstileWidget
              key={attempt}
              action="booking"
              siteKey={turnstileSiteKey}
              className="mt-6"
            />
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Request this time'}
            </Button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="min-h-11 inline-flex items-center rounded-full px-5 text-sm font-semibold text-neutral-950 underline underline-offset-4"
            >
              Back
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className={card}>
          <Eyebrow>Sheet &mdash; Request received</Eyebrow>
          <h2 ref={heading} tabIndex={-1} className={clsx(h2, 'mt-4')}>
            Request received
          </h2>
          <p className="mt-4 text-base text-neutral-600">
            You asked for {formatSlot(slot, tz)} (
            {formatSlot(slot, bookingAvailability.timeZone)}). This is a
            request, not a confirmed booking yet. A partner will confirm by
            email, within one business day.
          </p>
          <Button type="button" className="mt-8" onClick={downloadIcs}>
            Download .ics for this time
          </Button>
        </div>
      )}
    </div>
  )
}

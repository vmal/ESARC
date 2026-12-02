import { NextResponse, type NextRequest } from 'next/server'

import { bookingAvailability } from '@/config/site'
import { formatSlot, isOfferedSlot, TOPICS } from '@/lib/booking'
import {
  findTooLongField,
  hasTooManyLinks,
  hasValidRenderedAt,
  isHoneypotFilled,
  isTooFast,
  readSpamFields,
  verifyTurnstile,
} from '@/lib/contact-spam'

// Same delivery as /api/contact: Brevo from the authenticated esarc.dev sender.
const TO_EMAIL = 'vaibhav@esarc.dev'
const FROM = { name: 'ESARC website', email: 'contact@esarc.dev' }
const BREVO_SEND_URL = 'https://api.brevo.com/v3/smtp/email'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    c === '&'
      ? '&amp;'
      : c === '<'
      ? '&lt;'
      : c === '>'
      ? '&gt;'
      : c === '"'
      ? '&quot;'
      : '&#39;',
  )
}

const fail = (status: number, error: string) =>
  NextResponse.json({ ok: false, error }, { status })

export async function POST(req: NextRequest) {
  const data: Record<string, string> = {}
  try {
    const json: unknown = await req.json()
    if (!json || typeof json !== 'object' || Array.isArray(json)) {
      return fail(400, 'Invalid request body.')
    }
    for (const [k, v] of Object.entries(json)) {
      if (typeof v === 'string') data[k] = v
    }
  } catch {
    return fail(400, 'Invalid request body.')
  }
  const spam = readSpamFields(data)

  // Same order as /api/contact: honeypot and too-fast get a fake success.
  if (isHoneypotFilled(spam)) return NextResponse.json({ ok: true })
  if (!hasValidRenderedAt(spam)) return fail(400, 'Invalid request body.')
  if (isTooFast(spam)) return NextResponse.json({ ok: true })

  const p = {
    name: (data.name ?? '').trim(),
    email: (data.email ?? '').trim(),
    topic: data.topic ?? '',
    message: (data.message ?? '').trim(),
    slot: data.slot ?? '',
    timezone: data.timezone ?? '',
  }
  if (!p.name || !p.email) return fail(400, 'Missing required fields.')
  if (!EMAIL_RE.test(p.email)) return fail(400, 'Invalid email address.')
  if (!(TOPICS as readonly string[]).includes(p.topic)) {
    return fail(400, 'Invalid topic.')
  }
  if (findTooLongField(p) || p.timezone.length > 100) {
    return fail(400, 'A field is too long.')
  }
  if (hasTooManyLinks(p)) return fail(400, 'Too many links.')
  // The slot must be exactly one the generator offers right now.
  if (!isOfferedSlot(p.slot)) {
    return fail(409, 'That time is no longer available. Please pick another.')
  }
  // The visitor's zone is only echoed in text; reject anything Intl doesn't know.
  let visitorTime = ''
  try {
    visitorTime = formatSlot(p.slot, p.timezone || 'UTC')
  } catch {
    return fail(400, 'Invalid time zone.')
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY
  if (!turnstileSecret) {
    console.error('[book] TURNSTILE_SECRET_KEY missing, request not sent')
    return fail(503, 'Send failed.')
  }
  const verified = await verifyTurnstile(
    spam.turnstileToken,
    turnstileSecret,
    req.headers.get('cf-connecting-ip'),
  )
  if (!verified.ok) {
    return verified.reason === 'unavailable'
      ? fail(503, 'Verification unavailable.')
      : fail(400, 'Verification failed.')
  }

  const key = process.env.BREVO_API_KEY
  if (!key) {
    console.error('[book] BREVO_API_KEY missing, request not sent')
    return fail(503, 'Send failed.')
  }

  const pacific = formatSlot(p.slot, bookingAvailability.timeZone)
  const rows: Array<[string, string]> = [
    ['Requested (Pacific)', pacific],
    ['Requested (UTC ISO)', p.slot],
    ['Visitor time zone', `${p.timezone || 'unknown'} (${visitorTime})`],
    ['Name', p.name],
    ['Email', p.email],
    ['Topic', p.topic],
  ]
  const rowsHtml = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#737373;font-size:13px;">${escape(
          k,
        )}</td><td style="padding:4px 0;color:#111;font-size:13px;">${escape(
          v,
        )}</td></tr>`,
    )
    .join('')
  const htmlContent = `<div style="font-family:system-ui,sans-serif;max-width:560px;">
<h2 style="margin:0 0 12px 0;font-size:18px;">ESARC call request</h2>
<p style="font-size:13px;color:#737373;margin:0 0 12px 0;">Not checked against your calendar. Reply to the visitor to confirm or propose another time.</p>
<table style="border-collapse:collapse;margin-bottom:16px;">${rowsHtml}</table>
<div style="white-space:pre-wrap;border-top:1px solid #e5e5e5;padding-top:12px;font-size:14px;color:#111;">${escape(
    p.message || '(no message)',
  )}</div>
</div>`

  try {
    const res = await fetch(BREVO_SEND_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        'api-key': key,
      },
      body: JSON.stringify({
        sender: FROM,
        to: [{ email: TO_EMAIL }],
        replyTo: { email: p.email, name: p.name },
        subject: `ESARC call request: ${p.name.replace(
          /[\r\n]+/g,
          ' ',
        )}, ${pacific}`,
        htmlContent,
      }),
    })
    if (!res.ok) {
      console.error('[book] brevo send failed', res.status, await res.text())
      return fail(502, 'Send failed.')
    }
  } catch (err) {
    console.error('[book] brevo error', err)
    return fail(502, 'Send failed.')
  }
  return NextResponse.json({ ok: true })
}

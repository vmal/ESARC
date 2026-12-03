/**
 * Site-wide contact settings. Change these values here and every new homepage
 * section, CTA and case study page picks them up.
 */
export const siteConfig = {
  url: 'https://esarc.dev',
  contactEmail: 'vaibhav@esarc.dev',
  bookingUrl: '/book',
  // Shown only as a small text link on /book.
  googleCalendarFallbackUrl: 'https://calendar.app.google/CBkrn5jbmDoRDjoz6',
  bookingLabel: 'Book a free 30-minute call',
  principal: {
    name: 'Vaibhav Malhotra',
    shortName: 'V. Malhotra',
    location: 'Vancouver, BC',
  },
} as const

/**
 * True on production deployments only (SITE_ENV=production, set by the
 * production deploy job and in wrangler.jsonc). Drafts, TODO badges and mock
 * content are hidden when this is true.
 */
export const isProductionDeploy = process.env.SITE_ENV === 'production'

/**
 * Slots offered on /book. Edit here. Hours are wall-clock time in `timeZone`
 * (DST handled). `days` use 0 = Sunday ... 6 = Saturday. The last slot must
 * end by `endHour`. Slots are NOT checked against a real calendar.
 */
export const bookingAvailability = {
  timeZone: 'America/Vancouver',
  days: [1, 2, 3, 4, 5],
  startHour: 9,
  endHour: 16,
  slotMinutes: 30,
  leadHours: 24,
  businessDaysAhead: 14,
} as const

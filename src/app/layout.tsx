import { type Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'

import { DrawingFrame } from '@/components/DrawingFrame'
import { JsonLd } from '@/components/JsonLd'
import { RootLayout } from '@/components/RootLayout'
import { SheetChange } from '@/components/SheetChange'
import { isProductionDeploy, siteConfig } from '@/config/site'

import '@/styles/tailwind.css'

/** Cloudflare Web Analytics site token. Unset means no beacon. */
const cfAnalyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN

const monaSans = localFont({
  src: '../fonts/Mona-Sans.var.woff2',
  variable: '--font-mona-sans',
  display: 'swap',
  weight: '200 900',
  style: 'normal',
  preload: true,
  adjustFontFallback: 'Arial',
})

const SITE_URL = 'https://esarc.dev'

const title =
  'ESARC | Software, AI and robotics engineering studio in Vancouver'
const description =
  'We use AI to move fast. Senior engineers make it right. ESARC is a senior engineering studio in Vancouver building software products, AI agents and robotics systems for startups and small teams across North America. Agent-built, partner-reviewed, shipped to production.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | ESARC',
    default: title,
  },
  description,
  keywords: [
    'software engineering studio',
    'robotics software development',
    'AI engineering consultancy',
    'custom software development Vancouver',
    'AI agents',
    'embedded software',
  ],
  openGraph: {
    type: 'website',
    siteName: 'ESARC',
    title,
    description,
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  // Staging and previews stay out of search results.
  robots: isProductionDeploy
    ? { index: true, follow: true }
    : { index: false, follow: false },
}

const ORG_ID = `${SITE_URL}/#org`
const VAIBHAV_ID = `${SITE_URL}/about#vaibhav`
const BHIMESH_ID = `${SITE_URL}/about#bhimesh`

function offer(
  name: string,
  anchor: string,
  price: { min: number; max?: number; monthly?: boolean },
) {
  return {
    '@type': 'Offer',
    name,
    url: `${SITE_URL}/services#${anchor}`,
    priceSpecification: {
      '@type': price.monthly ? 'UnitPriceSpecification' : 'PriceSpecification',
      priceCurrency: 'USD',
      ...(price.max
        ? { minPrice: price.min, maxPrice: price.max }
        : { price: price.min }),
      ...(price.monthly ? { unitText: 'MONTH' } : {}),
    },
  }
}

/**
 * One graph for the whole site. Prices mirror src/config/pricing.ts; the
 * Person @ids are shared with the About page.
 */
const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': ORG_ID,
      name: 'ESARC',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/opengraph-image`,
      email: siteConfig.contactEmail,
      slogan: 'We use AI to move fast. Senior engineers make it right.',
      description:
        'A senior engineering studio in Vancouver building software products, robotics software, AI and voice agents, search over your data (RAG), and evals and monitoring for existing AI. Agent-built, partner-reviewed.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Vancouver',
        addressRegion: 'BC',
        addressCountry: 'CA',
      },
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'Canada' },
      ],
      founder: { '@id': VAIBHAV_ID },
      employee: [{ '@id': VAIBHAV_ID }, { '@id': BHIMESH_ID }],
      knowsAbout: [
        'Custom software development',
        'Robotics software',
        'Embedded systems',
        'AI agents',
        'Voice AI agents',
        'Retrieval-augmented generation',
        'LLM evaluation',
        'Production AI systems',
      ],
      makesOffer: [
        {
          '@type': 'Offer',
          name: 'Free 30-minute call',
          url: `${SITE_URL}${siteConfig.bookingUrl}`,
          price: 0,
          priceCurrency: 'USD',
        },
        offer('Discovery week', 'discovery', { min: 2500 }),
        offer('4-week pilot sprint', 'pilot-sprint', {
          min: 18000,
          max: 24000,
        }),
        offer('6-week MVP sprint', 'mvp-sprint', { min: 32000, max: 45000 }),
        offer('Monthly retainer', 'build-partner', {
          min: 5000,
          max: 19000,
          monthly: true,
        }),
      ],
    },
    {
      '@type': 'Person',
      '@id': VAIBHAV_ID,
      name: 'Vaibhav Malhotra',
      jobTitle: 'Founder and principal AI engineer',
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/vaibhav.jpg`,
      worksFor: { '@id': ORG_ID },
      sameAs: [
        'https://www.linkedin.com/in/mvaibhav/',
        'https://github.com/vmal',
      ],
    },
    {
      '@type': 'Person',
      '@id': BHIMESH_ID,
      name: 'Bhimesh Chauhan',
      jobTitle: 'Partner and principal engineer (software, data, IoT and AI)',
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/bhimesh.jpg`,
      worksFor: { '@id': ORG_ID },
      sameAs: [
        'https://www.linkedin.com/in/bhimeshchauhan/',
        'https://bhimeshchauhan.github.io/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'ESARC',
      url: SITE_URL,
      publisher: { '@id': ORG_ID },
    },
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} h-full bg-neutral-950 text-base antialiased`}
    >
      <head>
        <JsonLd data={siteJsonLd} />
        {/* No-JS visitors: scroll-reveal wrappers render at opacity 0. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        <RootLayout>{children}</RootLayout>
        <DrawingFrame />
        <SheetChange />
        {cfAnalyticsToken ? (
          <Script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfAnalyticsToken })}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  )
}

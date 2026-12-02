import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt = 'Modular monolith first: first-version architecture'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Insights',
    title: 'Modular monolith first: first-version architecture',
  })
}

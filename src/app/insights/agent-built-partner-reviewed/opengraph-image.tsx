import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt =
  'Agent-built, partner-reviewed engineering with AI'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Insights',
    title:
      'Agent-built, partner-reviewed engineering with AI',
  })
}

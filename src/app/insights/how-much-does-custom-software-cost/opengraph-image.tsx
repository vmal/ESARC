import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt =
  'How much does custom software cost?'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Insights',
    title:
      'How much does custom software cost?',
  })
}

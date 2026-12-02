import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt =
  'Mobile app architecture: React Native, offline-first'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Insights',
    title:
      'Mobile app architecture: React Native, offline-first',
  })
}

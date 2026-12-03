import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt =
  'A data platform for small teams'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Insights',
    title:
      'A data platform for small teams',
  })
}

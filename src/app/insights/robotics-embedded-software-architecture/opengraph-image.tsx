import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt =
  'Robotics and embedded software architecture'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Insights',
    title:
      'Robotics and embedded software architecture',
  })
}

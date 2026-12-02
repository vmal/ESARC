import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt = 'ESARC solutions'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Solutions',
    title: 'What we build, and how we build it',
  })
}

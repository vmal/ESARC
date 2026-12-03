import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt =
  'ESARC: We use AI to move fast. Senior engineers make it right.'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Applied-AI engineering · Vancouver, Canada',
    title: 'We use AI to move fast. Senior engineers make it right.',
  })
}

import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt =
  "RAG architecture that doesn't hallucinate"
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Insights',
    title:
      "RAG architecture that doesn't hallucinate",
  })
}

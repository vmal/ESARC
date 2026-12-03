import { ogContentType, ogSize, renderOgImage } from '@/lib/og'
import { getSolution, solutions } from '@/lib/solutions'

export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }))
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  let solution = getSolution((await params).slug)
  return renderOgImage({
    eyebrow: 'Solutions',
    title: solution?.name ?? 'Solutions',
  })
}

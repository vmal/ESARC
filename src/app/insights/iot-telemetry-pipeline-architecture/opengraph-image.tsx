import { ogContentType, ogSize, renderOgImage } from '@/lib/og'

export const alt = 'IoT telemetry pipeline architecture, Modbus to cloud'
export const size = ogSize
export const contentType = ogContentType

export default function OgImage() {
  return renderOgImage({
    eyebrow: 'Insights',
    title: 'IoT telemetry pipeline architecture, Modbus to cloud',
  })
}

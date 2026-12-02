import { type MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ESARC',
    short_name: 'ESARC',
    description: 'We use AI to move fast. Senior engineers make it right.',
    start_url: '/',
    display: 'browser',
    background_color: '#F4F1EA',
    theme_color: '#1A1D29',
    icons: [
      { src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/logo.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}

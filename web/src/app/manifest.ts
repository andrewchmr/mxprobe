import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MX Probe',
    short_name: 'MX Probe',
    description: 'Email verification API for AI agents and developers.',
    start_url: '/',
    display: 'browser',
    background_color: '#0a0a0a',
    theme_color: '#171717',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon-400.png', sizes: '400x400', type: 'image/png' },
    ],
  };
}

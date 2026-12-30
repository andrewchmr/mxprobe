import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: 'MX Probe', url: '/' },
    links: [
      { text: 'Docs', url: '/docs' },
      { text: 'API reference', url: '/reference' },
      { text: 'Status', url: '/status' },
    ],
  };
}

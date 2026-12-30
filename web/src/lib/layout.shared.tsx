import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { texts } from '@/messages';
import { localHref, type Locale } from './i18n';

export function baseOptions(lang: Locale): BaseLayoutProps {
  const w = texts(lang).ui.nav;
  return {
    nav: { title: 'MX Probe', url: localHref(lang, '/') },
    links: [
      { text: w.docs, url: localHref(lang, '/docs') },
      { text: w.reference, url: '/reference' },
      { text: w.status, url: localHref(lang, '/status') },
    ],
  };
}

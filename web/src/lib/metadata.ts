import type { Metadata } from 'next';
import { ogImage } from './site';

/** The metadata of a public page. A page that sets its own openGraph replaces that of the layout
 *  as a whole, so each field is here. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'MX Probe',
      locale: 'en_US',
      url: path,
      title,
      description,
      images: [ogImage],
    },
  };
}

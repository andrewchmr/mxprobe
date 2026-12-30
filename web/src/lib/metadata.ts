import type { Metadata } from 'next';
import { DEFAULT_LOCALE, LOCALES, OG_LOCALE, localHref, type Locale } from './i18n';
import { SITE, ogImage } from './site';

/** The same page in each language, and English for everybody else. */
export function languageLinks(path: string): Record<string, string> {
  const url = (l: Locale) => `${SITE}${localHref(l, path)}`;
  return {
    ...Object.fromEntries(LOCALES.map((l) => [l, url(l)])),
    'x-default': url(DEFAULT_LOCALE),
  };
}

/** The metadata of a public page. `path` has no language. A page that sets its own openGraph
 *  replaces that of the layout as a whole, so each field is here. */
export function pageMetadata(
  lang: Locale,
  path: string,
  { title, description }: { title: string; description: string },
): Metadata {
  const url = localHref(lang, path);
  return {
    // The title of the home page has the name already.
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: languageLinks(path),
      ...(url === '/' ? { types: { 'text/plain': `${SITE}/llms.txt` } } : {}),
    },
    openGraph: {
      type: 'website',
      siteName: 'MX Probe',
      locale: OG_LOCALE[lang],
      url,
      title,
      description,
      images: [ogImage],
    },
  };
}

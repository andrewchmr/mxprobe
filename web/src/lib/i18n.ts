// The seven languages of the site, the same as on xdataapi.io, and how a page finds its language.
//
// PUBLIC PAGES HAVE THE LANGUAGE IN THE ADDRESS: /pricing in English, /de/pricing in German. A
// crawler and a shared link see the same language.
//
// THE SIGN-IN, THE CONSENT PAGE AND THE DASHBOARD HAVE NO LANGUAGE IN THE ADDRESS. They use the
// choice that the reader made in a language menu, then the language of the browser, then English
// (use-locale.ts). The choice is in local storage: the site is static files, no server reads it,
// and the site sets no cookies.

export const LOCALES = ['en', 'de', 'ja', 'zh', 'fr', 'nl', 'pt'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
/** The languages with a prefix in the address. */
export const OTHER_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

/** Each language named in itself, so a reader who cannot read the current page finds theirs. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  ja: '日本語',
  zh: '简体中文',
  fr: 'Français',
  nl: 'Nederlands',
  pt: 'Português',
};

/** The word "language" in each language, for the label of the menu. */
export const LOCALE_WORD: Record<Locale, string> = {
  en: 'Language',
  de: 'Sprache',
  ja: '言語',
  zh: '语言',
  fr: 'Langue',
  nl: 'Taal',
  pt: 'Idioma',
};

/** BCP 47 tags for Intl: numbers, dates and money. */
export const INTL_TAG: Record<Locale, string> = {
  en: 'en-US',
  de: 'de-DE',
  ja: 'ja-JP',
  zh: 'zh-CN',
  fr: 'fr-FR',
  nl: 'nl-NL',
  pt: 'pt-BR',
};

export const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
  ja: 'ja_JP',
  zh: 'zh_CN',
  fr: 'fr_FR',
  nl: 'nl_NL',
  pt: 'pt_BR',
};

export const isLocale = (v: unknown): v is Locale =>
  typeof v === 'string' && (LOCALES as readonly string[]).includes(v);

/** Addresses that exist one time, with no language: account pages, the reference and files. */
const ONE_ADDRESS =
  /^\/(dashboard|login|paid|oauth|reference|\.well-known)(\/|$|#|\?)|\.(json|txt|xml|md|png)$/;

/** An internal address in a language: /pricing -> /de/pricing. Other addresses stay as they are. */
export function localHref(lang: Locale, href: string): string {
  if (lang === DEFAULT_LOCALE || !href.startsWith('/') || ONE_ADDRESS.test(href)) return href;
  return href === '/' ? `/${lang}` : `/${lang}${href}`;
}

/** An address without its language: /de/status -> /status, /de -> /. */
export function basePath(pathname: string): string {
  const first = pathname.split('/')[1];
  if (!isLocale(first) || first === DEFAULT_LOCALE) return pathname || '/';
  return pathname.slice(first.length + 1) || '/';
}

/** The first language of a list like navigator.languages that the site has. */
export function matchLocale(wanted: readonly string[]): Locale | null {
  for (const tag of wanted) {
    const lang = tag.toLowerCase().split('-')[0];
    if (isLocale(lang)) return lang;
  }
  return null;
}

// The texts of the public pages in each language. For the server part of the pages only: a client
// component gets its words from the page, so the browser loads one language.
import 'server-only';
import { LOCALES, type Locale } from '@/lib/i18n';
import { ACCOUNT } from './account';
import { checkShape } from './check';
import { en } from './en';

export type Texts = typeof en;

const ALL: Record<Locale, Texts> = { en, de: en, ja: en, zh: en, fr: en, nl: en, pt: en };

for (const l of LOCALES) {
  checkShape(en, ALL[l], l);
  checkShape(ACCOUNT.en, ACCOUNT[l], `${l}.account`);
}

export const texts = (lang: Locale): Texts => ALL[lang];

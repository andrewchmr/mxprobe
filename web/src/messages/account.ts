// The words of the account pages in all languages. These pages have no language in their address, so
// the browser gets all of them and picks one (hooks/use-words.ts).
import type { Locale } from '@/lib/i18n';
import { account as en, type AccountTexts } from './en/account';

export const ACCOUNT: Record<Locale, AccountTexts> = {
  en,
  de: en,
  ja: en,
  zh: en,
  fr: en,
  nl: en,
  pt: en,
};

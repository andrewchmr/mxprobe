// The words of the account pages in all languages. These pages have no language in their address, so
// the browser gets all of them and picks one (hooks/use-words.ts).
import type { Locale } from '@/lib/i18n';
import { account as de } from './de/account';
import { account as en, type AccountTexts } from './en/account';
import { account as fr } from './fr/account';
import { account as ja } from './ja/account';
import { account as nl } from './nl/account';
import { account as pt } from './pt/account';
import { account as zh } from './zh/account';

export const ACCOUNT: Record<Locale, AccountTexts> = {
  en,
  de,
  ja,
  zh,
  fr,
  nl,
  pt,
};

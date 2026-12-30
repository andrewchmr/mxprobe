// Numbers, money and dates in the language of the reader: 1,000 / 1.000, $9 / 9 $, Dec 30, 2026 /
// 30. Dez. 2026. Each date is the UTC day, as the API gives it.
import { INTL_TAG, type Locale } from './i18n';

export function formatters(lang: Locale) {
  const tag = INTL_TAG[lang];
  const day = (options: Intl.DateTimeFormatOptions) => {
    const f = new Intl.DateTimeFormat(tag, { ...options, timeZone: 'UTC' });
    return (iso: string) => f.format(new Date(iso));
  };
  const usd = (n: number, digits = 0) =>
    n.toLocaleString(tag, {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  return {
    /** 10000 -> "10,000" */
    num: (n: number) => n.toLocaleString(tag),
    /** 9 -> "$9"; with 2 digits "$9.00" */
    usd,
    /** An amount in cents, in the currency of the payment. */
    money: (cents: number, currency: string) =>
      (cents / 100).toLocaleString(tag, { style: 'currency', currency: currency.toUpperCase() }),
    /** 99.98 -> "99.98%" */
    percent: (n: number, digits = 2) =>
      (n / 100).toLocaleString(tag, {
        style: 'percent',
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }),
    date: day({ day: 'numeric', month: 'short', year: 'numeric' }),
    /** "Dec 5" for a day of a chart (YYYY-MM-DD). */
    shortDay: day({ day: 'numeric', month: 'short' }),
  };
}
export type Formatters = ReturnType<typeof formatters>;

/** Puts values in the {names} of a text. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (all, name: string) => String(values[name] ?? all));
}

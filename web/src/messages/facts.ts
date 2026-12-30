// The numbers of the product in the format of a language, for the texts in this folder. The values
// are in lib/site.ts, so a change there reaches each language.
import { formatters } from '@/lib/format';
import type { Locale } from '@/lib/i18n';
import { FREE_CREDITS, PACK_CREDITS, PACK_USD } from '@/lib/site';

export function facts(lang: Locale) {
  const f = formatters(lang);
  return {
    /** 10000 -> "10,000" */
    n: f.num,
    /** 9 -> "$9" */
    usd: (n: number) => f.usd(n),
    /** 0.9 -> "$0.90" */
    usd2: (n: number) => f.usd(n, 2),
    /** Free checks of a new account: "100". */
    FREE: f.num(FREE_CREDITS),
    /** Checks in a pack: "10,000". */
    PACK: f.num(PACK_CREDITS),
    /** The price of a pack: "$9". */
    PRICE: f.usd(PACK_USD),
    /** The price of 1,000 checks: "$0.90". */
    PER_1000: f.usd((PACK_USD / PACK_CREDITS) * 1000, 2),
    /** "1,000" */
    THOUSAND: f.num(1000),
  };
}

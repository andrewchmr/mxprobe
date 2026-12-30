// The rows of the table of packs, for the landing page and /pricing.
import { fill, formatters } from '@/lib/format';
import type { Locale } from '@/lib/i18n';
import { FREE_CREDITS, PACK_CREDITS, PACK_SIZES, PACK_USD } from '@/lib/site';
import { texts } from '@/messages';

export function packTable(lang: Locale): { head: string[]; rows: string[][] } {
  const w = texts(lang).ui.packs;
  const f = formatters(lang);
  const per = f.usd((PACK_USD / PACK_CREDITS) * 1000, 2);
  return {
    head: [w.pack, w.price, w.checks, w.per],
    rows: [
      [w.free, f.usd(0), f.num(FREE_CREDITS), w.freeNote],
      ...PACK_SIZES.map((n) => [
        n === 1 ? w.one : fill(w.many, { n: f.num(n) }),
        f.usd(n * PACK_USD),
        f.num(n * PACK_CREDITS),
        per,
      ]),
    ],
  };
}

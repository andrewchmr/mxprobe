// The prices behind the cost calculator and the comparison pages.
//
// Every price is from the page of the vendor, read on READ_ON (the source is `priceUrl`). For each
// service we have the smallest size, the price for 10,000 and for 100,000, and the larger sizes
// where the page of the vendor lists them. The calculator
// covers a number of checks with these sizes at the lowest cost. The other services also sell
// sizes in between, so for them the result is the most that a buyer pays, and the page says so.
// When a price changes, change it here and move READ_ON. A stale number is worse than none.
import { PACK_CREDITS, PACK_USD } from './site';

export const READ_ON = '2026-12-30';

export type ProviderId =
  'mxprobe' | 'millionverifier' | 'bouncer' | 'emailable' | 'hunter' | 'zerobounce';

export interface Provider {
  id: ProviderId;
  name: string;
  /** Where the price comes from; null for MX Probe. */
  priceUrl: string | null;
  /** Sizes that can be bought: checks and US dollars. */
  sizes: { checks: number; usd: number }[];
  /** One short line about the rule. */
  rule: string;
}

export const PROVIDERS: Provider[] = [
  {
    id: 'mxprobe',
    name: 'MX Probe',
    priceUrl: null,
    sizes: [{ checks: PACK_CREDITS, usd: PACK_USD }],
    rule: 'Packs of 10,000. Credits never expire.',
  },
  {
    id: 'millionverifier',
    name: 'MillionVerifier',
    priceUrl: 'https://www.millionverifier.com/#pricing',
    sizes: [
      { checks: 10_000, usd: 39 },
      { checks: 25_000, usd: 59 },
      { checks: 50_000, usd: 89 },
      { checks: 100_000, usd: 149 },
      { checks: 500_000, usd: 299 },
      { checks: 1_000_000, usd: 449 },
    ],
    rule: 'Smallest pack 10,000. Credits never expire.',
  },
  {
    id: 'bouncer',
    name: 'Bouncer',
    priceUrl: 'https://www.usebouncer.com/pricing/',
    sizes: [
      { checks: 1_000, usd: 8 },
      { checks: 10_000, usd: 60 },
      { checks: 100_000, usd: 400 },
    ],
    rule: 'Pay as you go. Credits never expire.',
  },
  {
    id: 'emailable',
    name: 'Emailable',
    priceUrl: 'https://emailable.com/compare/bouncer/',
    sizes: [
      { checks: 5_000, usd: 38 },
      { checks: 10_000, usd: 60 },
      { checks: 50_000, usd: 245 },
      { checks: 100_000, usd: 420 },
      { checks: 500_000, usd: 1_350 },
      { checks: 1_000_000, usd: 2_100 },
    ],
    rule: 'Pay as you go. Credits never expire.',
  },
  {
    id: 'hunter',
    name: 'Hunter',
    priceUrl: 'https://hunter.io/data-platform',
    sizes: [
      { checks: 1_000, usd: 11 },
      { checks: 10_000, usd: 110 },
      { checks: 100_000, usd: 740 },
    ],
    rule: 'A plan for 12 months that renews; credits last 12 months.',
  },
  {
    id: 'zerobounce',
    name: 'ZeroBounce',
    priceUrl: 'https://www.zerobounce.net/pricing',
    sizes: [
      { checks: 2_000, usd: 39 },
      { checks: 10_000, usd: 129 },
      { checks: 100_000, usd: 649 },
    ],
    rule: 'Pay as you go. Smallest pack 2,000.',
  },
];

export const BOUNDS = { min: 1, max: 1_000_000 };
export const DEFAULT_CHECKS = 10_000;

const UNIT = 1_000;

/** The lowest price for at least `checks` checks, with the sizes of one provider. */
export function cost(p: Provider, checks: number): number {
  const units = Math.ceil(checks / UNIT);
  const best = [0];
  for (let n = 1; n <= units; n++) {
    best[n] = Math.min(
      ...p.sizes.map((s) => (best[Math.max(0, n - s.checks / UNIT)] ?? 0) + s.usd),
    );
  }
  return best[units]!;
}

export interface CostRow {
  provider: Provider;
  usd: number;
  /** The price for 1,000 checks that are used. */
  perThousand: number;
  /** True for a price that the vendor publishes for this number. If not, it is the most that a buyer pays. */
  exact: boolean;
}

/** Keeps a typed number inside the bounds; not a number becomes the minimum. */
export function clampChecks(n: number): number {
  return Number.isFinite(n)
    ? Math.min(BOUNDS.max, Math.max(BOUNDS.min, Math.round(n)))
    : BOUNDS.min;
}

/** All providers for one number of checks, the lowest price first. */
export function computeCosts(checks: number): CostRow[] {
  return PROVIDERS.map((provider) => {
    const usd = cost(provider, checks);
    // The sizes of MX Probe are all here; the others also sell sizes that we do not have.
    const exact =
      provider.id === 'mxprobe' ||
      checks <= provider.sizes[0]!.checks ||
      provider.sizes.some((s) => s.checks === checks);
    return { provider, usd, perThousand: (usd / checks) * 1000, exact };
  }).sort((a, b) => a.usd - b.usd);
}

/** The price of one size of a provider, as "$39". */
export function sizePrice(id: ProviderId, checks: number): string {
  const p = PROVIDERS.find((x) => x.id === id)!;
  return `$${cost(p, checks).toLocaleString('en-US')}`;
}

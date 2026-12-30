// Stops the build when a translation does not have the shape of the English text: the same keys, the
// same number of items in each list, and in each string the same {names}, `code` and link addresses.
// Without this check a lost {name} or link shows only to a person who reads that page.
const MARKS = /\{\w+\}|`[^`]+`|\]\([^)]+\)/g;
const marks = (s: string) => [...new Set(s.match(MARKS) ?? [])].sort().join(' ');

export function checkShape(en: unknown, other: unknown, at: string): void {
  const stop = (why: string) => {
    throw new Error(`Translation ${at}: ${why}`);
  };
  if (typeof en === 'string') {
    if (typeof other !== 'string') return stop('is not a text');
    // The note about the translation is empty in English only.
    if (en === '') return;
    if (!other.trim()) stop('is empty');
    if (marks(en) !== marks(other)) stop(`has ${marks(other)} and English has ${marks(en)}`);
  } else if (en !== null && typeof en === 'object') {
    if (other === null || typeof other !== 'object') return stop('is missing');
    const [a, b] = [Object.keys(en).sort(), Object.keys(other).sort()];
    if (a.join() !== b.join()) {
      const odd = [...a.filter((k) => !b.includes(k)), ...b.filter((k) => !a.includes(k))];
      stop(`does not have the same keys as English: ${odd.join(', ')}`);
    }
    for (const k of a)
      checkShape(
        (en as Record<string, unknown>)[k],
        (other as Record<string, unknown>)[k],
        `${at}.${k}`,
      );
  } else if (en !== other) stop('is not the value of English');
}

import type { Texts } from '@/messages';

export type StatusWords = Texts['ui']['status'];

/** The name of a health check for a reader. A new check of the server shows its own name. */
export function checkName(w: StatusWords, name: string): { title: string; sub: string } {
  const names: Record<string, { title: string; sub: string }> = w.checkNames;
  return names[name] ?? { title: name, sub: '' };
}

'use client';

// The language of the pages that have none in their address (see i18n.ts), and the choice that a
// language menu saves.
import { useSyncExternalStore } from 'react';
import { DEFAULT_LOCALE, isLocale, matchLocale, type Locale } from './i18n';

const KEY = 'mxprobe_lang';
const listeners = new Set<() => void>();

function current(): Locale {
  try {
    const saved = localStorage.getItem(KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // Storage is blocked: the browser decides.
  }
  return matchLocale(navigator.languages ?? []) ?? DEFAULT_LOCALE;
}

/** Remembers a choice that the reader made in a language menu. */
export function rememberLocale(l: Locale): void {
  try {
    localStorage.setItem(KEY, l);
  } catch {
    // Storage is blocked: the choice is good for this page only.
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener('storage', fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', fn);
  };
}

/** English in the static file and in the first frame, then the language of the reader. */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, current, () => DEFAULT_LOCALE);
}

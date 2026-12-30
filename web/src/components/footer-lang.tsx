'use client';

// The language menu in the footer: a button with the current language that opens the list above it.
//
// A <details> element, not the menu of the header (lang-switch.tsx): here the seven links are in
// the HTML of the page, so crawlers find them, and the menu opens without JavaScript. The script
// only closes it on a click outside and on Escape.
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LOCALES, LOCALE_NAMES, LOCALE_WORD, localHref, type Locale } from '@/lib/i18n';
import { rememberLocale } from '@/lib/use-locale';

/** `path` is the address of the page without a language. */
export function FooterLang({ current, path }: { current: Locale; path: string }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (e: Event) => {
      const d = ref.current;
      if (!d?.open) return;
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !d.contains(e.target as Node))
        d.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary
        aria-label={`${LOCALE_WORD[current]}: ${LOCALE_NAMES[current]}`}
        className="flex cursor-pointer list-none items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring group-open:text-foreground [&::-webkit-details-marker]:hidden"
      >
        <Globe className="size-4" aria-hidden />
        <span>{LOCALE_NAMES[current]}</span>
        <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <ul className="absolute bottom-full right-0 z-20 mb-2 min-w-40 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md">
        {LOCALES.map((l) => (
          <li key={l}>
            <Link
              href={localHref(l, path)}
              lang={l}
              hrefLang={l}
              aria-current={l === current ? 'page' : undefined}
              onClick={() => {
                rememberLocale(l);
                if (ref.current) ref.current.open = false;
              }}
              className="flex items-center justify-between gap-4 rounded-sm px-2 py-1.5 hover:bg-accent hover:text-accent-foreground"
            >
              {LOCALE_NAMES[l]}
              {l === current ? <Check className="size-4" aria-hidden /> : null}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

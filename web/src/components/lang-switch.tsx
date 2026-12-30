'use client';

// The language menu in the header of the public pages: the same page in each of the seven
// languages. Each name is written in its own language and has lang and hrefLang, so a reader who
// cannot read the current page finds theirs. The choice is also for the dashboard (use-locale.ts).
//
// The menu opens in a portal, so its links are not in the HTML of the page. Crawlers and readers
// without JavaScript have the hreflang links in the head and the menu in the footer
// (footer-lang.tsx).
import Link from 'next/link';
import { Check, ChevronDown, Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LOCALES, LOCALE_NAMES, LOCALE_WORD, localHref, type Locale } from '@/lib/i18n';
import { rememberLocale } from '@/lib/use-locale';

/** `path` is the address of the page without a language. */
export function LangSwitch({ current, path }: { current: Locale; path: string }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={`${LOCALE_WORD[current]}: ${LOCALE_NAMES[current]}`}
        className="group flex items-center gap-1 rounded-md py-1 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-400 data-[state=open]:text-neutral-900"
      >
        <Globe className="size-4" aria-hidden />
        <span>{LOCALE_NAMES[current]}</span>
        <ChevronDown
          className="size-3.5 text-neutral-400 transition-transform group-data-[state=open]:rotate-180"
          aria-hidden
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36">
        {LOCALES.map((l) => (
          <DropdownMenuItem key={l} asChild>
            <Link
              href={localHref(l, path)}
              lang={l}
              hrefLang={l}
              aria-current={l === current ? 'page' : undefined}
              onClick={() => rememberLocale(l)}
              className="justify-between"
            >
              {LOCALE_NAMES[l]}
              {l === current ? <Check className="text-neutral-900" aria-hidden /> : null}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

'use client';

import { useEffect } from 'react';
import type { Locale } from '@/lib/i18n';
import { HtmlLang } from './html-lang';

/** Sets the language and the title of an account page: its file is English, the reader may not be. */
export function PageLang({ lang, title }: { lang: Locale; title: string }) {
  useEffect(() => {
    document.title = `${title} | MX Probe`;
  }, [title]);
  return <HtmlLang lang={lang} />;
}

'use client';

import { useEffect } from 'react';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n';

/** The language of the html element. The build writes it in each file (scripts/postbuild.mjs); this
 *  keeps it right when the reader goes to a page in another language without a full load. */
export function HtmlLang({ lang }: { lang: Locale }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = DEFAULT_LOCALE;
    };
  }, [lang]);
  return null;
}

'use client';

import { useMemo } from 'react';
import { ApiError, failure } from '@/lib/api';
import { formatters } from '@/lib/format';
import { DEFAULT_LOCALE } from '@/lib/i18n';
import { useLocale } from '@/lib/use-locale';
import { ACCOUNT } from '@/messages/account';

/** Codes where our own text says more to a person than the message of the API. */
const OWN_TEXT = new Set(['network', 'invalid_login_code', 'invalid_google_login']);

/** The words, the number formats and the text of a failure in the language of the reader. */
export function useWords() {
  const lang = useLocale();
  return useMemo(() => {
    const t = ACCOUNT[lang];
    return {
      lang,
      t,
      f: formatters(lang),
      fail(err: unknown): string {
        const code = err instanceof ApiError ? err.code : 'unknown';
        // The API answers in English, often with more detail than our text for the code.
        if (lang === DEFAULT_LOCALE && !OWN_TEXT.has(code)) return failure(err);
        return t.errors[code] ?? t.errors.unknown!;
      },
    };
  }, [lang]);
}
export type Words = ReturnType<typeof useWords>;

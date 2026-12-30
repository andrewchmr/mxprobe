'use client';

import { Rich } from '@/components/rich';
import { useWords } from '@/hooks/use-words';
import type { ApiKey } from '@/lib/api';
import { Note, inlineLink } from './parts';

/** Says that a key waits for the decision of the owner. The buttons are on the keys page. */
export function UnconfirmedNote({ keys }: { keys: ApiKey[] | undefined }) {
  const { lang, t } = useWords();
  if (!keys?.some((k) => k.unconfirmed)) return null;
  return (
    <Note className="mb-6">
      <Rich text={t.unconfirmed} lang={lang} linkClass={inlineLink} />
    </Note>
  );
}

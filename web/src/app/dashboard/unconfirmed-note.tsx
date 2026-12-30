import Link from 'next/link';
import type { ApiKey } from '@/lib/api';
import { Note, inlineLink } from './parts';

/** Says that a key waits for the decision of the owner. The buttons are on the keys page. */
export function UnconfirmedNote({ keys }: { keys: ApiKey[] | undefined }) {
  if (!keys?.some((k) => k.unconfirmed)) return null;
  return (
    <Note className="mb-6">
      An API key was made for your address before you signed in here.{' '}
      <Link href="/dashboard/keys" className={inlineLink}>
        Keep it or revoke it
      </Link>{' '}
      before you buy credits.
    </Note>
  );
}

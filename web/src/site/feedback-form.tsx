'use client';

// The feedback form that was on the first landing page: POST /v1/feedback of the API.
import { useState, type FormEvent } from 'react';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n';
import { API_CALLS } from '@/lib/site';
import { track } from '@/lib/track';
import type { Texts } from '@/messages';

const field =
  'mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 shadow-xs focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-200';

export function FeedbackForm({ lang, words: w }: { lang: Locale; words: Texts['ui']['feedback'] }) {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState('');

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    setState('busy');
    setError('');
    try {
      const res = await fetch(`${API_CALLS}/v1/feedback`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: data.get('message'), ...(email ? { email } : {}) }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        throw new Error(body.message);
      }
      setState('done');
      track('feedback_ok');
    } catch (err) {
      setState('idle');
      // The API answers in English.
      setError((lang === DEFAULT_LOCALE && (err as Error).message) || w.failed);
      track('feedback_failed');
    }
  }

  return (
    <section className="border-t border-neutral-200 py-10">
      <h2 className="text-xl font-semibold tracking-tight">{w.title}</h2>
      {state === 'done' ? (
        <p role="status" className="mt-3 text-sm text-neutral-700">
          {w.done}
        </p>
      ) : (
        <form onSubmit={send} className="mt-4 max-w-xl space-y-4">
          <label className="block text-sm font-medium">
            {w.message}
            <textarea
              name="message"
              required
              rows={4}
              maxLength={2000}
              placeholder={w.placeholder}
              className={field}
            />
          </label>
          <label className="block text-sm font-medium">
            {w.email}
            <input name="email" type="email" autoComplete="email" className={field} />
          </label>
          <button
            type="submit"
            disabled={state === 'busy'}
            className="rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 disabled:opacity-60"
          >
            {state === 'busy' ? w.sending : w.send}
          </button>
          {error ? (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}

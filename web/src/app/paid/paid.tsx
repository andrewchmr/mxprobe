'use client';

import Link from 'next/link';
import { BrandMark } from '@/components/brand-mark';
import { PageLang } from '@/components/page-lang';
import { Rich } from '@/components/rich';
import { useWords } from '@/hooks/use-words';
import { localHref } from '@/lib/i18n';

export function Paid() {
  const { lang, t } = useWords();
  const w = t.paid;
  return (
    <>
      <PageLang lang={lang} title={w.title} />
      <Link
        href={localHref(lang, '/')}
        className="flex items-center gap-2 font-semibold tracking-tight"
      >
        <BrandMark />
        MX Probe
      </Link>
      <article className="site-prose site-prose-neutral max-w-none py-10 site-prose-headings:tracking-tight">
        <h1>{w.title}</h1>
        <p>{w.text}</p>
        <h2>{w.checkTitle}</h2>
        <p>
          <Rich text={w.check} lang={lang} />
        </p>
        <p className="text-sm text-neutral-500">
          <Rich text={w.late} lang={lang} />
        </p>
      </article>
    </>
  );
}

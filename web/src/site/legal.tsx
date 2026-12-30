// /terms and /privacy.
import { ProseTable } from '@/components/prose-page';
import { Rich } from '@/components/rich';
import { SitePage } from '@/components/site-page';
import { fill, formatters } from '@/lib/format';
import type { Locale } from '@/lib/i18n';
import type { LegalBlock } from '@/lib/prose';
import { texts } from '@/messages';

/** The day of the last change of the English text. Move it with each change. */
const UPDATED = { terms: '2026-12-30', privacy: '2026-12-30' };

function Block({ block, lang }: { block: LegalBlock; lang: Locale }) {
  if (typeof block === 'string')
    return (
      <p>
        <Rich text={block} lang={lang} />
      </p>
    );
  if (Array.isArray(block))
    return (
      <ul>
        {block.map((item) => (
          <li key={item}>
            <Rich text={item} lang={lang} />
          </li>
        ))}
      </ul>
    );
  return <ProseTable table={block} lang={lang} />;
}

export function Legal({ lang, name }: { lang: Locale; name: 'terms' | 'privacy' }) {
  const { legal } = texts(lang);
  const t = legal[name];
  return (
    <SitePage lang={lang} path={`/${name}`}>
      <article className="site-prose site-prose-neutral max-w-none py-10 site-prose-headings:tracking-tight">
        {/* "Datenschutzerklärung" is wider than a phone. */}
        <h1 className="wrap-break-word max-sm:hyphens-auto">{t.title}</h1>
        <p className="text-sm text-neutral-500">
          {fill(t.intro, { date: formatters(lang).date(UPDATED[name]) })}
        </p>
        {legal.translation ? (
          <p className="text-sm text-neutral-500">
            {/* This link goes to the English page, so it gets no language. */}
            <Rich text={fill(legal.translation, { href: `/${name}` })} lang="en" />
          </p>
        ) : null}
        {t.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.blocks.map((b, i) => (
              <Block key={i} block={b} lang={lang} />
            ))}
          </section>
        ))}
      </article>
    </SitePage>
  );
}

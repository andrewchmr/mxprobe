import type { ReactNode } from 'react';
import { CodeBlock, CopyLine } from '@/components/copy-line';
import { Rich } from '@/components/rich';
import { SitePage } from '@/components/site-page';
import type { Locale } from '@/lib/i18n';
import type { ProseText, Section } from '@/lib/prose';
import { texts } from '@/messages';

/** A body paragraph. One written as a fenced block is code: a `text` block is a line to copy,
 *  any other a code sample with a copy button. */
function Block({ text, lang }: { text: string; lang: Locale }) {
  const { copy, copied } = texts(lang).ui;
  const fenced = /^```(\w*)\n([\s\S]*)\n```$/.exec(text);
  if (!fenced)
    return (
      <p>
        <Rich text={text} lang={lang} />
      </p>
    );
  return fenced[1] === 'text' ? (
    <CopyLine text={fenced[2]!} words={{ copy, copied }} />
  ) : (
    <CodeBlock code={fenced[2]!} words={{ copy, copied }} />
  );
}

export function ProseTable({
  table,
  lang,
}: {
  table: NonNullable<Section['table']>;
  lang: Locale;
}) {
  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            {table.head.map((h, i) => (
              <th key={i}>
                <Rich text={h} lang={lang} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>
                  <Rich text={c} lang={lang} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The sections of a text page. */
export function ProseSections({ sections, lang }: { sections: Section[]; lang: Locale }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.heading} id={s.id} className="scroll-mt-6">
          <h2>{s.heading}</h2>
          {s.body.map((p, i) => (
            <Block key={i} text={p} lang={lang} />
          ))}
          {s.table ? <ProseTable table={s.table} lang={lang} /> : null}
          {s.after?.map((p, i) => (
            <Block key={i} text={p} lang={lang} />
          ))}
        </section>
      ))}
    </>
  );
}

/** A text page. `intro` comes before the sections, `children` after the article. */
export function ProsePage({
  lang,
  path,
  text,
  intro,
  children,
}: {
  lang: Locale;
  path: string;
  text: ProseText;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <SitePage lang={lang} path={path}>
      <article className="site-prose site-prose-neutral max-w-none py-10 site-prose-headings:tracking-tight">
        <h1>{text.title}</h1>
        <p className="text-sm text-neutral-500">
          <Rich text={text.lead} lang={lang} />
        </p>
        {intro}
        <ProseSections sections={text.sections} lang={lang} />
      </article>
      {children}
    </SitePage>
  );
}

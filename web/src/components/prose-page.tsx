import type { ReactNode } from 'react';
import type { Section } from '@/lib/pages';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { CodeBlock, CopyLine } from '@/components/copy-line';

/** Inline text that may carry `code` and [text](href) links, and nothing else.
 *  The section bodies are prose with the odd link; a Markdown runtime for that
 *  would be more machinery than the pages need. */
function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[3] !== undefined) parts.push(<code key={m.index}>{m[3]}</code>);
    else
      parts.push(
        <a key={m.index} href={m[2]}>
          {m[1]}
        </a>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Renders a paragraph that may carry `code` and [text](href) links. */
export function paragraph(text: string, key: number): ReactNode {
  return <p key={key}>{inline(text)}</p>;
}

/** A body paragraph. One written as a fenced block is code: a `text` block is a line to copy,
 *  any other a code sample with a copy button. */
function block(p: string, key: number): ReactNode {
  const fenced = /^```(\w*)\n([\s\S]*)\n```$/.exec(p);
  if (!fenced) return paragraph(p, key);
  return fenced[1] === 'text' ? (
    <CopyLine key={key} text={fenced[2]!} />
  ) : (
    <CodeBlock key={key} code={fenced[2]!} />
  );
}

/** The sections of a text page. */
export function ProseSections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.heading} id={s.id} className="scroll-mt-6">
          <h2>{s.heading}</h2>
          {s.body.map((p, i) => block(p, i))}
          {s.table ? (
            <div className="overflow-x-auto">
              <table>
                <thead>
                  <tr>
                    {s.table.head.map((h) => (
                      <th key={h}>{inline(h)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r, i) => (
                    <tr key={i}>
                      {r.map((c, j) => (
                        <td key={j}>{inline(c)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {s.after?.map((p, i) => block(p, i))}
        </section>
      ))}
    </>
  );
}

/** The article of a prose page: title, lead and sections, without the site's header and footer.
 *  ProsePage wraps it in them. */
export function ProseArticle({
  title,
  lead,
  sections,
}: {
  title: string;
  lead: string;
  sections: Section[];
}) {
  return (
    <article className="site-prose site-prose-neutral max-w-none py-10 site-prose-headings:tracking-tight">
      <h1>{title}</h1>
      <p className="text-sm text-neutral-500">{inline(lead)}</p>
      <ProseSections sections={sections} />
    </article>
  );
}

/** The shell of the text pages. `children` come after the sections, for example a form. */
export function ProsePage({
  title,
  lead,
  sections,
  children,
}: {
  title: string;
  lead: string;
  sections: Section[];
  children?: ReactNode;
}) {
  return (
    <main data-surface="site" className="mx-auto w-full max-w-5xl px-6">
      <SiteHeader />
      <ProseArticle title={title} lead={lead} sections={sections} />
      {children}
      <SiteFooter />
    </main>
  );
}

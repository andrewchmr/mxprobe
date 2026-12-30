// Text with `code`, **bold** and [text](address) links, and nothing else. All texts of the site are
// plain strings in src/messages, so a translation is a file of strings. A link to a page of this
// site gets the language of the reader.
import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import { fill } from '@/lib/format';
import { localHref, type Locale } from '@/lib/i18n';

const PATTERN = /\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*/g;
/** Files of the site: a plain link, not a page change of the router. */
const FILE = /\.(json|txt|xml|md)$/;

export function Rich({
  text,
  lang,
  values,
  linkClass,
  codeClass,
  newTab = false,
}: {
  text: string;
  lang: Locale;
  /** Values for {names} in the text. A value is shown as it is: it cannot make a link. */
  values?: Record<string, ReactNode>;
  linkClass?: string;
  codeClass?: string;
  /** Opens the links in a new tab (in the dashboard, for the docs). */
  newTab?: boolean;
}): ReactNode {
  const put = (s: string): ReactNode =>
    values
      ? s
          .split(/\{(\w+)\}/)
          .map((part, i) => (
            <Fragment key={i}>{i % 2 ? (values[part] ?? `{${part}}`) : part}</Fragment>
          ))
      : s;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(PATTERN)) {
    if (m.index > last)
      out.push(<Fragment key={`t${last}`}>{put(text.slice(last, m.index))}</Fragment>);
    const [all, label, address, code, bold] = m;
    if (code !== undefined) {
      out.push(
        <code key={m.index} className={codeClass}>
          {put(code)}
        </code>,
      );
    } else if (bold !== undefined) out.push(<strong key={m.index}>{put(bold)}</strong>);
    else {
      const href = localHref(lang, address!);
      const tab = newTab ? { target: '_blank', rel: 'noreferrer' } : {};
      out.push(
        href.startsWith('/') && !FILE.test(href) ? (
          <Link key={m.index} href={href} className={linkClass} {...tab}>
            {put(label!)}
          </Link>
        ) : (
          <a key={m.index} href={href} className={linkClass} {...tab}>
            {put(label!)}
          </a>
        ),
      );
    }
    last = m.index + all.length;
  }
  if (last < text.length) out.push(<Fragment key={`t${last}`}>{put(text.slice(last))}</Fragment>);
  return out;
}

/** The same text without marks, for JSON-LD, titles and labels. */
export function plain(text: string, values: Record<string, string | number> = {}): string {
  return fill(text, values).replace(
    PATTERN,
    (_, label, _href, code, bold) => label ?? code ?? bold,
  );
}

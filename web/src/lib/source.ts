import { defineDocs } from 'fumadocs-mdx/macro';
import { defineI18n } from 'fumadocs-core/i18n';
import { loader } from 'fumadocs-core/source';
import meta from '../../content/docs/meta.json';
import { DEFAULT_LOCALE, LOCALES, type Locale } from './i18n';

const docs = defineDocs({
  dir: 'content/docs',
  // Markdown text of every page, for /llms.txt, /llms-full.txt and /docs/<page>.md.
  docs: { postprocess: { includeProcessedMarkdown: true } },
});

// One file for each page and language: credits.mdx is English, credits.de.mdx is German. A page
// with no translation shows the English text.
const i18n = defineI18n({
  languages: [...LOCALES],
  defaultLanguage: DEFAULT_LOCALE,
  hideLocale: 'default-locale',
  parser: 'dot',
});

export const source = loader({
  baseUrl: '/docs',
  i18n,
  source: docs.toFumadocsSource(),
});

/** Pages in sidebar order (content/docs/meta.json): the docs column of the footer and the text
 *  views for agents. */
export function orderedPages(lang: Locale) {
  const order = (meta as { pages: string[] }).pages;
  const key = (p: { slugs: string[] }) => order.indexOf(p.slugs[0] ?? 'index');
  return [...source.getPages(lang)].sort((a, b) => key(a) - key(b));
}

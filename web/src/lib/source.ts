import { defineDocs } from 'fumadocs-mdx/macro';
import { loader } from 'fumadocs-core/source';
import meta from '../../content/docs/meta.json';

const docs = defineDocs({
  dir: 'content/docs',
  // Markdown text of every page, for /llms.txt, /llms-full.txt and /docs/<page>.md.
  docs: { postprocess: { includeProcessedMarkdown: true } },
});

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
});

/** Pages in sidebar order (content/docs/meta.json): the docs column of the footer and the text
 *  views for agents. */
export function orderedPages() {
  const order = (meta as { pages: string[] }).pages;
  const key = (p: { slugs: string[] }) => order.indexOf(p.slugs[0] ?? 'index');
  return [...source.getPages()].sort((a, b) => key(a) - key(b));
}

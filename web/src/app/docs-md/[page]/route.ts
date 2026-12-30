// The Markdown view of each docs page. scripts/postbuild.mjs moves the files to /docs/<page>.md:
// app/docs has a catch-all page, so a route handler cannot write there.
import { pageMarkdown } from '@/lib/llms';
import { source } from '@/lib/source';

export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = () =>
  source.getPages('en').map((p) => ({ page: `${p.slugs[0] ?? 'index'}.md` }));

export async function GET(_: Request, { params }: { params: Promise<{ page: string }> }) {
  const name = (await params).page.replace(/\.md$/, '');
  const text = await pageMarkdown(name === 'index' ? undefined : [name]);
  return text === null ? new Response('Not found', { status: 404 }) : new Response(text);
}

// The search index of the docs in one language, written at build time as a static file:
// /search-index/de.json. The search dialog loads it in the browser (components/docs-i18n.tsx).
import { createFromSource } from 'fumadocs-core/search/server';
import { LOCALES, isLocale } from '@/lib/i18n';
import { source } from '@/lib/source';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((l) => ({ lang: `${l}.json` }));

export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang.replace(/\.json$/, '');
  if (!isLocale(lang)) return new Response('Not found', { status: 404 });
  // The pages of one language only, and no language list: then the file is one simple index.
  const one: typeof source = Object.create(source, {
    getPages: { value: () => source.getPages(lang) },
    _i18n: { value: undefined },
  });
  return createFromSource(one, {
    language: lang === 'en' ? 'english' : 'multilingual',
  }).staticGET();
}

// The search index of the docs, written at build time as a static file. The
// search dialog loads it in the browser (see RootProvider in layout.tsx).
import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const revalidate = false;
export const { staticGET: GET } = createFromSource(source, { language: 'english' });

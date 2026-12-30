// The docs layout and page for each language. app/docs is English, app/[lang]/docs has the others.
import type { ComponentProps, ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { DocsI18n } from '@/components/docs-i18n';
import { HtmlLang } from '@/components/html-lang';
import { DEFAULT_LOCALE, localHref, type Locale } from '@/lib/i18n';
import { baseOptions } from '@/lib/layout.shared';
import { pageMarkdownUrl } from '@/lib/llms';
import { pageMetadata } from '@/lib/metadata';
import { source } from '@/lib/source';

export function DocsShell({ lang, children }: { lang: Locale; children: ReactNode }) {
  // display: contents, so the element that carries lang adds no box to the layout of the page.
  return (
    <div lang={lang} className="contents">
      <HtmlLang lang={lang} />
      <DocsI18n locale={lang}>
        <DocsLayout tree={source.getPageTree(lang)} {...baseOptions(lang)}>
          {children}
        </DocsLayout>
      </DocsI18n>
    </div>
  );
}

export async function DocsView({ lang, slug }: { lang: Locale; slug?: string[] }) {
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  // fumadocs-mdx 16 loads the content of a page when it renders.
  const { body: MDX, toc } = await page.data.load();
  // The links in the texts have no language, so a translation keeps them as they are.
  const Default = defaultMdxComponents.a;
  const a = ({ href, ...props }: ComponentProps<'a'>) => (
    <Default href={href && localHref(lang, href)} {...props} />
  );
  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={{ ...defaultMdxComponents, a }} />
      </DocsBody>
    </DocsPage>
  );
}

export function docsMetadata(lang: Locale, slug?: string[]): Metadata {
  const page = source.getPage(slug, lang);
  if (!page) notFound();
  const path = `/docs${page.slugs.map((s) => `/${s}`).join('')}`;
  const m = pageMetadata(lang, path, {
    title: page.data.title,
    description: page.data.description ?? '',
  });
  return {
    ...m,
    alternates: {
      ...m.alternates,
      // The Markdown views are in English only.
      ...(lang === DEFAULT_LOCALE ? { types: { 'text/markdown': pageMarkdownUrl(path) } } : {}),
    },
    openGraph: { ...m.openGraph, type: 'article' },
  };
}

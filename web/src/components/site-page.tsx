// The frame of every public page: header, content, footer.
import type { ReactNode } from 'react';
import { HtmlLang } from '@/components/html-lang';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import type { Locale } from '@/lib/i18n';

/** `path` is the address without a language, for the language menus. */
export function SitePage({
  lang,
  path,
  jsonLd,
  children,
}: {
  lang: Locale;
  path: string;
  jsonLd?: object;
  children: ReactNode;
}) {
  return (
    <main data-surface="site" lang={lang} className="mx-auto w-full max-w-5xl px-6">
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ '@context': 'https://schema.org', ...jsonLd }),
          }}
        />
      ) : null}
      <HtmlLang lang={lang} />
      <SiteHeader lang={lang} path={path} />
      {children}
      <SiteFooter lang={lang} path={path} />
    </main>
  );
}

// /use-cases and /use-cases/<name>.
import Link from 'next/link';
import { ProseSections } from '@/components/prose-page';
import { SitePage } from '@/components/site-page';
import { localHref, type Locale } from '@/lib/i18n';
import { SITE } from '@/lib/site';
import { USE_CASE_LINKS, USE_CASE_SLUGS, casePath, type UseCaseSlug } from '@/lib/use-cases';
import { texts } from '@/messages';

const button = {
  primary:
    'rounded-md bg-neutral-900 px-5 py-3 text-center text-sm font-medium text-white hover:bg-neutral-700 sm:py-2.5',
  secondary:
    'rounded-md border border-neutral-300 px-5 py-3 text-center text-sm font-medium hover:bg-neutral-100 sm:py-2.5',
};

function Buttons({ lang }: { lang: Locale }) {
  const w = texts(lang).ui.useCases;
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href="/login" className={button.primary}>
        {w.getKey}
      </Link>
      <Link href={localHref(lang, '/docs')} className={button.secondary}>
        {w.readDocs}
      </Link>
    </div>
  );
}

function Card({ lang, slug }: { lang: Locale; slug: UseCaseSlug }) {
  const { ui, useCases } = texts(lang);
  const c = useCases[slug];
  return (
    <li>
      <Link
        href={localHref(lang, casePath(slug))}
        className="group flex h-full flex-col rounded-lg border border-neutral-200 p-5 hover:border-neutral-400"
      >
        <h3 className="font-medium tracking-tight">{c.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-neutral-600">{c.short}</p>
        <span className="mt-4 text-sm font-medium text-neutral-900">
          {ui.useCases.readMore}{' '}
          <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </Link>
    </li>
  );
}

function Closing({ lang }: { lang: Locale }) {
  const w = texts(lang).ui.useCases;
  return (
    <section className="border-t border-neutral-200 py-14">
      <h2 className="text-2xl font-semibold tracking-tight">{w.tryTitle}</h2>
      <p className="mt-3 max-w-2xl text-neutral-600">{w.tryText}</p>
      <Buttons lang={lang} />
    </section>
  );
}

export function UseCases({ lang }: { lang: Locale }) {
  const { ui, useCases } = texts(lang);
  const w = ui.useCases;
  const url = (path: string) => `${SITE}${localHref(lang, path)}`;
  return (
    <SitePage
      lang={lang}
      path="/use-cases"
      jsonLd={{
        '@type': 'CollectionPage',
        '@id': `${url('/use-cases')}#webpage`,
        url: url('/use-cases'),
        name: w.title,
        description: w.description,
        isPartOf: { '@id': `${SITE}/#site` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: USE_CASE_SLUGS.map((slug, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: url(casePath(slug)),
            name: useCases[slug].title,
          })),
        },
      }}
    >
      <section className="py-12 sm:py-16">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{w.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-600">{w.lead}</p>
      </section>
      <ul className="grid gap-4 pb-14 sm:grid-cols-2">
        {USE_CASE_SLUGS.map((slug) => (
          <Card key={slug} lang={lang} slug={slug} />
        ))}
      </ul>
      <Closing lang={lang} />
    </SitePage>
  );
}

export function UseCase({ lang, slug }: { lang: Locale; slug: UseCaseSlug }) {
  const { ui, useCases } = texts(lang);
  const w = ui.useCases;
  const c = useCases[slug];
  const { endpoints, related } = USE_CASE_LINKS[slug];
  const url = (path: string) => `${SITE}${localHref(lang, path)}`;
  return (
    <SitePage
      lang={lang}
      path={casePath(slug)}
      jsonLd={{
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: ui.footer.useCases,
            item: url('/use-cases'),
          },
          { '@type': 'ListItem', position: 2, name: c.title, item: url(casePath(slug)) },
        ],
      }}
    >
      <section className="py-10 sm:py-14">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-600">{c.lead}</p>
        <Buttons lang={lang} />
        <p className="mt-4 text-sm text-neutral-500">{w.free}</p>
      </section>
      <div className="grid gap-10 border-t border-neutral-200 py-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article className="site-prose site-prose-neutral max-w-none min-w-0 site-prose-headings:tracking-tight">
          <ProseSections sections={c.sections} lang={lang} />
        </article>
        <aside className="lg:pt-10">
          <div className="rounded-lg border border-neutral-200 p-5 lg:sticky lg:top-6">
            <h2 className="text-sm font-medium">{w.calls}</h2>
            <ul className="mt-3 space-y-2">
              {endpoints.map((e) => (
                <li key={e}>
                  <code className="text-xs break-words text-neutral-700">{e}</code>
                </li>
              ))}
            </ul>
            <Link href="/reference" className="mt-4 inline-block text-sm underline">
              {w.reference}
            </Link>
          </div>
        </aside>
      </div>
      <section className="border-t border-neutral-200 py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">{w.more}</h2>
          <Link href={localHref(lang, '/use-cases')} className="text-sm underline">
            {w.all}
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {related.map((r) => (
            <Card key={r} lang={lang} slug={r} />
          ))}
        </ul>
      </section>
      <Closing lang={lang} />
    </SitePage>
  );
}

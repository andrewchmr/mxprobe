// Every public page in every language: /pricing is English, /de/pricing is German. The list of the
// pages is lib/public-pages.ts, and site/views.tsx has the view of each one.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEFAULT_LOCALE, LOCALES, isLocale, localHref, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { publicPages } from '@/lib/public-pages';
import { view } from '@/site/views';

export { viewport } from '../site-viewport';

export const dynamicParams = false;

export const generateStaticParams = () =>
  LOCALES.flatMap((lang) =>
    publicPages(lang).map((p) => ({
      path: localHref(lang, p.path).split('/').filter(Boolean),
    })),
  );

type Props = { params: Promise<{ path?: string[] }> };

async function find(params: Props['params']) {
  const parts = (await params).path ?? [];
  const prefixed = isLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE;
  const lang: Locale = prefixed ? (parts[0] as Locale) : DEFAULT_LOCALE;
  const path = `/${(prefixed ? parts.slice(1) : parts).join('/')}`;
  const page = publicPages(lang).find((p) => p.path === path);
  if (!page) notFound();
  return { lang, page };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, page } = await find(params);
  return pageMetadata(lang, page.path, page);
}

export default async function Page({ params }: Props) {
  const { lang, page } = await find(params);
  return view(lang, page.path);
}

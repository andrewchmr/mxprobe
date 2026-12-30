// One header for every public page: the landing page, status, pricing, comparisons, about, contact,
// terms and privacy. The API reference has no site header.
//
// Same links in the same order everywhere: Docs, Status, Pricing, the language menu and the key
// button. On a phone only the brand and the button show; the footer keeps every link.
import Link from 'next/link';
import { AccountLink } from '@/components/account-link';
import { BrandMark } from '@/components/brand-mark';
import { LangSwitch } from '@/components/lang-switch';
import { localHref, type Locale } from '@/lib/i18n';
import { texts } from '@/messages';

export function SiteHeader({ lang, path }: { lang: Locale; path: string }) {
  const w = texts(lang).ui.nav;
  const link = 'hover:text-neutral-900';
  return (
    <header className="flex items-center justify-between gap-x-6 py-5 sm:py-6">
      <Link
        href={localHref(lang, '/')}
        className="flex items-center gap-2 font-semibold tracking-tight"
      >
        <BrandMark />
        MX Probe
      </Link>
      <nav className="ml-auto hidden items-center gap-x-6 text-sm text-neutral-600 sm:flex">
        <Link href={localHref(lang, '/docs')} className={link}>
          {w.docs}
        </Link>
        <Link href={localHref(lang, '/status')} className={link}>
          {w.status}
        </Link>
        <Link href={localHref(lang, '/pricing')} className={link}>
          {w.pricing}
        </Link>
        <LangSwitch current={lang} path={path} />
      </nav>
      <AccountLink getKey={w.getKey} dashboard={w.dashboard} />
    </header>
  );
}

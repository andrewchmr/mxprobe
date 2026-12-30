// One header for every public page: the landing page, status, pricing, comparisons, about, contact,
// terms and privacy. The API reference has no site header.
//
// Same links in the same order everywhere: Docs, Status, Pricing and the key button. On a phone
// only the brand and the button show; the footer keeps every link.
import Link from 'next/link';
import { AccountLink } from '@/app/account-link';
import { BrandMark } from '@/components/brand-mark';

export function SiteHeader() {
  const link = 'hover:text-neutral-900';
  return (
    <header className="flex items-center justify-between gap-x-6 py-5 sm:py-6">
      <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
        <BrandMark />
        MX Probe
      </Link>
      <nav className="ml-auto hidden items-center gap-x-6 text-sm text-neutral-600 sm:flex">
        <Link href="/docs" className={link}>
          Docs
        </Link>
        <Link href="/status" className={link}>
          Status
        </Link>
        <Link href="/pricing" className={link}>
          Pricing
        </Link>
      </nav>
      <AccountLink />
    </header>
  );
}

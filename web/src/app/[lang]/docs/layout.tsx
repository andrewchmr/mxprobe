import type { ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';
import { DocsShell } from '@/site/docs';

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  return <DocsShell lang={(await params).lang as Locale}>{children}</DocsShell>;
}

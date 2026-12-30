'use client';

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { PageLang } from '@/components/page-lang';
import { useLocale } from '@/lib/use-locale';

export function PageHeader({
  icon: Icon,
  title,
  note,
  children,
}: {
  icon: LucideIcon;
  title: string;
  note?: string;
  children?: ReactNode;
}) {
  const lang = useLocale();
  return (
    <div className="mb-6 flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <PageLang lang={lang} title={title} />
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {/* The baseline of the h1 must be its text, not the bottom of the icon: the note aligns to it. */}
        <h1 className="flex items-baseline gap-2 text-lg font-medium">
          <Icon className="size-4 shrink-0 self-center text-muted-foreground" aria-hidden />
          {title}
        </h1>
        {note ? <p className="text-sm text-muted-foreground">{note}</p> : null}
      </div>
      {children}
    </div>
  );
}

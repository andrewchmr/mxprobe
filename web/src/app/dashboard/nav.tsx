'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from 'cn';
import {
  BookOpen,
  ChartLine,
  CreditCard,
  ExternalLink,
  House,
  KeyRound,
  type LucideIcon,
  Plug,
} from 'lucide-react';
import { useWords } from '@/hooks/use-words';
import { localHref } from '@/lib/i18n';
import type { AccountTexts } from '@/messages/en/account';

const items: {
  href: string;
  label: keyof AccountTexts['nav'];
  icon: LucideIcon;
  external?: boolean;
}[] = [
  { href: '/dashboard', label: 'home', icon: House },
  { href: '/dashboard/usage', label: 'usage', icon: ChartLine },
  { href: '/dashboard/keys', label: 'keys', icon: KeyRound },
  { href: '/dashboard/mcp', label: 'mcp', icon: Plug },
  { href: '/dashboard/billing', label: 'billing', icon: CreditCard },
  { href: '/docs', label: 'docs', icon: BookOpen, external: true },
];

export function Nav({ horizontal = false }: { horizontal?: boolean }) {
  const path = usePathname();
  const { lang, t } = useWords();
  return (
    <nav className={cn('flex gap-1', horizontal ? 'flex-row py-2' : 'flex-col')}>
      {items.map(({ href, label, icon: Icon, external }) => {
        const active = external
          ? false
          : href === '/dashboard'
            ? path === href
            : path.startsWith(href);
        return (
          <Link
            key={href}
            href={localHref(lang, href)}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm whitespace-nowrap transition-colors',
              active
                ? 'bg-accent font-medium text-accent-foreground'
                : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden />
            <span className="flex-1">{t.nav[label]}</span>
            {external ? (
              <ExternalLink className="size-3.5 text-muted-foreground/70" aria-hidden />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

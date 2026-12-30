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

const items: { href: string; label: string; icon: LucideIcon; external?: boolean }[] = [
  { href: '/dashboard', label: 'Home', icon: House },
  { href: '/dashboard/usage', label: 'Usage', icon: ChartLine },
  { href: '/dashboard/keys', label: 'API keys', icon: KeyRound },
  { href: '/dashboard/mcp', label: 'MCP', icon: Plug },
  { href: '/dashboard/billing', label: 'Billing', icon: CreditCard },
  { href: '/docs', label: 'Documentation', icon: BookOpen, external: true },
];

export function Nav({ horizontal = false }: { horizontal?: boolean }) {
  const path = usePathname();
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
            href={href}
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
            <span className="flex-1">{label}</span>
            {external ? (
              <ExternalLink className="size-3.5 text-muted-foreground/70" aria-hidden />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

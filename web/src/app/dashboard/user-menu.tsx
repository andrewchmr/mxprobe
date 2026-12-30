'use client';

import { useTheme } from 'next-themes';
import { cn } from 'cn';
import { ChevronsUpDown, LogOut, Monitor, Moon, Sun } from 'lucide-react';
import { api, auth } from '@/lib/api';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

/** The signed-in person. The API knows the address only; there is no name and no picture. */
export interface CurrentUser {
  email: string;
  name?: string | null;
  avatar?: string | null;
}

async function signOut() {
  await api('POST', '/v1/logout').catch(() => {});
  auth.clear();
  // A full page load on purpose: nothing of the account stays in the memory of the tab.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign('/');
}

const themes = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const;

/** Segmented light / dark / system switch. Rendered only inside the open menu, so no hydration gap. */
function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="grid grid-cols-3 overflow-hidden rounded-md border"
    >
      {themes.map(({ value, label, icon: Icon }) => {
        const on = (theme ?? 'system') === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              'flex h-8 items-center justify-center border-r last:border-r-0 transition-colors',
              on ? 'bg-accent text-foreground' : 'text-muted-foreground hover:bg-accent/60',
            )}
          >
            <Icon className="size-4" aria-hidden />
          </button>
        );
      })}
    </div>
  );
}

function initials(user: CurrentUser): string {
  const src = user.name ?? user.email;
  if (!src) return '';
  const parts = src.split(/[\s@._-]+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

export function UserMenu({ user, compact = false }: { user: CurrentUser; compact?: boolean }) {
  const avatar = user.avatar ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={user.avatar} alt="" className="size-8 rounded-full" referrerPolicy="no-referrer" />
  ) : (
    <span className="grid size-8 place-items-center rounded-full bg-foreground text-xs font-semibold text-background">
      {initials(user)}
    </span>
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={
          compact
            ? 'rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring'
            : 'flex w-full items-center gap-3 rounded-md px-2 py-2 text-left outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring'
        }
        aria-label="Account menu"
      >
        {avatar}
        {compact ? null : (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {user.name ?? (user.email || 'Account')}
              </span>
              {user.name ? (
                <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
              ) : null}
            </span>
            <ChevronsUpDown className="size-4 text-muted-foreground" aria-hidden />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side={compact ? 'bottom' : 'top'} className="w-56">
        <DropdownMenuLabel className="font-normal">
          <span className="block truncate text-sm font-medium">{user.name ?? 'Account'}</span>
          <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="p-1">
          <ThemeToggle />
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={signOut}>
          <LogOut aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

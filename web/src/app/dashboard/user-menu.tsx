'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { cn } from 'cn';
import { ChevronRight, ChevronsUpDown, Globe, LogOut, Monitor, Moon, Sun } from 'lucide-react';
import { api, auth } from '@/lib/api';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useWords } from '@/hooks/use-words';
import { LOCALES, LOCALE_NAMES } from '@/lib/i18n';
import { rememberLocale } from '@/lib/use-locale';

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
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
  { value: 'system', icon: Monitor },
] as const;

/** Segmented light / dark / system switch. Rendered only inside the open menu, so no hydration gap. */
function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useWords();
  return (
    <div
      role="radiogroup"
      aria-label={t.menu.theme}
      className="grid grid-cols-3 overflow-hidden rounded-md border"
    >
      {themes.map(({ value, icon: Icon }) => {
        const on = (theme ?? 'system') === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={t.menu[value]}
            title={t.menu[value]}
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

/** The seven languages, each named in itself. */
function LanguageChoices({ inset = false }: { inset?: boolean }) {
  const { lang } = useWords();
  return (
    <DropdownMenuRadioGroup value={lang}>
      {LOCALES.map((l) => (
        <DropdownMenuRadioItem
          key={l}
          value={l}
          lang={l}
          className={inset ? 'pl-8' : undefined}
          onSelect={() => rememberLocale(l)}
        >
          {LOCALE_NAMES[l]}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  );
}

/**
 * One row, "Language · English", in place of the whole list. On a wide screen the row opens the
 * list beside the menu. The compact menu sits in the phone header, where no side has room for a
 * second list, so there the row opens the list under itself.
 */
function LanguageMenu({ inline }: { inline: boolean }) {
  const { lang, t } = useWords();
  const [open, setOpen] = useState(false);
  const current = (
    <span lang={lang} className="ml-auto truncate pl-2 text-xs text-muted-foreground">
      {LOCALE_NAMES[lang]}
    </span>
  );
  if (inline) {
    return (
      <>
        <DropdownMenuItem
          aria-expanded={open}
          onSelect={(e) => {
            e.preventDefault();
            setOpen((o) => !o);
          }}
        >
          <Globe aria-hidden />
          {t.menu.language}
          {current}
          <ChevronRight className={cn('transition-transform', open && 'rotate-90')} aria-hidden />
        </DropdownMenuItem>
        {open ? <LanguageChoices inset /> : null}
      </>
    );
  }
  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        <Globe aria-hidden />
        {t.menu.language}
        {current}
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent className="w-40" aria-label={t.menu.language}>
        <LanguageChoices />
      </DropdownMenuSubContent>
    </DropdownMenuSub>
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
  const { t } = useWords();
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
        aria-label={t.menu.label}
      >
        {avatar}
        {compact ? null : (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {user.name ?? (user.email || t.menu.account)}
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
          <span className="block truncate text-sm font-medium">{user.name ?? t.menu.account}</span>
          <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="p-1">
          <ThemeToggle />
        </div>
        <DropdownMenuSeparator />
        <LanguageMenu inline={compact} />
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={signOut}>
          <LogOut aria-hidden />
          {t.menu.signOut}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

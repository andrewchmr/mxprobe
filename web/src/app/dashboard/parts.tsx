'use client';

// Small pieces that more than one dashboard page uses.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from 'cn';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { useWords } from '@/hooks/use-words';
import { fill } from '@/lib/format';
import { track } from '@/lib/track';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const tones = {
  ok: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  warn: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
  bad: 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400',
  plain: 'font-normal text-muted-foreground',
} as const;
export type Tone = keyof typeof tones;

/** A state word in a pill: green, amber, red or neutral. */
export function StateBadge({ tone = 'plain', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <Badge variant="outline" className={tones[tone]}>
      {children}
    </Badge>
  );
}

/** A message box: an error, a good result, or a neutral note. */
export function Note({
  tone = 'plain',
  children,
  className,
}: {
  tone?: 'error' | 'good' | 'plain';
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-md border px-3 py-2 text-sm',
        tone === 'error' && 'border-destructive/40 bg-destructive/10',
        tone === 'good' && 'border-emerald-600/30 bg-emerald-600/10',
        tone === 'plain' && 'bg-muted/50',
        className,
      )}
    >
      {children}
    </p>
  );
}

/** The failure of a read or of an action, when there is one. */
export function ErrorNote({ error, className }: { error?: Error | null; className?: string }) {
  const { fail } = useWords();
  if (!error) return null;
  return (
    <Note tone="error" className={className}>
      {fail(error)}
    </Note>
  );
}

/** A button that copies `value`. The tick shows only when the write succeeded. */
export function CopyButton({
  value,
  label,
  variant = 'outline',
  size = 'icon',
  event,
  className,
}: {
  value: string;
  /** What the button copies, for a screen reader. */
  label: string;
  variant?: 'outline' | 'ghost';
  size?: 'icon' | 'icon-sm';
  /** The name of the action in the page analytics. */
  event?: string;
  className?: string;
}) {
  const { t } = useWords();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      toast.error(t.common.copyFailed);
      return;
    }
    if (event) track(event);
    setCopied(true);
    toast.success(t.common.copied);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      className={className}
      onClick={copy}
      aria-label={fill(copied ? t.common.copiedWhat : t.common.copyWhat, { what: label })}
    >
      {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
    </Button>
  );
}

/** A value to copy, in one line: a key, a password, a command. */
export function Secret({ value, label, event }: { value: string; label: string; event?: string }) {
  return (
    <div className="flex items-center gap-2">
      {/* min-w-0: without it the flex item refuses to go under the width of the value
          and pushes the copy button off the side of a phone. */}
      <code className="min-w-0 flex-1 overflow-x-auto rounded-md border bg-muted px-3 py-2 font-mono text-sm whitespace-nowrap">
        {value}
      </code>
      <CopyButton value={value} label={label} event={event} />
    </div>
  );
}

/** A dark block for a command, like the code on the landing page. */
export function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg bg-neutral-950 p-4 font-mono text-[13px] leading-relaxed text-neutral-100">
      {children}
    </pre>
  );
}

/** The box that a list shows when it has no rows. */
export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed p-10 text-center">
      <p className="font-medium">{title}</p>
      {children ? <p className="mt-1 text-sm text-muted-foreground">{children}</p> : null}
    </div>
  );
}

/** Grey bars in the place of a page while its data is on the way. */
export function Loading({ rows = 3 }: { rows?: number }) {
  const { t } = useWords();
  return (
    <div className="space-y-4" aria-busy="true" aria-label={t.common.loading}>
      <Skeleton className="h-9 w-56" />
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-24 w-full" />
      ))}
    </div>
  );
}

export const inlineLink =
  'font-medium text-foreground underline underline-offset-4 hover:no-underline';
export const inlineCode = 'rounded bg-muted px-1.5 py-0.5 font-mono text-xs';

'use client';

import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { Ellipsis, KeyRound, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { api, type ApiKey } from '@/lib/api';
import { track } from '@/lib/track';
import { useAction, useLoad } from '@/hooks/use-api';
import { useWords } from '@/hooks/use-words';
import { Rich } from '@/components/rich';
import { fill } from '@/lib/format';
import { PageHeader } from '../page-header';
import { Empty, ErrorNote, Loading, Secret, StateBadge, inlineLink } from '../parts';

function CreateKeyButton({ disabled, onCreated }: { disabled: boolean; onCreated: () => void }) {
  const { lang, t } = useWords();
  const w = t.keys;
  const [open, setOpen] = useState(false);
  const [fresh, setFresh] = useState<string | null>(null);
  const { busy, error, run, clear } = useAction();

  function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get('name') ?? '').trim();
    void run(async () => {
      const out = await api<{ api_key: string }>('POST', '/v1/keys', name ? { name } : {});
      setFresh(out.api_key);
      track('key_created');
      onCreated();
    });
  }

  function close(next: boolean) {
    setOpen(next);
    if (!next) {
      setFresh(null);
      clear();
    }
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogTrigger asChild>
        <Button disabled={disabled}>
          <Plus aria-hidden />
          {w.create}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        {fresh ? (
          <>
            <DialogHeader>
              <DialogTitle>{w.newTitle}</DialogTitle>
              <DialogDescription>{w.newText}</DialogDescription>
            </DialogHeader>
            <Secret value={fresh} label={w.key} event="key_copied" />
            <DialogFooter>
              <Button onClick={() => close(false)}>{w.done}</Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={create} className="contents">
            <DialogHeader>
              <DialogTitle>{w.createTitle}</DialogTitle>
              <DialogDescription>
                <Rich text={w.createText} lang={lang} />
              </DialogDescription>
            </DialogHeader>
            <ErrorNote error={error} />
            <div className="grid gap-2">
              <Label htmlFor="key-name">{w.name}</Label>
              <Input
                id="key-name"
                name="name"
                placeholder={w.namePlaceholder}
                maxLength={60}
                autoComplete="off"
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => close(false)}>
                {t.common.cancel}
              </Button>
              <Button type="submit" disabled={busy}>
                {w.create}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function KeysView() {
  const { lang, t, f } = useWords();
  const w = t.keys;
  const { data, error, reload } = useLoad('keys', () =>
    api<{ keys: ApiKey[]; max: number }>('GET', '/v1/keys'),
  );
  const { busy, error: failed, run } = useAction();
  // The key that the dialog asks about, before it is revoked.
  const [asked, setAsked] = useState<ApiKey | null>(null);
  if (error) return <ErrorNote error={error} />;
  if (!data) return <Loading />;

  const { keys, max } = data;
  const waiting = keys.filter((k) => k.unconfirmed);

  const revoke = (k: ApiKey) =>
    run(async () => {
      await api('DELETE', `/v1/keys/${k.id}`);
      toast.success(w.revoked);
      await reload();
    });
  const keep = (k: ApiKey) =>
    run(async () => {
      await api('POST', `/v1/keys/${k.id}/confirm`, {});
      toast.success(w.kept);
      await reload();
    });

  return (
    <>
      <PageHeader icon={KeyRound} title={w.title}>
        <CreateKeyButton disabled={keys.length >= max} onCreated={() => void reload()} />
      </PageHeader>
      <ErrorNote error={failed} className="mb-4" />

      {waiting.map((k) => (
        <section
          key={k.id}
          className="mb-6 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4"
        >
          <h2 className="font-medium">{w.yoursTitle}</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
            <Rich
              text={w.yoursText}
              lang={lang}
              values={{
                prefix: <code className="font-mono text-xs">{k.prefix}…</code>,
                date: f.date(k.created_at),
              }}
            />
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" disabled={busy} onClick={() => void keep(k)}>
              {w.keep}
            </Button>
            <Button size="sm" variant="outline" disabled={busy} onClick={() => setAsked(k)}>
              {w.revokeThe}
            </Button>
          </div>
        </section>
      ))}

      {keys.length === 0 ? (
        <Empty title={w.emptyTitle}>{w.emptyText}</Empty>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{w.name}</TableHead>
              <TableHead>{w.status}</TableHead>
              <TableHead>{w.secret}</TableHead>
              <TableHead>{w.created}</TableHead>
              <TableHead>{w.lastUsed}</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {keys.map((k) => (
              <TableRow key={k.id}>
                <TableCell className="font-medium">
                  {k.name || <span className="text-muted-foreground">{w.unnamed}</span>}
                </TableCell>
                <TableCell>
                  {k.unconfirmed ? (
                    <StateBadge tone="warn">{w.waits}</StateBadge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    >
                      {w.active}
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                    {k.prefix}…
                  </code>
                </TableCell>
                <TableCell className="text-muted-foreground tabular-nums">
                  {f.date(k.created_at)}
                </TableCell>
                <TableCell className="text-muted-foreground tabular-nums">
                  {k.last_used_at ? f.date(k.last_used_at) : t.common.neverUsed}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={fill(w.actionsFor, { name: k.name || k.prefix })}
                      >
                        <Ellipsis aria-hidden />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        variant="destructive"
                        disabled={busy}
                        onSelect={() => setAsked(k)}
                      >
                        {w.revoke}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog open={asked !== null} onOpenChange={(open) => !open && setAsked(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{w.revokeTitle}</DialogTitle>
            <DialogDescription>
              {asked ? fill(w.revokeText, { name: asked.name || asked.prefix }) : ''}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setAsked(null)}>
              {t.common.cancel}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                if (asked) void revoke(asked);
                setAsked(null);
              }}
            >
              {w.revoke}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <p className="mt-8 text-sm text-muted-foreground">
        <Rich text={w.foot} lang={lang} linkClass={inlineLink} values={{ max }} />
      </p>
    </>
  );
}

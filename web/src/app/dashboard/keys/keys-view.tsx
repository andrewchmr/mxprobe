'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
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
import { date } from '../format';
import { PageHeader } from '../page-header';
import { Empty, ErrorNote, Loading, Secret, StateBadge, inlineLink } from '../parts';

function CreateKeyButton({ disabled, onCreated }: { disabled: boolean; onCreated: () => void }) {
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
          Create key
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        {fresh ? (
          <>
            <DialogHeader>
              <DialogTitle>Your new key</DialogTitle>
              <DialogDescription>
                Copy it now. It is shown once and only a hash is stored.
              </DialogDescription>
            </DialogHeader>
            <Secret value={fresh} label="key" event="key_copied" />
            <DialogFooter>
              <Button onClick={() => close(false)}>Done</Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={create} className="contents">
            <DialogHeader>
              <DialogTitle>Create API key</DialogTitle>
              <DialogDescription>
                Send it as <code>Authorization: Bearer</code>. All keys use the same credits.
              </DialogDescription>
            </DialogHeader>
            <ErrorNote error={error} />
            <div className="grid gap-2">
              <Label htmlFor="key-name">Name</Label>
              <Input
                id="key-name"
                name="name"
                placeholder="For example laptop or prod"
                maxLength={60}
                autoComplete="off"
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => close(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={busy}>
                Create key
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function KeysView() {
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
      toast.success('Key revoked');
      await reload();
    });
  const keep = (k: ApiKey) =>
    run(async () => {
      await api('POST', `/v1/keys/${k.id}/confirm`, {});
      toast.success('Key kept');
      await reload();
    });

  return (
    <>
      <PageHeader icon={KeyRound} title="API keys">
        <CreateKeyButton disabled={keys.length >= max} onCreated={() => void reload()} />
      </PageHeader>
      <ErrorNote error={failed} className="mb-4" />

      {waiting.map((k) => (
        <section
          key={k.id}
          className="mb-6 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4"
        >
          <h2 className="font-medium">Is this key yours?</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
            The key <code className="font-mono text-xs">{k.prefix}…</code> was made on{' '}
            {date(k.created_at)} with a signup by API, before this address was proved. If you or
            your agent made it, keep it. If not, another person used your address: revoke the key.
            You can buy credits after you decide.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" disabled={busy} onClick={() => void keep(k)}>
              Keep the key
            </Button>
            <Button size="sm" variant="outline" disabled={busy} onClick={() => setAsked(k)}>
              Revoke the key
            </Button>
          </div>
        </section>
      ))}

      {keys.length === 0 ? (
        <Empty title="No API keys yet">Create one to start sending requests.</Empty>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Secret key</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Last used</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {keys.map((k) => (
              <TableRow key={k.id}>
                <TableCell className="font-medium">
                  {k.name || <span className="text-muted-foreground">Unnamed</span>}
                </TableCell>
                <TableCell>
                  {k.unconfirmed ? (
                    <StateBadge tone="warn">Waits for you</StateBadge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    >
                      Active
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                    {k.prefix}…
                  </code>
                </TableCell>
                <TableCell className="text-muted-foreground tabular-nums">
                  {date(k.created_at)}
                </TableCell>
                <TableCell className="text-muted-foreground tabular-nums">
                  {k.last_used_at ? date(k.last_used_at) : 'Never'}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Actions for ${k.name || k.prefix}`}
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
                        Revoke key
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
            <DialogTitle>Revoke this key?</DialogTitle>
            <DialogDescription>
              {asked
                ? `Each program that uses ${asked.name || asked.prefix} stops at once. You cannot undo this. Your credits stay.`
                : ''}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setAsked(null)}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                if (asked) void revoke(asked);
                setAsked(null);
              }}
            >
              Revoke key
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <p className="mt-8 text-sm text-muted-foreground">
        To use a key with Claude Code, Cursor or another MCP client, see{' '}
        <Link href="/dashboard/mcp" className={inlineLink}>
          MCP
        </Link>
        . You can have {max} keys, for example one for each agent.
      </p>
    </>
  );
}

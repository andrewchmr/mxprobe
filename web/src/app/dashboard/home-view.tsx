'use client';

import Link from 'next/link';
import { ArrowRight, House } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api, type ApiKey, type Usage } from '@/lib/api';
import { API } from '@/lib/site';
import { useLoad } from '@/hooks/use-api';
import { useAccount } from './account';
import { num } from './format';
import { PageHeader } from './page-header';
import { CopyButton, ErrorNote, Loading } from './parts';
import { UnconfirmedNote } from './unconfirmed-note';

const SAMPLE = `curl ${API}/v1/verify \\
  -H "Authorization: Bearer mxp_..." \\
  -H "Content-Type: application/json" \\
  -d '{"email": "hello@example.com"}'`;

export function HomeView() {
  const { account } = useAccount();
  const { data, error } = useLoad('home', async () => {
    const [keys, usage] = await Promise.all([
      api<{ keys: ApiKey[] }>('GET', '/v1/keys'),
      api<Usage>('GET', '/v1/usage?days=30'),
    ]);
    return { keys: keys.keys, usage };
  });
  if (error) return <ErrorNote error={error} />;
  if (!account || !data) return <Loading />;

  const { keys, usage } = data;
  return (
    <>
      <PageHeader icon={House} title="Home" />
      <UnconfirmedNote keys={keys} />

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat label="Balance" value={num(account.credits)} unit="credits" />
        <Stat label="Rate limit" value={num(account.checks_per_minute)} unit="checks per minute" />
        <Stat
          label="Last 30 days"
          value={num(usage.total.requests)}
          unit={`requests, ${num(usage.total.credits)} credits`}
        />
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Make your first request</CardTitle>
            <CardDescription>
              {keys.length === 0
                ? 'You have no API key yet. Create one, then run this.'
                : `You have ${keys.length} active ${keys.length === 1 ? 'key' : 'keys'}. Put one in this command.`}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <pre className="overflow-x-auto rounded-lg bg-neutral-950 p-4 pr-12 text-[13px] leading-relaxed text-neutral-100">
                {SAMPLE}
              </pre>
              <CopyButton
                value={SAMPLE}
                label="the curl command"
                variant="ghost"
                size="icon-sm"
                event="sample_copied"
                className="absolute top-2 right-2 bg-neutral-950 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link href="/dashboard/keys">
                  {keys.length === 0 ? 'Create a key' : 'Manage keys'}
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link href="/docs" target="_blank" rel="noreferrer">
                  Quickstart
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Credits</CardTitle>
            <CardDescription>
              One credit is one address checked. A check whose mail server could not be reached is
              refunded. Credits never expire.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <Row href="/dashboard/usage" label="Requests and credits per day" />
              <Row href="/dashboard/billing" label="Buy credits, payments and credit history" />
              <Row href="/status" label="Public status of the API and the probe" external />
            </ul>
          </CardContent>
        </Card>
      </section>
    </>
  );
}

function Stat({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-3xl tabular-nums">{value}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">{unit}</CardContent>
    </Card>
  );
}

function Row({ href, label, external }: { href: string; label: string; external?: boolean }) {
  return (
    <li>
      <Link
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className="group flex items-center justify-between rounded-md border px-3 py-2 hover:bg-accent/60"
      >
        {label}
        <ArrowRight
          className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </li>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { highlight } from 'fumadocs-core/highlight';
import { Plug } from 'lucide-react';
import { KEY_PLACEHOLDER, SETUP_TABS } from '@/lib/mcp-setup';
import { PageHeader } from '../page-header';
import { SetupPanel, type Blocks } from './setup-panel';

export const metadata: Metadata = { title: 'MCP' };

// Shiki, one dark theme, as on the landing page: the blocks stay dark in both site themes because
// each token carries its own colour, so the <pre> keeps the padding and drops the background.
const shiki = {
  theme: 'github-dark-default',
  components: {
    pre: (props: React.ComponentProps<'pre'>) => (
      <pre className="w-fit min-w-full px-4 py-3 font-mono text-[13px] leading-relaxed text-neutral-100">
        {props.children}
      </pre>
    ),
  },
} as const;

const link = 'font-medium text-foreground underline underline-offset-4 hover:no-underline';

export default async function Mcp() {
  // Highlighting happens at build time, so the tab strip receives finished nodes and the browser
  // gets no highlighter.
  const blocks = await highlightAll();

  return (
    <>
      <PageHeader
        icon={Plug}
        title="MCP"
        note="Give email verification to your agent in one line"
      />

      <SetupPanel blocks={blocks} />

      <div className="mt-6 space-y-2 text-sm text-muted-foreground">
        <p>
          Where a block shows <code className="font-mono text-[13px]">{KEY_PLACEHOLDER}</code>, put{' '}
          <Link href="/dashboard/keys" className={link}>
            an API key
          </Link>
          . Make one key for each agent, so that you can revoke one alone. Without a key, the server
          does the free DNS check only.
        </p>
        <p>
          The server runs on your machine and calls api.mxprobe.dev. The{' '}
          <Link href="/docs/mcp" target="_blank" rel="noreferrer" className={link}>
            MCP docs
          </Link>{' '}
          list each tool, and{' '}
          <a href="/llms.txt" target="_blank" rel="noreferrer" className={link}>
            llms.txt
          </a>{' '}
          has the API on one page for an agent.
        </p>
      </div>
    </>
  );
}

/** Every command in SETUP_TABS, highlighted, keyed as the panel looks them up. */
async function highlightAll(): Promise<Blocks> {
  const entries = await Promise.all(
    SETUP_TABS.flatMap((tab) =>
      tab.commands.map(
        async (command, i) =>
          [
            `${tab.id}-${i}`,
            await highlight(command.value, { lang: command.lang, ...shiki }),
          ] as const,
      ),
    ),
  );
  return Object.fromEntries(entries);
}

import type { Metadata } from 'next';
import { highlight } from 'fumadocs-core/highlight';
import { SETUP_TABS } from '@/lib/mcp-setup';
import { McpView } from './mcp-view';
import type { Blocks } from './setup-panel';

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

export default async function Mcp() {
  // Highlighting happens at build time, so the tab strip receives finished nodes and the browser
  // gets no highlighter.
  return <McpView blocks={await highlightAll()} />;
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

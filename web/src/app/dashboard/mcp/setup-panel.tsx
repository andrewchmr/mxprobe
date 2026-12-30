'use client';

// The tab strip on Dashboard → MCP. Presentation only: the commands come from @/lib/mcp-setup, the
// words around them from the messages, and the highlighted code arrives already rendered from the server page,
// so this file cannot change what anyone is told to paste.
//
// ONE PANEL IS RENDERED, not six with five hidden. The route is behind the sign-in check of the
// dashboard, so no crawler reads it and the hidden panels would be DOM nobody can reach.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from 'cn';
import {
  Bot,
  Check,
  Code,
  Copy,
  FileJson,
  Laptop,
  Plug,
  Sparkles,
  SquareTerminal,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useWords } from '@/hooks/use-words';
import { fill } from '@/lib/format';
import { track } from '@/lib/track';
import { SETUP_TABS, type SetupTabId } from '@/lib/mcp-setup';

/** Keyed by the tab union, so a tab added to the setup module cannot arrive here without an icon. */
const ICONS: Record<SetupTabId, LucideIcon> = {
  'claude-code': SquareTerminal,
  connectors: Plug,
  chatgpt: Bot,
  config: FileJson,
  codex: Code,
  local: Laptop,
};

/** Highlighted code for every command, keyed `${tab.id}-${index}` by the server page. */
export type Blocks = Record<string, ReactNode>;

export function SetupPanel({ blocks }: { blocks: Blocks }) {
  const [activeId, setActiveId] = useState<SetupTabId>('claude-code');
  const active = SETUP_TABS.find((tab) => tab.id === activeId)!;
  const { t } = useWords();
  const w = t.mcp;
  const words = w.setup[active.id];

  return (
    <div className="overflow-hidden rounded-lg border">
      {/* Scrolls sideways rather than wrapping: six labels do not fit on a phone, and a
          wrapped tab strip reads as two rows of unrelated buttons. */}
      <div role="tablist" aria-label={w.tabs} className="flex gap-1 overflow-x-auto border-b p-1.5">
        {SETUP_TABS.map((tab) => {
          const Icon = ICONS[tab.id];
          const selected = tab.id === active.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`mcp-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`mcp-panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                'inline-flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm whitespace-nowrap transition-colors',
                selected
                  ? 'bg-accent font-medium text-accent-foreground'
                  : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
              )}
            >
              <Icon className="size-4" aria-hidden />
              {w.setup[tab.id].label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`mcp-panel-${active.id}`}
        aria-labelledby={`mcp-tab-${active.id}`}
        className="p-4 md:p-6"
      >
        <p className="text-sm text-muted-foreground">{words.blurb}</p>

        <div className="mt-5 space-y-5">
          {active.commands.map((command, i) => (
            <div key={i}>
              <CopyRow label={words.commands[i]!} value={command.value} />
              {/* Dark in both site themes, like the code on the landing page: every token
                  carries its own colour. Scrolls sideways, because a wrapped command reads as
                  two commands and gets pasted as one broken one. */}
              <div className="mt-2 overflow-hidden rounded-lg border border-neutral-200 bg-[#0d1117] dark:border-neutral-800">
                <div className="overflow-x-auto">{blocks[`${active.id}-${i}`]}</div>
              </div>
            </div>
          ))}
        </div>

        {/* The same closing move on every tab, because what to do after connecting does not
            depend on which client you connected. */}
        <div className="mt-6 border-t pt-5">
          <p className="flex items-center gap-2 text-sm font-medium">
            <Sparkles className="size-4 text-muted-foreground" aria-hidden />
            {w.thenTell}
          </p>
          <CopyRow label={w.firstPromptLabel} value={w.firstPrompt} />
          {/* Prose, so it WRAPS and stays on the page background: a paragraph in a dark
              terminal block reads as something to run. */}
          <p className="mt-2 rounded-lg border bg-muted/30 px-3 py-2.5 font-mono text-[13px] leading-relaxed whitespace-pre-wrap">
            {w.firstPrompt}
          </p>
        </div>
      </div>
    </div>
  );
}

/** The label above a block, with the copy button on the far side so it never covers the value. */
function CopyRow({ label, value }: { label: string; value: string }) {
  const { t } = useWords();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // The tick is shown only when the write SUCCEEDED. Clipboard access can be refused, and when it
  // is, the reader has to be told rather than shown a tick over nothing.
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      toast.error(t.common.copyFailed);
      return;
    }
    track('mcp_config_copied');
    setCopied(true);
    toast.success(t.common.copied);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-center justify-between gap-3">
      {/* Not uppercased: a label can be a file path, and ~/.CODEX/CONFIG.TOML is a path nobody
          has. Mono and wide-tracked carries the eyebrow on its own. */}
      <p className="font-mono text-[11px] tracking-wide text-muted-foreground">{label}</p>
      <Button
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground hover:text-foreground"
        onClick={copy}
        aria-label={fill(copied ? t.common.copiedWhat : t.common.copyWhat, { what: label })}
      >
        {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
      </Button>
    </div>
  );
}

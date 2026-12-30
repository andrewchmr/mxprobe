'use client';

// The tab strip under "One request" on the landing page. Presentation only: the
// samples and their highlighted code come from request-sample.tsx on the server,
// so this file cannot change what anyone is told to paste.
//
// Plain Tailwind and no toast: the landing page has no Toaster mounted, and a
// "Copied" tick on the button says enough.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

export type SampleTab = {
  id: string;
  label: string;
  /** Shiki grammar. */
  lang: 'bash' | 'ts' | 'python';
  /** The raw text, for the copy button. */
  code: string;
};

export function SampleTabs({
  tabs,
  panels,
  response,
  words: w,
}: {
  tabs: SampleTab[];
  /** Highlighted code, keyed by tab id. */
  panels: Record<string, ReactNode>;
  response: ReactNode;
  words: { tabs: string; copy: string; copied: string; copyLabel: string; response: string };
}) {
  const [activeId, setActiveId] = useState(tabs[0]!.id);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0]!;
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(active.code);
    } catch {
      return; // refused; the text is still selectable
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mt-6 overflow-hidden rounded-lg border border-neutral-200 bg-[#0d1117]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-2">
        {/* Scrolls sideways rather than wrapping: four labels do not fit on a phone. */}
        <div role="tablist" aria-label={w.tabs} className="flex overflow-x-auto">
          {tabs.map((t) => {
            const selected = t.id === active.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`sample-tab-${t.id}`}
                aria-selected={selected}
                aria-controls="sample-panel"
                onClick={() => {
                  setActiveId(t.id);
                  setCopied(false);
                }}
                className={
                  'shrink-0 border-b-2 px-3 py-3 text-sm whitespace-nowrap transition-colors ' +
                  (selected
                    ? 'border-blue-400 font-medium text-white'
                    : 'border-transparent text-neutral-400 hover:text-neutral-200')
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? w.copied : w.copyLabel}
          className="my-1.5 inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1 text-xs text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
        >
          {copied ? (
            <Check className="size-3.5" aria-hidden />
          ) : (
            <Copy className="size-3.5" aria-hidden />
          )}
          {copied ? w.copied : w.copy}
        </button>
      </div>

      <div
        role="tabpanel"
        id="sample-panel"
        aria-labelledby={`sample-tab-${active.id}`}
        className="overflow-x-auto"
      >
        {panels[active.id]}
      </div>

      <div className="border-t border-white/10 px-5 pt-3 font-mono text-[11px] tracking-wide text-neutral-500">
        {w.response}
      </div>
      <div className="overflow-x-auto">{response}</div>
    </div>
  );
}

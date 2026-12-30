'use client';

// Text to copy, as the code blocks in the docs. CopyLine is one line in a light box; CodeBlock is a
// code sample. Prose pages show them for a body paragraph written as a fenced block (see
// ProsePage).
//
// CopyLine uses plain spans, not <pre>/<code>: the site's prose styles would paint those as code.

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** Copies a text; `copied` is true for 2 seconds after. */
function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // refused; the text is still selectable
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }
  return { copied, copy };
}

/** The words of the button. */
export interface CopyWords {
  copy: string;
  copied: string;
}

export function CopyLine({ text, words }: { text: string; words: CopyWords }) {
  const { copied, copy } = useCopy(text);
  return (
    <div className="my-5 flex items-start gap-3 rounded-lg border border-neutral-200 bg-neutral-50 py-3 pr-2 pl-4">
      <span className="min-w-0 flex-1 font-mono text-[13px] leading-6 break-words text-neutral-900">
        {text}
      </span>
      <button
        type="button"
        onClick={copy}
        data-umami-event="copy-line"
        aria-label={copied ? words.copied : words.copy}
        title={copied ? words.copied : words.copy}
        className="shrink-0 rounded-md p-1.5 text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-neutral-900"
      >
        {copied ? (
          <Check className="size-4" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
      </button>
    </div>
  );
}

export function CodeBlock({ code, words }: { code: string; words: CopyWords }) {
  const { copied, copy } = useCopy(code);
  return (
    <div className="relative my-5">
      <pre className="my-0 pr-12">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        data-umami-event="copy-code"
        aria-label={copied ? words.copied : words.copy}
        title={copied ? words.copied : words.copy}
        className="absolute top-2 right-2 rounded-md p-1.5 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        {copied ? (
          <Check className="size-4" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
      </button>
    </div>
  );
}

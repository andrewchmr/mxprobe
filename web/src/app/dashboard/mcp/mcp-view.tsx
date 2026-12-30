'use client';

import { Plug } from 'lucide-react';
import { Rich } from '@/components/rich';
import { useWords } from '@/hooks/use-words';
import { KEY_PLACEHOLDER } from '@/lib/mcp-setup';
import { PageHeader } from '../page-header';
import { inlineLink } from '../parts';
import { SetupPanel, type Blocks } from './setup-panel';

export function McpView({ blocks }: { blocks: Blocks }) {
  const { lang, t } = useWords();
  const key = <code className="font-mono text-[13px]">{KEY_PLACEHOLDER}</code>;
  return (
    <>
      <PageHeader icon={Plug} title={t.mcp.title} note={t.mcp.note} />
      <SetupPanel blocks={blocks} />
      <div className="mt-6 space-y-2 text-sm text-muted-foreground">
        <p>
          <Rich text={t.mcp.afterKey} lang={lang} linkClass={inlineLink} values={{ key }} />
        </p>
        <p>
          <Rich text={t.mcp.afterDocs} lang={lang} linkClass={inlineLink} newTab />
        </p>
      </div>
    </>
  );
}

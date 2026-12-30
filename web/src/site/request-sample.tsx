import { highlight } from 'fumadocs-core/highlight';
import { SampleTabs, type SampleTab } from './sample-tabs';
import { KEY_PLACEHOLDER, MCP_ADD } from '@/lib/mcp-setup';
import type { Texts } from '@/messages';

// The same check, four ways. Whichever route a reader already uses is one click away, and the
// answer under the tabs is the same at the same price, which is the point the section makes.
//
// The key is a VISIBLE placeholder: these lines exist to be copied and run, and an ellipsis pastes
// as a key that the API refuses.

/** The key in each sample is a link to the login page, where the key comes from.
 *  `mark` is the substring to wrap; Shiki splits the token around it. */
type Sample = SampleTab & { mark?: string };

const samples: Sample[] = [
  {
    id: 'curl',
    label: 'cURL',
    lang: 'bash',
    mark: KEY_PLACEHOLDER,
    code: `curl https://api.mxprobe.dev/v1/verify \\
  -H "Authorization: Bearer ${KEY_PLACEHOLDER}" \\
  -H "Content-Type: application/json" \\
  -d '{"emails": ["hello@example.com"]}'`,
  },
  {
    id: 'node',
    label: 'Node',
    lang: 'ts',
    mark: 'MXPROBE_API_KEY',
    code: `import { createClient } from 'mxprobe'; // npm install mxprobe

const client = createClient({ apiKey: process.env.MXPROBE_API_KEY });
const { results } = await client.verify(['hello@example.com']);

for (const r of results) console.log(r.email, r.action, r.reason);`,
  },
  {
    id: 'cli',
    label: '',
    lang: 'bash',
    code: `# Once: get a key. It is saved on your machine.
npx mxprobe signup you@company.com

# Dead domains are found for free. The other addresses go to the mailbox check.
npx mxprobe check --hosted --json hello@example.com`,
  },
  {
    id: 'mcp',
    label: 'Claude (MCP)',
    lang: 'bash',
    code: `# Connect once, then sign in with /mcp in Claude Code. There is no key to copy.
${MCP_ADD}

# Then ask. The agent calls the verify_email tool.
claude "Can hello@example.com receive mail? Check it with mxprobe."`,
  },
];

const response = `{
  "results": [
    {
      "email": "hello@example.com",
      "action": "send",          // send, hold or kill
      "verdict": "OK",
      "reason": "mailbox accepted by aspmx.l.google.com",
      "checks": {
        "syntax": true,
        "mx": "aspmx.l.google.com",
        "provider": "google_workspace",
        "smtp": "accepted",
        "catch_all": false
      }
    }
  ],
  "summary": { "send": 1, "hold": 0, "kill": 0, "total": 1 },
  "credits_used": 1,             // 1 credit per address
  "credits_left": 99
}`;

// Shiki, one dark theme: the card stays dark on the light landing page. Every token carries
// its own colour, so the <pre> keeps the padding and drops the theme background.
const shiki = {
  theme: 'github-dark-default',
  components: {
    pre: (props: React.ComponentProps<'pre'>) => (
      <pre className="w-fit min-w-full px-5 py-4 font-mono text-[13px] leading-relaxed">
        {props.children}
      </pre>
    ),
  },
} as const;

/** The key, as a pill that links to the login page. Where the key comes from is
 *  the one thing a reader of this block does not have yet. */
function keyLink(s: Sample, title: string) {
  if (!s.mark) return [];
  const start = s.code.indexOf(s.mark);
  return [
    {
      start,
      end: start + s.mark.length,
      tagName: 'a',
      properties: {
        href: '/login',
        title,
        class:
          'rounded bg-blue-400/15 px-1 py-0.5 text-blue-300 underline decoration-dotted underline-offset-4 hover:bg-blue-400/30',
      },
    },
  ];
}

export async function RequestSample({ words: w }: { words: Texts['ui']['landing']['request'] }) {
  const [res, ...blocks] = await Promise.all([
    highlight(response, { lang: 'jsonc', ...shiki }),
    ...samples.map((s) =>
      highlight(s.code, { lang: s.lang, decorations: keyLink(s, w.keyTitle), ...shiki }),
    ),
  ]);
  const panels = Object.fromEntries(samples.map((s, i) => [s.id, blocks[i]]));

  // The names of the languages and the products are the same everywhere; "command line" is a word.
  const tabs = samples.map((s) => (s.id === 'cli' ? { ...s, label: w.cli } : s));
  return (
    <SampleTabs
      tabs={tabs}
      panels={panels}
      response={res}
      words={{
        tabs: w.tabs,
        copy: w.copy,
        copied: w.copied,
        copyLabel: w.copyLabel,
        response: w.response,
      }}
    />
  );
}

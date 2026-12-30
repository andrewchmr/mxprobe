// Text views of the docs for agents and LLMs: /llms.txt (index), /llms-full.txt (everything) and
// /docs/<page>.md (one page). Built from the same MDX as the site, so they cannot drift.
import 'server-only';
import { MCP_ADD, MCP_ADD_LOCAL, MCP_URL } from './mcp-setup';
import { publicPages } from './public-pages';
import { API, EMAIL, FREE_CREDITS, GITHUB, PACK_USD, SITE } from './site';
import { orderedPages, source } from './source';

const llmsIntro = `# MX Probe

> Email verification API for AI agents and developers. One call returns send, hold or kill for an address, with the reason. An agent can get a key by API; a person can use the dashboard. ${FREE_CREDITS} free checks, then ${PACK_USD} USD per 10,000, one payment, credits never expire.

Site: ${SITE}
API base: ${API} (GET / describes itself). Auth: Authorization: Bearer <api_key>, or the header X-API-Key.
OpenAPI 3.1: ${SITE}/openapi.json
Live health: ${API}/status (JSON) and ${SITE}/status
Packages on npm: mxprobe (command line tool, MCP server, Node client) and mxprobe-core (the engine). Both MIT.
Source: ${GITHUB}
Contact: ${EMAIL}

An agent's full loop: POST /v1/signup with the operator's address, keep api_key, POST /v1/verify before every send. On 402 show checkout_url to the operator: a person pays there, and the credits land on the key.
MCP server (hosted, sign-in in the browser): ${MCP_URL}. In Claude Code: ${MCP_ADD}
The same server on your machine, with a free DNS check that needs no key: ${MCP_ADD_LOCAL}
Not available: file upload, finding addresses, spam-trap flags. The probe never sends a message.
`;

export function pageMarkdownUrl(url: string): string {
  return url === '/docs' ? `${SITE}/docs/index.md` : `${SITE}${url}.md`;
}

/** /llms.txt: short index with one line per page, in sidebar order. */
export function llmsIndex(): string {
  const docs = orderedPages('en').map((p) =>
    `- [${p.data.title}](${pageMarkdownUrl(p.url)}): ${p.data.description ?? ''}`.trimEnd(),
  );
  const pages = publicPages('en')
    .filter((p) => p.path !== '/')
    .map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`);
  return `${llmsIntro}
## Docs

${docs.join('\n')}
- [API reference (OpenAPI 3.1)](${SITE}/openapi.json)
- [Full docs in one file](${SITE}/llms-full.txt)

## Optional

${pages.join('\n')}
`;
}

/** The text of a page. The mark of a fixed anchor, "## Rate limits [#rate-limits]", is for the site. */
const markdown = async (page: { data: { getText(type: 'processed'): Promise<string> } }) =>
  (await page.data.getText('processed')).replace(/^(#+ .*?) \[#[\w-]+\]$/gm, '$1');

/** One docs page as Markdown. */
export async function pageMarkdown(slug: string[] | undefined): Promise<string | null> {
  const page = source.getPage(slug, 'en');
  if (!page) return null;
  const body = await markdown(page);
  return `# ${page.data.title}\n\n${page.data.description ? `> ${page.data.description}\n\n` : ''}${body.trim()}\n`;
}

/** /llms-full.txt: every docs page, in sidebar order. */
export async function llmsFull(): Promise<string> {
  const parts: string[] = [llmsIntro];
  for (const p of orderedPages('en')) {
    const body = await markdown(p);
    parts.push(`\n---\n\n# ${p.data.title}\n\nSource: ${SITE}${p.url}\n\n${body.trim()}\n`);
  }
  return parts.join('\n');
}

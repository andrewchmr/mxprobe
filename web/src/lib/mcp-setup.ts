// How to connect an MCP client, by client. The one source for each surface that prints these
// lines, so the dashboard, the landing page and llms.txt cannot differ. The words around the
// commands are in messages/<language>/account.ts, under mcp.setup, with the same ids.

/** The hosted server: Streamable HTTP, with a sign-in in the browser or with an API key. */
export const MCP_URL = 'https://api.mxprobe.dev/mcp';
export const MCP_ADD = `claude mcp add --transport http mxprobe ${MCP_URL}`;
/** The same tools on the machine of the user (stdio). The free DNS check needs no key there. */
export const MCP_ADD_LOCAL = 'claude mcp add mxprobe -- npx -y mxprobe mcp';

/** The stand-in for a real key, named once so the page can point at it in prose. */
export const KEY_PLACEHOLDER = '<your key>';

/** One copyable block inside a setup tab. `lang` is the Shiki grammar. */
export type SetupCommand = { value: string; lang: 'bash' | 'json' | 'toml' | 'text' };

/** The tabs, as a closed union: an icon map keyed by it cannot miss a new tab. */
export type SetupTabId = 'claude-code' | 'connectors' | 'chatgpt' | 'config' | 'codex' | 'local';

export const SETUP_TABS: { id: SetupTabId; commands: SetupCommand[] }[] = [
  {
    id: 'claude-code',
    commands: [
      { lang: 'bash', value: MCP_ADD },
      {
        lang: 'bash',
        value: `/plugin marketplace add andrewchmr/mxprobe\n/plugin install mxprobe@mxprobe`,
      },
    ],
  },
  { id: 'connectors', commands: [{ lang: 'text', value: MCP_URL }] },
  { id: 'chatgpt', commands: [{ lang: 'text', value: MCP_URL }] },
  {
    id: 'config',
    commands: [
      {
        lang: 'json',
        value: `{
  "mcpServers": {
    "mxprobe": {
      "url": "${MCP_URL}"
    }
  }
}`,
      },
      {
        lang: 'json',
        value: `{
  "mcpServers": {
    "mxprobe": {
      "url": "${MCP_URL}",
      "headers": { "x-api-key": "${KEY_PLACEHOLDER}" }
    }
  }
}`,
      },
    ],
  },
  {
    id: 'codex',
    commands: [
      { lang: 'bash', value: `codex mcp add mxprobe --url ${MCP_URL}\ncodex mcp login mxprobe` },
      {
        lang: 'toml',
        value: `[mcp_servers.mxprobe]
url = "${MCP_URL}"
http_headers = { "x-api-key" = "${KEY_PLACEHOLDER}" }`,
      },
    ],
  },
  {
    id: 'local',
    commands: [
      { lang: 'bash', value: MCP_ADD_LOCAL },
      { lang: 'bash', value: 'npx mxprobe check hello@example.com ops@example.org' },
      {
        lang: 'bash',
        value: `MXPROBE_API_KEY=${KEY_PLACEHOLDER} npx mxprobe check --hosted hello@example.com`,
      },
    ],
  },
];

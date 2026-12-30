// How to connect an MCP client, by client. The one source for each surface that prints these
// lines, so the dashboard page and the landing page cannot differ.
//
// The server runs on the machine of the user (stdio). The free DNS tier needs no key. The mailbox
// check needs one: from the environment, or from the file that `npx mxprobe signup` writes.

/** The stand-in for a real key, named once so the page can point at it in prose. */
export const KEY_PLACEHOLDER = '<your key>';

export const MCP_ADD = 'claude mcp add mxprobe -- npx -y mxprobe mcp';

/** One copyable block inside a setup tab. `lang` is the Shiki grammar. */
export type SetupCommand = {
  label: string;
  value: string;
  lang: 'bash' | 'json' | 'toml';
};

/** The tabs, as a closed union: an icon map keyed by it cannot miss a new tab. */
export type SetupTabId = 'claude-code' | 'codex' | 'config' | 'cli';

/** A tab: one family of clients, and the shortest route to connect it. */
export type SetupTab = { id: SetupTabId; label: string; blurb: string; commands: SetupCommand[] };

export const SETUP_TABS: SetupTab[] = [
  {
    id: 'claude-code',
    label: 'Claude Code',
    blurb: 'One line. Run it in a terminal, then start Claude Code again.',
    commands: [
      {
        label: 'Add the server with your key',
        lang: 'bash',
        value: `claude mcp add mxprobe -e MXPROBE_API_KEY=${KEY_PLACEHOLDER} -- npx -y mxprobe mcp`,
      },
      {
        label: 'Or as a plugin, in Claude Code',
        lang: 'bash',
        value: `/plugin marketplace add andrewchmr/mxprobe\n/plugin install mxprobe@mxprobe`,
      },
    ],
  },
  {
    id: 'codex',
    label: 'Codex',
    blurb: 'Add this to the configuration file of Codex, then start it again.',
    commands: [
      {
        label: '~/.codex/config.toml',
        lang: 'toml',
        value: `[mcp_servers.mxprobe]
command = "npx"
args = ["-y", "mxprobe", "mcp"]
env = { MXPROBE_API_KEY = "${KEY_PLACEHOLDER}" }`,
      },
    ],
  },
  {
    id: 'config',
    label: 'Cursor / config file',
    blurb:
      'Add this to the MCP configuration of the client, for example ~/.cursor/mcp.json, then start the client again.',
    commands: [
      {
        label: 'MCP configuration',
        lang: 'json',
        value: `{
  "mcpServers": {
    "mxprobe": {
      "command": "npx",
      "args": ["-y", "mxprobe", "mcp"],
      "env": { "MXPROBE_API_KEY": "${KEY_PLACEHOLDER}" }
    }
  }
}`,
      },
    ],
  },
  {
    id: 'cli',
    label: 'Command line',
    blurb: 'No MCP client? The same package is a command line tool. It needs Node 20 or newer.',
    commands: [
      {
        label: 'Check one address with your key',
        lang: 'bash',
        value: `MXPROBE_API_KEY=${KEY_PLACEHOLDER} npx mxprobe check --hosted hello@example.com`,
      },
      {
        label: 'Free DNS check of a list, no key',
        lang: 'bash',
        value: 'npx mxprobe check hello@example.com ops@example.org',
      },
    ],
  },
];

/** The first thing to say to an agent that was connected a moment ago. */
export const FIRST_PROMPT =
  'Check hello@example.com with MX Probe. Tell me the action, the reason, and how many credits are left. Before you send email to a list, check each address and skip the ones with the action kill.';

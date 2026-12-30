// The hosted MCP server at /mcp: the API as tools, over Streamable HTTP. It keeps no session:
// each request carries the key and gets its own server object, which lives for that request.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import type { IncomingMessage, ServerResponse } from "node:http";
import { z } from "zod";

/** What the tools do, for the account of the request. An error is a rejected promise. */
export interface McpActions {
  verify(emails: string[]): Promise<object>;
  balance(): object;
  checkout(packs: number): Promise<object>;
}

export interface McpOptions {
  version: string;
  maxEmails: number;
  /** For example "9 USD per 10,000". */
  price: string;
  /** The JSON body of an error that the caller may see; the others become one general text. */
  errorBody(err: unknown): object;
}

const RESULT_DOC =
  "Each result is { email, action, verdict, reason, checks }. action is send | hold | kill: send means go ahead, hold means send only with a fallback in hand (catch-all, greylisted or refused probe), kill means never send (no mail server, or the mailbox does not exist). No message is sent to the address.";
const LOOKUP = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true } as const;
const CREATES = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true } as const;

const text = (body: object): CallToolResult => ({ content: [{ type: "text", text: JSON.stringify(body, null, 2) }], structuredContent: body as Record<string, unknown> });

export function buildMcpServer(actions: McpActions, { version, maxEmails, price, errorBody }: McpOptions): McpServer {
  const server = new McpServer(
    { name: "mxprobe", title: "MX Probe", version, websiteUrl: "https://mxprobe.dev" },
    { instructions: "Check email addresses before you send to them. Skip each address with the action kill. One checked address costs 1 credit. You cannot pay: when the credits end, show the checkout_url to your operator." },
  );
  const run = async (work: () => object | Promise<object>): Promise<CallToolResult> => {
    try {
      return text(await work());
    } catch (err) {
      return { ...text(errorBody(err)), isError: true };
    }
  };

  server.registerTool(
    "verify_email",
    {
      title: "Verify one email address",
      description: `Check whether an email address can receive mail before sending to it. ${RESULT_DOC} Costs 1 credit.`,
      inputSchema: { email: z.string().describe("The address to check") },
      annotations: LOOKUP,
    },
    ({ email }) => run(() => actions.verify([email])),
  );
  server.registerTool(
    "verify_batch",
    {
      title: "Verify a list of email addresses",
      description: `Check up to ${maxEmails} addresses in one call. ${RESULT_DOC} Costs 1 credit for each address with a valid syntax. For a longer list, make more calls and wait for retry_after_seconds when the answer is rate_limited.`,
      inputSchema: { emails: z.array(z.string()).min(1).max(maxEmails).describe("The addresses to check") },
      annotations: LOOKUP,
    },
    ({ emails }) => run(() => actions.verify(emails)),
  );
  server.registerTool("balance", { title: "Credits left", description: "How many checks are left on the account. Free.", inputSchema: {}, annotations: LOOKUP }, () => run(() => actions.balance()));
  server.registerTool(
    "buy_credits",
    {
      title: "Buy credits",
      description: `Get a Stripe Checkout link for more checks: ${price}, one payment, credits never expire. This tool does not pay: show the link to your operator, who opens it and pays.`,
      inputSchema: { packs: z.number().int().min(1).max(100).optional().describe("How many packs (default 1)") },
      annotations: CREATES,
    },
    ({ packs }) => run(() => actions.checkout(packs ?? 1)),
  );
  return server;
}

/** Answers one POST. The body is parsed already, because the app has the size limit. */
export async function handleMcp(server: McpServer, req: IncomingMessage, res: ServerResponse, body: unknown): Promise<void> {
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on("close", () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(req, res, body);
}

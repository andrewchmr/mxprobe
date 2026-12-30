// The OAuth 2.1 server for the hosted MCP server. A client that has no field for a key, such as
// claude.ai, registers itself, sends the person to the consent page of the website, and changes the
// code for a token. That token is an ordinary API key with the name of the app: it is in the
// dashboard, it spends the same credits, and it stops when the person revokes it.
import { createHash } from "node:crypto";

export const MCP_PATH = "/mcp";
export const RESOURCE_METADATA_PATH = "/.well-known/oauth-protected-resource";
export const SERVER_METADATA_PATH = "/.well-known/oauth-authorization-server";

const MAX_REDIRECTS = 10;
const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]"]);
/** Schemes that run or show content in the browser in place of opening an app. */
const UNSAFE_SCHEMES = new Set(["javascript:", "data:", "vbscript:", "file:", "blob:", "about:", "view-source:", "filesystem:"]);

export interface ClientMetadata {
  name: string;
  redirectUris: string[];
}

export function validRedirectUri(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 500 || value.includes("#") || !URL.canParse(value)) return false;
  const url = new URL(value);
  if (url.username || url.password) return false;
  if (url.protocol === "http:") return LOOPBACK.has(url.hostname);
  return !UNSAFE_SCHEMES.has(url.protocol) && !url.protocol.startsWith("web+") && (url.protocol !== "https:" || url.hostname !== "");
}

/** RFC 7591. Returns what is not correct, as text. */
export function clientMetadata(body: Record<string, unknown>): ClientMetadata | { error: string; code: "invalid_redirect_uri" | "invalid_client_metadata" } {
  const grants = body["grant_types"];
  if (Array.isArray(grants) && grants.length > 0 && !grants.includes("authorization_code")) return { code: "invalid_client_metadata", error: "This server supports the authorization_code grant only." };
  const uris = body["redirect_uris"];
  if (!Array.isArray(uris) || uris.length === 0 || uris.length > MAX_REDIRECTS || !uris.every(validRedirectUri)) {
    return { code: "invalid_redirect_uri", error: `Send 1 to ${MAX_REDIRECTS} redirect_uris: https, http on localhost, or the scheme of an app.` };
  }
  const name = typeof body["client_name"] === "string" ? body["client_name"] : "";
  // The name is on the consent page: no control characters and no marks that turn the text direction.
  return { name: name.replace(/[\p{C}\s]+/gu, " ").trim().slice(0, 60) || "MCP client", redirectUris: uris };
}

/** Equal, but a local app may listen on another port each time (RFC 8252, 7.3). */
export function redirectAllowed(requested: string, registered: readonly string[]): boolean {
  if (registered.includes(requested)) return true;
  if (!validRedirectUri(requested)) return false;
  const want = new URL(requested);
  if (want.protocol !== "http:") return false;
  return registered.some((r) => {
    const have = new URL(r);
    return have.protocol === "http:" && have.hostname === want.hostname && have.pathname === want.pathname && have.search === want.search;
  });
}

/**
 * Where the answer goes, for a person to read. Only an https address is shown as a bare host: the
 * host of "evil://claude.ai" says nothing, because any app on a computer can take a scheme.
 */
export function destination(redirectUri: string): { sent_to: string; sent_to_kind: "site" | "computer" | "app" } {
  const url = new URL(redirectUri);
  if (url.protocol === "https:") return { sent_to: url.host, sent_to_kind: "site" };
  return { sent_to: url.host ? `${url.protocol}//${url.host}` : url.protocol, sent_to_kind: url.protocol === "http:" ? "computer" : "app" };
}

/** The address that the browser goes to after the decision. `state` goes back as it came. */
export function redirectWith(redirectUri: string, params: Record<string, string>, state: string | null): string {
  const url = new URL(redirectUri);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  if (state !== null) url.searchParams.set("state", state);
  return url.toString();
}

/**
 * True when the secret belongs to the challenge. The shape comes first (RFC 7636, 4.1): without it,
 * a challenge that is the hash of nothing is good for a browser that has no secret.
 */
export const proves = (verifier: unknown, challenge: string): boolean => typeof verifier === "string" && /^[A-Za-z0-9._~-]{43,128}$/.test(verifier) && s256(verifier) === challenge;
export const s256 = (verifier: string): string => createHash("sha256").update(verifier).digest("base64url");
export const isChallenge = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9_-]{43}$/.test(v);

export const resourceMetadata = (apiUrl: string, siteUrl: string): object => ({
  resource: `${apiUrl}${MCP_PATH}`,
  authorization_servers: [apiUrl],
  bearer_methods_supported: ["header"],
  resource_name: "MX Probe",
  resource_documentation: `${siteUrl}/docs/mcp`,
});

export const serverMetadata = (apiUrl: string, siteUrl: string): object => ({
  issuer: apiUrl,
  authorization_endpoint: `${siteUrl}/oauth/authorize`,
  token_endpoint: `${apiUrl}/oauth/token`,
  registration_endpoint: `${apiUrl}/oauth/register`,
  revocation_endpoint: `${apiUrl}/oauth/revoke`,
  response_types_supported: ["code"],
  grant_types_supported: ["authorization_code"],
  code_challenge_methods_supported: ["S256"],
  token_endpoint_auth_methods_supported: ["none"],
  revocation_endpoint_auth_methods_supported: ["none"],
  service_documentation: `${siteUrl}/docs/mcp`,
});

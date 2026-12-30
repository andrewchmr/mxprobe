// Process entry: env, database, verifier, http server, the 24-hour purge.
import http from "node:http";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { openDb } from "./db.ts";
import { createNotifier } from "./notify.ts";
import { createProbeVerifier } from "./env.ts";
import { createApp, VERSION } from "./app.ts";

const env = process.env;
const PORT = Number(env.PORT || 8787);
const HOST = env.HOST || "127.0.0.1";
const DB_PATH = env.DB_PATH || "./data/mxprobe.sqlite";
const RETENTION_HOURS = Number(env.LOG_RETENTION_HOURS || 24);

mkdirSync(dirname(DB_PATH), { recursive: true });
const db = openDb(DB_PATH);
const notifier = createNotifier(env);
const verifier = createProbeVerifier(env);

const app = createApp({
  db,
  verifier,
  notifier,
  config: {
    freeCredits: Number(env.FREE_CREDITS || 100),
    freeKeyIpDays: Number(env.FREE_KEY_IP_DAYS ?? 30),
    freeKeyPerDomain: env.FREE_KEY_PER_DOMAIN !== "0",
    lowCredits: Number(env.LOW_CREDITS || 20),
    lowCreditsTemplate: env.SEQUENZY_LOW_CREDITS_SLUG || "credits-low",
    packCredits: Number(env.PACK_CREDITS || 10_000),
    packUsd: Number(env.PACK_USD || 9),
    checksPerMinute: Number(env.CHECKS_PER_MINUTE || 60),
    signupsPerDayPerIp: Number(env.SIGNUPS_PER_DAY_PER_IP || 3),
    siteUrl: env.SITE_URL || "https://mxprobe.dev",
    apiUrl: env.API_URL || "https://api.mxprobe.dev",
    sessionDays: Number(env.SESSION_DAYS || 30),
    trustProxy: env.TRUST_PROXY === "1",
    stripeSecretKey: env.STRIPE_SECRET_KEY || null,
    stripePriceId: env.STRIPE_PRICE_ID || null,
    stripeWebhookSecret: env.STRIPE_WEBHOOK_SECRET || null,
    google: env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET ? { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET } : null,
  },
});

const server = http.createServer(app);
server.keepAliveTimeout = 65_000;
server.listen(PORT, HOST, () => {
  console.info(`mxprobe-server ${VERSION} on http://${HOST}:${PORT} db=${DB_PATH} telegram=${notifier.configured.telegram} email=${notifier.configured.email} sequenzy=${notifier.configured.templates} stripe=${!!(env.STRIPE_SECRET_KEY && env.STRIPE_PRICE_ID)} google=${!!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET)}`);
});

// The privacy page of the site gives these times. Keep them true.
function purge(): void {
  const cutoff = new Date(Date.now() - RETENTION_HOURS * 3600 * 1000).toISOString();
  try {
    const n = db.purgeLog(cutoff);
    if (n) console.info(`[purge] deleted ${n} verify_log rows older than ${cutoff}`);
    // The records of a sign-in with Google and the codes of a connection work for 10 minutes at most.
    const short = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    db.pruneGoogleLogins(short);
    db.pruneOauthCodes(short);
  } catch (err) {
    console.error("[purge] failed:", err instanceof Error ? err.message : err);
  }
}
purge();
const purgeTimer = setInterval(purge, 10 * 60 * 1000);

function shutdown(signal: NodeJS.Signals): void {
  console.info(`[${signal}] shutting down`);
  clearInterval(purgeTimer);
  server.close(() => {
    db.close();
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 5000).unref();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

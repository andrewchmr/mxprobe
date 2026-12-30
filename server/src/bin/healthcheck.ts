#!/usr/bin/env node
// Hourly, from a systemd timer. Two checks, a Telegram ping on any failure:
//   1. the API answers GET /v1/health
//   2. the SMTP probe reaches Google and gets a definite answer. A random
//      gmail.com mailbox is rejected with 550 5.1.1, and "rejected" proves
//      the whole path (DNS, port 25, EHLO, MAIL FROM, RCPT TO) as well as
//      "accepted" would. Anything else means the tier is degraded.
// Each run goes to the database too: GET /status and the status page read it.
import { errorMessage } from "mxprobe-core";
import { createNotifier } from "../notify.ts";
import { createProbeVerifier } from "../env.ts";
import { openDb } from "../db.ts";

const env = process.env;
const notifier = createNotifier(env);
const apiUrl = `http://127.0.0.1:${env.PORT || 8787}`;
const address = env.HEALTH_ADDRESS || "mxprobe-health-check-7f3a@gmail.com";
const failures: string[] = [];

try {
  const res = await fetch(`${apiUrl}/v1/health`, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) failures.push(`API health ${res.status}`);
} catch (err) {
  failures.push(`API unreachable: ${errorMessage(err)}`);
}

const v = createProbeVerifier(env);
const r = await v.verify(address);
const definite = r.checks.smtp === "accepted" || r.checks.smtp === "rejected";
const apiOk = failures.length === 0;
if (!definite) failures.push(`SMTP probe not definite: ${r.checks.smtp} (${r.reason})`);

try {
  const db = openDb(env.DB_PATH || "./data/mxprobe.sqlite");
  db.recordStatus(new Date().toISOString(), [
    { name: "api", ok: apiOk, detail: apiOk ? "The API answered" : "The API did not answer" },
    { name: "smtp_probe", ok: definite, detail: definite ? "A mail server gave a definite answer" : "No definite answer from a mail server" },
  ]);
  db.close();
} catch (err) {
  failures.push(`status not saved: ${errorMessage(err)}`);
}

if (failures.length) {
  const text = `HEALTH FAIL\n${failures.join("\n")}`;
  console.error(text);
  await notifier.telegram(text);
  process.exit(1);
}
console.log(`health ok: api up, probe ${r.checks.smtp} via ${r.checks.mx}`);

import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { delivery } from "../../../lib/enquiry-config";
import { readEnquiry } from "../../../lib/enquiry";
import { pragueTodayISO } from "../../../lib/rental-dates";
import { localeHosts } from "../../../lib/routing";

export const maxDuration = 20;
const limit = 8192;

function reply(status: number) {
  return Response.json({ ok: status === 200 }, {
    status, headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "600" } : {}) },
  });
}

async function readBody(request: Request) {
  const stream = request.body?.getReader();
  if (!stream) return null;
  const bytes = new Uint8Array(limit);
  let length = 0;
  while (true) {
    const { done, value } = await stream.read();
    if (done) break;
    if (length + value.length > limit) {
      await stream.cancel();
      return null;
    }
    bytes.set(value, length);
    length += value.length;
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, length)));
}

export async function POST(request: Request) {
  const config = delivery();
  if (!config) return reply(503);
  const { headers } = request;
  const origin = headers.get("origin");
  if (!origin || !Object.values(localeHosts).includes(origin) ||
      origin !== "https://" + headers.get("host") ||
      (headers.has("sec-fetch-site") && headers.get("sec-fetch-site") !== "same-origin")) return reply(403);
  if (!/^application\/json(?:;\s*charset=utf-8)?$/i.test(headers.get("content-type") || "")) return reply(415);
  if (Number(headers.get("content-length")) > limit) return reply(413);
  const input = readEnquiry(await readBody(request).catch(() => null), pragueTodayISO());
  if (!input || localeHosts[input.locale] !== origin) return reply(400);
  const ip = headers.get("x-vercel-forwarded-for")?.split(",")[0].trim();
  if (!ip || !isIP(ip)) return reply(503);

  const sign = (value: string) => createHmac("sha256", config.secret).update(value).digest("hex");
  const id = sign("form:" + JSON.stringify(input));
  const payload = JSON.stringify({
    ...input, team: config.team, ts: Date.now(),
    id,
    client: sign("ip:" + ip), contact: sign("address:" + input.email.toLowerCase()),
  });
  // ContentService redirects to a one-time result. Never replay a POST to a redirect.
  try {
    const signal = AbortSignal.timeout(14000);
    let response = await fetch(config.url, {
      method: "POST", cache: "no-store", signal, redirect: "manual",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payload, signature: sign(payload) }),
    });
    if (response.status === 302 || response.status === 303) {
      const result = new URL(response.headers.get("location") || "");
      if (result.origin !== "https://script.googleusercontent.com") return reply(502);
      response = await fetch(result, { redirect: "error", cache: "no-store", signal });
    }
    if (!response.ok) return reply(502);
    const result = await response.json();
    if (result?.code === "limited") return reply(429);
    return reply(result?.code === "accepted" && result.id === id ? 200 : 502);
  } catch {
    return reply(502);
  }
}


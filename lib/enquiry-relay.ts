import { createHmac, randomBytes } from "node:crypto";

type Config = { url: string; secret: string; team: boolean };

export async function relay(config: Config, data: {kind: "enquiry" | "probe"; id: string; [key: string]: unknown}) {
  const payload = JSON.stringify({ ...data, team: config.team, ts: Date.now() });
  const signature = createHmac("sha256", config.secret).update(payload).digest("hex");
  try {
    const signal = AbortSignal.timeout(14000);
    let response = await fetch(config.url, {
      method: "POST", cache: "no-store", signal, redirect: "manual",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payload, signature }),
    });
    // Apps Script returns a one-time result. Never replay a POST to a redirect.
    if (response.status === 302 || response.status === 303) {
      const result = new URL(response.headers.get("location") || "");
      if (result.origin !== "https://script.googleusercontent.com") return null;
      response = await fetch(result, { redirect: "error", cache: "no-store", signal });
    }
    if (!response.ok) return null;
    return await response.json() as { code?: string; id?: string };
  } catch {
    return null;
  }
}

export async function checkRelay(config: Config) {
  const id = randomBytes(32).toString("hex");
  const result = await relay(config, { kind: "probe", id });
  return result?.code === "ready" && result.id === id;
}

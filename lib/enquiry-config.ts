// Server only. No deployment URL, key or environment value in client props.
export function delivery() {
  const { VERCEL_ENV, KANSO_DELIVERY: mode, KANSO_SCRIPT_URL: url, KANSO_SECRET: secret } = process.env;
  if (VERCEL_ENV !== "production" || (mode !== "owner" && mode !== "team") ||
      !url || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{25,}\/exec$/.test(url) ||
      !secret || !/^[a-f0-9]{64}$/.test(secret)) return null;
  return { url, secret, team: mode === "team" };
}

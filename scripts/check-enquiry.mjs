// The Vercel project uses Node 24, which can load these erasable TypeScript modules directly.
// Preview and intentional mailto fallback require neither production credentials nor a probe.
if (process.env.VERCEL_ENV === "production" && process.env.KANSO_DELIVERY) {
  const { delivery } = await import("../lib/enquiry-config.ts");
  const { checkRelay } = await import("../lib/enquiry-relay.ts");
  const config = delivery();
  if (!config || !(await checkRelay(config))) {
    console.error("Kanso delivery check failed. Verify the production settings, relay permissions and mail quota.");
    process.exitCode = 1;
  } else {
    console.log("Kanso relay authenticated and quota available. No email sent.");
  }
}

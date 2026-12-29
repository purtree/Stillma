// node --test tests/enquiry.test.cjs. All external traffic and mail are mocked.
const { test, beforeEach, after } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync, mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { execFileSync } = require("node:child_process");
const { createHmac } = require("node:crypto");
const { runInNewContext } = require("node:vm");
const tmp = mkdtempSync(join(tmpdir(), "kanso-"));
execFileSync(process.execPath, [require.resolve("typescript/bin/tsc"), "--ignoreConfig", "--outDir", tmp,
  "--skipLibCheck", "--target", "es2022", "--module", "commonjs", "--strict", "app/api/enquiry/route.ts"]
  .filter(x => x !== "--ignoreConfig" || Number(require("typescript").version.split(".")[0]) >= 6));
const { POST } = require(join(tmp, "app/api/enquiry/route.js"));
const { earliestMoveIn, endAfter, pragueTodayISO } = require(join(tmp, "lib/rental-dates.js"));
const { readEnquiry } = require(join(tmp, "lib/enquiry.js"));
const script = readFileSync("scripts/Kanso.gs", "utf8");
const secret = "1".repeat(64);
const input = { start: "2099-01-31", end: "2099-02-28", locale: "cs", email: "guest+1@example.org",
  message: "Žádám prohlídku.\n日程", residents: "2", website: "" };
const original = global.fetch;
let sent, state, envelope, handle, fail;
beforeEach(() => {
  Object.assign(process.env, { VERCEL_ENV: "production", KANSO_SECRET: secret, KANSO_DELIVERY: "owner",
    KANSO_SCRIPT_URL: "https://script.google.com/macros/s/" + "x".repeat(40) + "/exec" });
  sent = []; state = { KANSO_SECRET: secret }; fail = false;
  const props = { getProperty: k => state[k], getProperties: () => ({ ...state }),
    setProperties: v => Object.assign(state, v), setProperty: (k,v) => state[k] = v, deleteProperty: k => delete state[k] };
  handle = runInNewContext(script + "\ndoPost", {
    PropertiesService: { getScriptProperties: () => props },
    Utilities: { Charset: { UTF_8: "UTF-8" }, computeHmacSha256Signature: (v,k) => [...createHmac("sha256", k).update(v).digest()] },
    LockService: { getScriptLock: () => ({tryLock: () => true, releaseLock() {}}) },
    ContentService: { MimeType: {}, createTextOutput: s => ({ setMimeType: () => s }) },
    MailApp: { getRemainingDailyQuota: () => 10, sendEmail: mail => { sent.push(mail); if (fail) throw Error(); } },
  });
  global.fetch = async (_, options) => {
    envelope = options.body;
    return new Response(handle({ postData: { contents: envelope } }));
  };
});
after(() => { global.fetch = original; rmSync(tmp, { recursive: true, force: true }); });
function send(values = {}, headers = {}) {
  const host = "www.stillma." + ({ en:"com", ja:"com", de:"de", cs:"cz" }[values.locale || "cs"] || "cz");
  return POST(new Request("https://" + host + "/api/enquiry", {
    method: "POST", headers: { host, origin: "https://" + host, "content-type": "application/json",
      "x-vercel-forwarded-for": "192.0.2.1", ...headers }, body: JSON.stringify({ ...input, ...values }),
  }));
}
test("Prague midnight and first move-in", t => {
  t.mock.timers.enable({apis: ["Date"], now: Date.parse("2027-01-02T23:10:00Z")});
  assert.equal(pragueTodayISO(), "2027-01-03");
  assert.equal(earliestMoveIn("2026-12-29"), "2027-01-02");
  assert.equal(earliestMoveIn(pragueTodayISO()), "2027-01-03");
  const early = { ...input, start: "2027-01-02", end: "2027-02-02" };
  assert.ok(readEnquiry(early, "2026-12-29"));
  assert.equal(readEnquiry(early, pragueTodayISO()), null);
});
test("calendar months and leap years", () => {
  assert.equal(endAfter("2028-01-31", 1), "2028-02-29");
  assert.equal(endAfter("2027-01-31", 1), "2027-02-28");
  assert.equal(endAfter("2028-02-29", 12), "2029-02-28");
  assert.equal(endAfter("2027-03-31", 3), "2027-06-30");
  assert.equal(endAfter("2027-03-31", 6), "2027-09-30");
});
for (const locale of ["cs","en","de","ja"]) test(locale + " fixed recipient and actual Reply-To", async () => {
  const result = await send({locale});
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("cache-control"), "no-store");
  assert.deepEqual(await result.json(), {ok:true});
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "Vlastimil@stillma.com");
  assert.equal(sent[0].cc, undefined);
  assert.equal(sent[0].replyTo, input.email);
  assert.ok(sent[0].body.includes(input.message));
  if (locale === "ja") assert.match(sent[0].body, /Please confirm/);
  assert.ok(!JSON.stringify(state).includes(input.email) && !envelope.includes("192.0.2.1"));
});
test("reject invalid fields, hidden field, date, recipient override and injection", async () => {
  for (const bad of [{start:"2027-01-01"},{end:"2099-02-27"},{start:"2099-02-30"}, {end:"2099-02-29"},
    {email:"not-an-email"}, {email:"valid@example.org\n"}, {email:"user@example.org\r\nBcc: other@example.org"}, {residents:"3"},
    {website:"spam"}, {locale:"x"}, {message:"x".repeat(1001)}, {to:"user@example.org"}, {team:true}]) {
    assert.equal((await send(bad)).status,400);
  }
  assert.equal(sent.length,0);
});
test("restrict request source, content, and size", async () => {
  assert.equal((await send({}, {origin:"https://invalid.example"})).status,403);
  assert.equal((await send({}, {host:"www.stillma.com"})).status,403);
  assert.equal((await send({}, {"content-type":"text/plain"})).status,415);
  assert.equal((await send({}, {"content-length":"9000"})).status,413);
  assert.equal((await send({message:"x".repeat(9000)})).status,400);
  assert.equal(sent.length,0);
});
test("no live mail outside production or without valid configuration", async () => {
  process.env.VERCEL_ENV = "preview";
  assert.equal((await send()).status,503);
  process.env.VERCEL_ENV = "production";
  delete process.env.KANSO_SECRET;
  assert.equal((await send()).status,503);
  assert.equal(sent.length,0);
});
test("copy to Petr needs both switches", async () => {
  process.env.KANSO_DELIVERY = "team";
  assert.equal((await send()).status,502);
  assert.equal(sent.length,0);
  state.KANSO_TEAM = "yes";
  assert.equal((await send()).status,200);
  assert.equal(sent[0].cc,"petr@stillma.com");
});
test("same enquiry deduplicated across instances and addresses limited", async () => {
  for (let i=0; i<3; i++) assert.equal((await send()).status,200);
  assert.equal(sent.length,1);
  for (let i=0; i<2; i++) assert.equal((await send({message:String(i)})).status,200);
  assert.equal((await send({message:"four"})).status,429);
  assert.equal((await send({email:"next@example.org"})).status,200);
  assert.equal((await send({email:"last@example.org"})).status,429);
});
test("tampered relay message is never delivered", async () => {
  await send();
  const tampered = envelope.replace("guest+1","other");
  assert.equal(JSON.parse(handle({postData:{contents:tampered}})).code,"invalid");
  assert.equal(sent.length,1);
});
test("uncertain delivery never returns success or retries blindly", async () => {
  fail = true;
  assert.equal((await send()).status,502);
  assert.equal((await send()).status,502);
  assert.equal(sent.length,1);
  global.fetch = async () => Response.json({code:"accepted", id:"wrong"});
  assert.equal((await send()).status,502);
  global.fetch = async () => { throw Error("offline"); };
  assert.equal((await send()).status,502);
});
test("ContentService redirect followed with GET and no payload", async () => {
  const relay = global.fetch;
  let result;
  global.fetch = async (url, opts) => {
    if (!result) {
      result = await relay(url,opts);
      return Response.redirect("https://script.googleusercontent.com/macros/echo",302);
    }
    assert.equal(opts.body,undefined);
    assert.equal(opts.method,undefined);
    return result;
  };
  assert.equal((await send()).status,200);
  assert.equal(sent.length,1);
});
const { checkRelay } = require(join(tmp, "lib/enquiry-relay.js"));
const { delivery } = require(join(tmp, "lib/enquiry-config.js"));
test("readiness uses a fresh signed probe, no message or receipt", async () => {
  assert.equal(await checkRelay(delivery()),true);
  const first = envelope;
  assert.equal(await checkRelay(delivery()),true);
  assert.notEqual(first,envelope);
  assert.deepEqual(Object.keys(state),["KANSO_SECRET"]);
  assert.equal(sent.length,0);
  assert.ok(!envelope.includes(input.email));
});
test("reject the wrong relay key, unauthorized copy and stale acknowledgments", async () => {
  assert.equal(await checkRelay({...delivery(), secret:"0".repeat(64)}),false);
  assert.equal(await checkRelay({...delivery(), team:true}),false);
  global.fetch = async () => Response.json({code:"ready", id:"a".repeat(64)});
  assert.equal(await checkRelay(delivery()),false);
  assert.equal(sent.length,0);
});
test("never follow a login redirect with the payload", async () => {
  let requests = 0;
  global.fetch = async () => {
    requests++;
    return Response.redirect("https://accounts.google.com/",302);
  };
  assert.equal(await checkRelay(delivery()),false);
  assert.equal(requests,1);
});

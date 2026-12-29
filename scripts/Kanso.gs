// Standalone Google Apps Script, V8. Only the script owner grants send_mail.
// Keep KANSO_SECRET in Script Properties. Do not log event bodies or exceptions.
function doPost(event) {
  function answer(code, id) {
    return ContentService.createTextOutput(JSON.stringify({ code, id }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  try {
    const raw = event.postData.contents;
    if (raw.length > 20000) return answer("invalid");
    const { payload, signature } = JSON.parse(raw);
    const props = PropertiesService.getScriptProperties();
    const key = props.getProperty("KANSO_SECRET");
    if (!/^[a-f0-9]{64}$/.test(key) || typeof payload !== "string" ||
        typeof signature !== "string" || signature.length !== 64) return answer("invalid");
    const mac = Utilities.computeHmacSha256Signature(payload, key, Utilities.Charset.UTF_8)
      .map(b => (b & 255).toString(16).padStart(2, "0")).join("");
    let diff = 0;
    for (let i = 0; i < 64; i++) diff |= mac.charCodeAt(i) ^ signature.charCodeAt(i);
    if (diff) return answer("invalid");
    const data = JSON.parse(payload);
    const { ts, id, client, contact, start, end, residents, email, message, locale, team } = data;
    const now = Date.now();
    if (!Number.isSafeInteger(ts) || Math.abs(now - ts) > 120000 ||
        typeof team !== "boolean" || (team && props.getProperty("KANSO_TEAM") !== "yes")) {
      return answer("invalid");
    }
    // A build can check authentication and quota without submitting a lead.
    if (data.kind === "probe" && /^[a-f0-9]{64}$/.test(id)) {
      if (MailApp.getRemainingDailyQuota() < (team ? 2 : 1)) return answer("busy");
      return answer("ready", id);
    }
    if (data.kind !== "enquiry" || ![id, client, contact].every(x => /^[0-9a-f]{64}$/.test(x)) ||
        !/^[a-z0-9._%+'-]+@[a-z0-9.-]+$/i.test(email)) return answer("invalid");

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(3500)) return answer("busy");
    try {
      // Global across Vercel instances. Store only keyed digests, counts and timestamps.
      const state = props.getProperties();
      for (const k in state) {
        if (k.startsWith("ks:") && Number(state[k].split("|")[0]) <= now) {
          props.deleteProperty(k);
          delete state[k];
        }
      }
      const receipt = "ks:id:" + id;
      if (state[receipt]) return state[receipt].endsWith("|sent") ? answer("accepted", id) : answer("pending");
      const limits = [["ks:ip:" + client, 4], ["ks:mail:" + contact, 3], ["ks:all", 25]];
      const updates = {};
      for (const [k, max] of limits) {
        const [until, count] = (state[k] || (now + 600000) + "|0").split("|");
        if (+count >= max) return answer("limited");
        updates[k] = until + "|" + (+count + 1);
      }
      if (MailApp.getRemainingDailyQuota() < (team ? 2 : 1)) return answer("busy");
      const ref = id.slice(0, 12);
      const note = {
        cs: ["Zájem o pronájem", "Prosím o potvrzení dostupnosti a měsíční ceny včetně služeb."],
        en: ["Rental enquiry", "Please confirm availability and the monthly rent including services."],
        ja: ["Rental enquiry", "Please confirm availability and the monthly rent including services."],
        de: ["Mietanfrage", "Bitte bestätigen Sie Verfügbarkeit und Monatsmiete inklusive Nebenkosten."]
      }[locale];
      const mail = {
        to: "Vlastimil@stillma.com", replyTo: email, name: "Kanso Suites",
        subject: "[Kanso Suites] Kyselova 5 – " + note[0] + " · " + ref,
        body: [
          "Kanso Suites · Kyselova 5, Praha 8", note[1], "",
          "Od / From: " + start, "Do / Until: " + end,
          "Osob / Guests: " + residents, "Jazyk / Language: " + locale,
          "E-mail (neověřený / unverified): " + email,
          "", "Vzkaz zájemce / Visitor message", message || "—"
        ].join("\n")
      };
      if (team) mail.cc = "petr@stillma.com";
      updates[receipt] = (now + 1800000) + "|pending";
      props.setProperties(updates, false);
      MailApp.sendEmail(mail);
      props.setProperty(receipt, (now + 1800000) + "|sent");
      return answer("accepted", id);
    } finally {
      lock.releaseLock();
    }
  } catch (_) {
    return answer("unavailable");
  }
}

// Install an hourly cleanup trigger so idle deployments also discard expired digests.
function purgeExpired() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const props = PropertiesService.getScriptProperties();
    const state = props.getProperties();
    for (const k in state) {
      if (k.startsWith("ks:") && Number(state[k].split("|")[0]) <= Date.now()) props.deleteProperty(k);
    }
  } finally {
    lock.releaseLock();
  }
}

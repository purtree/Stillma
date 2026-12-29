import { earliestMoveIn, endAfter, parseDate } from "./rental-dates";

export function validEmail(value: string) {
  const [user, domain, extra] = value.split("@");
  return !/\s/.test(value) && value.length <= 254 && extra === undefined && user.length <= 64 &&
    /^[a-z0-9_+%'-]+(?:[.][a-z0-9_+%'-]+)*$/i.test(user) &&
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?[.])+[a-z]{2,63}$/i.test(domain || "");
}

export function readEnquiry(raw: unknown, today: string) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const data = raw as Record<string, unknown>;
  const { start, end, residents, email, message, locale, website } = data;
  if (Object.keys(data).length !== 7 || website !== "" ||
      typeof start !== "string" || typeof end !== "string" ||
      !parseDate(start) || !parseDate(end) || start < earliestMoveIn(today) ||
      !endAfter(start, 1) || end < endAfter(start, 1) ||
      (residents !== "1" && residents !== "2") ||
      (locale !== "cs" && locale !== "en" && locale !== "de" && locale !== "ja") ||
      typeof email !== "string" || !validEmail(email) ||
      typeof message !== "string" || message.length > 1000 ||
      /[\u0000-\u0008\u000b-\u001f\u007f]/.test(message)) return null;
  return { start, end, residents, email, message: message.trim(), locale } as const;
}

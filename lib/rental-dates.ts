// The first possible move-in is a Prague calendar date, not a reservation.
export const firstMoveIn = "2027-01-02";

export function pragueTodayISO() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Prague", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function earliestMoveIn(today: string) {
  return today > firstMoveIn ? today : firstMoveIn;
}

export function isoDate(date: Date) {
  return [date.getUTCFullYear(), String(date.getUTCMonth() + 1).padStart(2, "0"), String(date.getUTCDate()).padStart(2, "0")].join("-");
}

export function parseDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(value + "T12:00:00Z");
  return Number.isNaN(date.getTime()) || isoDate(date) !== value ? null : date;
}

// Use calendar months. An enquiry starting on 31 January can end on 28/29 February.
export function endAfter(value: string, months: number) {
  const date = parseDate(value);
  if (!date) return "";
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return date.getUTCFullYear() > 9999 ? "" : isoDate(date);
}


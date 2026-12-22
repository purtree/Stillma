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

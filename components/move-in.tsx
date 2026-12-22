import { firstMoveIn, pragueTodayISO } from "../lib/rental-dates";
import type { Locale } from "../lib/routing";

const labels = {
  cs: (date: string) => `Volné od ${date}`,
  en: (date: string) => `Available from ${date}`,
  de: (date: string) => `Frei ab ${date}`,
  ja: (date: string) => `${date}から入居可能`,
};

export function MoveIn({ locale }: { locale: Locale }) {
  // Avoid advertising an expired move-in date or assuming future availability.
  if (pragueTodayISO() > firstMoveIn) return null;
  const date = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, {
    timeZone: "UTC", day: "numeric", month: "long", year: "numeric",
  }).format(new Date(firstMoveIn + "T12:00:00Z"));
  return <time className="move-in" dateTime={firstMoveIn}>{labels[locale](date)}</time>;
}

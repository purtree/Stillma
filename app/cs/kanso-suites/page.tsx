import { KansoPage } from "@/components/site";
export const metadata = { title: "Kanso Suites — promyšlené bydlení v Praze", description: "Značka STILLMA inspirovaná japonským principem kanso — jednoduchostí bez přebytků. Zařízené apartmány pro měsíční a delší pobyty v Praze.", alternates: { canonical: "/cs/kanso-suites", languages: { en: "/kanso-suites", cs: "/cs/kanso-suites", de: "/de/kanso-suites" } } };
export default function Page() { return <KansoPage locale="cs" />; }

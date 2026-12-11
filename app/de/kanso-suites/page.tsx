import { KansoPage } from "@/components/site";
export const metadata = { title: "Kanso Suites — möblierte Apartments in Prag", description: "Eine Marke von STILLMA, inspiriert vom japanischen Prinzip Kanso: Einfachheit ohne Überfluss. Möblierte Apartments für monatliche und längere Aufenthalte in Prag.", alternates: { canonical: "/de/kanso-suites", languages: { en: "/kanso-suites", cs: "/cs/kanso-suites", de: "/de/kanso-suites" } } };
export default function Page() { return <KansoPage locale="de" />; }

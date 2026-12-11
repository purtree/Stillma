import { KansoPage } from "@/components/site";
export const metadata = { title: "Kanso Suites", description: "Möblierte Mietwohnungen in Prag. Durchdachtes Wohnen ab einem Monat.", alternates: { canonical: "/de/kanso-suites", languages: { en: "/kanso-suites", cs: "/cs/kanso-suites", de: "/de/kanso-suites" } } };
export default function Page() { return <KansoPage locale="de" />; }

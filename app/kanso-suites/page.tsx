import { KansoPage } from "@/components/site";
export const metadata = { title: "Kanso Suites", description: "Möblierte Wohnraummiete in Prag. Durchdachte Wohnungen ab einem Monat.", alternates: { canonical: "/kanso-suites", languages: { en: "/kanso-suites", cs: "/cs/kanso-suites", de: "/de/kanso-suites" } } };
export default function Page() { return <KansoPage locale="en" />; }

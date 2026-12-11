import { HomePage } from "@/components/site";
export const metadata = { title: "Möblierte Mietwohnungen in Prag", description: "STILLMA und Kanso Suites — voll möblierte Wohnungen ab einem Monat Mietdauer.", alternates: { canonical: "/de", languages: { en: "/", cs: "/cs", de: "/de" } } };
export default function Page() { return <HomePage locale="de" />; }

import { KansoPage } from "@/components/site";
export const metadata = { title: "Kanso Suites — furnished monthly apartments in Prague", description: "A STILLMA brand inspired by the Japanese principle of kanso: simplicity without excess. Fully furnished apartments for monthly and longer stays in Prague.", alternates: { canonical: "/kanso-suites", languages: { en: "/kanso-suites", cs: "/cs/kanso-suites", de: "/de/kanso-suites" } } };
export default function Page() { return <KansoPage locale="en" />; }

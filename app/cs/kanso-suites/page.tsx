import { KansoPage } from "@/components/site";
export const metadata = { title: "Kanso Suites", description: "Zařízené byty k nájmu v Praze. Promyšlené bydlení na měsíc a déle.", alternates: { canonical: "/cs/kanso-suites", languages: { en: "/kanso-suites", cs: "/cs/kanso-suites", de: "/de/kanso-suites" } } };
export default function Page() { return <KansoPage locale="cs" />; }

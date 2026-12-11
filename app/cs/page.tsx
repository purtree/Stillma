import { HomePage } from "@/components/site";
export const metadata = { title: "Zařízené byty k nájmu v Praze", description: "STILLMA a Kanso Suites — plně zařízené byty k nájmu na měsíc a déle.", alternates: { canonical: "/cs", languages: { en: "/", cs: "/cs", de: "/de" } } };
export default function Page() { return <HomePage locale="cs" />; }

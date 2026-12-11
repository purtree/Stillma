import { HomePage } from "@/components/site";
export const metadata = { title: "Furnished residential rentals in Prague", description: "STILLMA and Kanso Suites — fully furnished homes for monthly and longer residential rent.", alternates: { canonical: "/", languages: { en: "/", cs: "/cs", de: "/de" } } };
export default function Page() { return <HomePage locale="en" />; }

import { HomePage } from "@/components/site";
import { buildPageMetadata } from "@/app/seo";
export const metadata = buildPageMetadata("de", "home");
export default function Page() { return <HomePage locale="de" />; }

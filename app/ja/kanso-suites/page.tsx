import { KansoPage } from "@/components/site";
import { buildPageMetadata } from "@/app/seo";
export const metadata = buildPageMetadata("ja", "kanso");
export default function Page() { return <KansoPage locale="ja" />; }

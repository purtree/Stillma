import { PropertyPage } from "@/components/site";
import { buildPageMetadata } from "@/app/seo";
export const metadata = buildPageMetadata("en", "property");
export default function Page() { return <PropertyPage locale="en" />; }

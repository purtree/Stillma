import { StillmaHome } from "@/components/stillma-home";
import { stillmaHomeMetadata, stillmaHomeViewport } from "@/components/stillma-home-metadata";
export const metadata = stillmaHomeMetadata("de");
export const viewport = stillmaHomeViewport;
export default function Page() { return <StillmaHome locale="de" />; }

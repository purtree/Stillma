import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
 metadataBase:new URL("https://www.stillma.com"),
 title:{default:"STILLMA — Experience less. Live more.",template:"%s — STILLMA"},
 description:"STILLMA creates considered spaces and thoughtful stays. Discover Kanso Suites in Prague.",
 applicationName:"STILLMA",
 openGraph:{type:"website",siteName:"STILLMA",title:"STILLMA — Experience less. Live more.",description:"Thoughtful spaces. A quieter pace.",url:"https://www.stillma.com",images:[{url:"/og-image.jpg",width:1200,height:630,alt:"STILLMA — Experience less. Live more."}]},
 twitter:{card:"summary_large_image",title:"STILLMA — Experience less. Live more.",description:"Thoughtful spaces. A quieter pace.",images:["/og-image.jpg"]}
};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#f3f0e9"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

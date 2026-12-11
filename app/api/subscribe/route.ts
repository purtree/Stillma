import { NextRequest, NextResponse } from "next/server";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export async function POST(request: NextRequest) {
 try {
  const origin=request.headers.get("origin"), host=request.headers.get("host");
  if(origin&&host&&new URL(origin).host!==host) return NextResponse.json({error:"Invalid request origin."},{status:403});
  const body: unknown=await request.json();
  if(!body||typeof body!=="object") return NextResponse.json({error:"Invalid request."},{status:400});
  const {email,website}=body as {email?:unknown;website?:unknown};
  if(typeof website==="string"&&website.trim()) return NextResponse.json({success:true});
  if(typeof email!=="string"||!EMAIL.test(email.trim())) return NextResponse.json({error:"Please enter a valid email address."},{status:400});
  const endpoint=process.env.APPS_SCRIPT_URL;
  if(!endpoint) return NextResponse.json({error:"Subscriptions are temporarily unavailable."},{status:503});
  const parsed=new URL(endpoint);
  if(parsed.protocol!=="https:"||parsed.hostname!=="script.google.com") return NextResponse.json({error:"Subscription service is not configured safely."},{status:503});
  const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email.trim().toLowerCase()}),signal:AbortSignal.timeout(10000),cache:"no-store"});
  if(!response.ok) throw new Error("Subscription service returned an error.");
  return NextResponse.json({success:true});
 } catch(error) {
  console.error("[subscribe]",error instanceof Error?error.message:"Unknown error");
  return NextResponse.json({error:"Something went wrong. Please try again."},{status:500});
 }
}
import { NextRequest, NextResponse } from "next/server";
import { COOKIE, ADMIN_EMAIL, SESSION_SECONDS, passwordMatches, createSession, isAdmin, revokeSession } from "@/lib/analytics/auth";
import { loginAttempt, readEvents, clearEvents, storageMode, deleteValue } from "@/lib/analytics/storage";
import { buildReport } from "@/lib/analytics/report";
import { DAY, RETENTION_DAYS } from "@/lib/analytics/model";
import { cappedJson, sameOrigin, isSecureRequest, json, noCache } from "@/lib/analytics/http";
export const runtime="nodejs";
export const dynamic="force-dynamic";
function cookieResponse(data:unknown,secret:string,seconds:number,request:NextRequest){
  const res=NextResponse.json(data,{headers:noCache});
  res.cookies.set(COOKIE,secret,{httpOnly:true,secure:isSecureRequest(request),sameSite:"strict",path:"/",maxAge:seconds});
  return res;
}
export async function GET(request:NextRequest){
  try{
    if(!await isAdmin(request.cookies.get(COOKIE)?.value))return json({error:"Sign in required"},401);
    const days=Math.min(RETENTION_DAYS,Math.max(1,Number(request.nextUrl.searchParams.get("days"))||7));
    const now=Date.now(),since=now-days*DAY;
    const {events,capped}=await readEvents(since);
    const sessionId=request.nextUrl.searchParams.get("session");
    if(sessionId){const matches=events.filter(e=>e.session===sessionId).sort((a,b)=>a.at-b.at);return json({events:matches.slice(-500),total:matches.length});}
    return json({report:buildReport(events,since,now),capped,storage:storageMode(),retention:RETENTION_DAYS,generatedAt:now});
  }catch{return json({error:"Analytics storage unavailable. Connect Redis if deploying to Vercel."},503);}
}
export async function POST(request:NextRequest){
  if(!sameOrigin(request))return json({error:"Forbidden: request origin does not match this website."},403);
  let input:Record<string,unknown>;
  try{const data=await cappedJson(request,2048);if(!data||typeof data!=="object"||Array.isArray(data))return json({error:"Invalid request"},400);input=data as Record<string,unknown>;}catch{return json({error:"Invalid request"},400);}
  const session=request.cookies.get(COOKIE)?.value;
  try{
    if(input.action==="login"){
      if(!await loginAttempt())return json({error:"Too many attempts. Try again in 15 minutes."},429);
      if(!passwordMatches(input.email,input.password))return json({error:"Incorrect email or password"},401);
      await deleteValue("auth:login-rate");
      await revokeSession(session);
      return cookieResponse({ok:true},await createSession(),SESSION_SECONDS,request);
    }
    if(input.action==="logout"){
      await revokeSession(session);
      return cookieResponse({ok:true},"",0,request);
    }
    if(!await isAdmin(session))return json({error:"Sign in required"},401);
    if(input.action==="delete"){
      if(input.confirmation!=="DELETE")return json({error:"Type DELETE to confirm"},400);
      if(!await loginAttempt())return json({error:"Too many attempts. Try again later."},429);
      if(!passwordMatches(ADMIN_EMAIL,input.password))return json({error:"Incorrect password"},403);
      await deleteValue("auth:login-rate");
      await clearEvents();return json({ok:true});
    }
    return json({error:"Unknown action"},400);
  }catch{return json({error:"Analytics storage unavailable. Connect Redis if deploying to Vercel."},503);}
}

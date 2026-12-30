import { NextRequest, NextResponse } from "next/server";
import { ADMIN_EMAIL } from "@/lib/analytics/firebase-config";
import { FirebaseError, lookupAdmin, sendVerification, signIn } from "@/lib/analytics/firebase";
import { clearEvents, pruneOldEvents, readEvents } from "@/lib/analytics/storage";
import { buildReport } from "@/lib/analytics/report";
import { DAY, RETENTION_DAYS } from "@/lib/analytics/model";
import { cappedJson, sameOrigin, isSecureRequest, json, noCache } from "@/lib/analytics/http";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const COOKIE="ctd_web_analytics_admin";
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
function cookieResponse(data:unknown,token:string,seconds:number,request:NextRequest){
  const response=NextResponse.json(data,{headers:noCache});
  response.cookies.set(COOKIE,token,{httpOnly:true,secure:isSecureRequest(request),sameSite:"strict",path:"/api/analytics/admin",maxAge:seconds});
  return response;
}
function firebaseFailure(e:unknown,login=false){
  if(e instanceof FirebaseError){
    if(e.code==="OPERATION_NOT_ALLOWED"||e.code==="ADMIN_ONLY_OPERATION")return json({error:"Enable Email/Password sign-in in Firebase Authentication."},503);
    if(e.code==="TOO_MANY_ATTEMPTS_TRY_LATER"||e.status===429||e.code==="RESOURCE_EXHAUSTED")return json({error:"Firebase rate or quota limit reached. Try later."},429);
    if(login&&[400,401].includes(e.status))return json({error:"Incorrect email or password. Check that the admin account exists in Firebase Authentication."},401);
    if(e.status===401||["INVALID_ID_TOKEN","TOKEN_EXPIRED","USER_DISABLED","USER_NOT_FOUND"].includes(e.code))return json({error:"Sign in again; your Firebase session expired."},401);
    if(e.status===403)return json({error:"Firestore permission denied. Publish the included analytics security rules and verify the admin email."},503);
    if(e.status===404)return json({error:"Firestore database not found. Create the default Firestore database in the Firebase project."},503);
  }
  return json({error:"Firebase analytics unavailable. Check Firebase Authentication, Firestore and the project configuration."},503);
}
export async function GET(request:NextRequest){
  const token=request.cookies.get(COOKIE)?.value;
  if(!token)return json({error:"Sign in required"},401);
  try{
    const account=await lookupAdmin(token);
    if(!account.allowed||!account.verified)return json({error:"Sign in with the verified analytics admin account."},401);
    const days=Math.min(RETENTION_DAYS,Math.max(1,Math.floor(Number(request.nextUrl.searchParams.get("days"))||7)));
    const now=Date.now(),since=now-days*DAY;
    const session=request.nextUrl.searchParams.get("session");
    if(session&&!uuid.test(session))return json({error:"Invalid session"},400);
    if(!session)await pruneOldEvents(token).catch(()=>{}); // bounded housekeeping; reports remain available if deletion quota reached
    const {events,capped,readBatches}=await readEvents(token,since,session||undefined);
    if(session)return json({events:events.slice(-500),total:events.length,capped});
    return json({report:buildReport(events,since,now),capped,storage:"Firebase Firestore",retention:RETENTION_DAYS,readBatches,generatedAt:now});
  }catch(e){return firebaseFailure(e);}
}
export async function POST(request:NextRequest){
  if(!sameOrigin(request))return json({error:"Forbidden: request origin does not match this website."},403);
  let input:Record<string,unknown>;
  try{const body=await cappedJson(request,4096);if(!body||typeof body!=="object"||Array.isArray(body))return json({error:"Invalid request"},400);input=body as Record<string,unknown>;}
  catch{return json({error:"Invalid request"},400);}
  const session=request.cookies.get(COOKIE)?.value;
  try{
    if(input.action==="login"||input.action==="verify"){
      if(typeof input.email!=="string"||input.email.trim().toLowerCase()!==ADMIN_EMAIL||typeof input.password!=="string"||input.password.length>1024)return json({error:"Incorrect email or password"},401);
      const result=await signIn(ADMIN_EMAIL,input.password);
      const account=await lookupAdmin(result.idToken);
      if(!account.allowed)return json({error:"This account cannot access analytics."},403);
      if(input.action==="verify"){
        if(account.verified)return json({ok:true,message:"Your email is already verified. Sign in."});
        await sendVerification(result.idToken);
        return json({ok:true,message:"Check support@memvey.com for the verification link, then sign in."});
      }
      if(!account.verified)return json({error:"Verify support@memvey.com first. Use Send verification email, open the verification link, then sign in."},412);
      return cookieResponse({ok:true},result.idToken,Math.min(3500,Number(result.expiresIn)||3500),request);
    }
    if(input.action==="logout")return cookieResponse({ok:true},"",0,request);
    if(!session)return json({error:"Sign in required"},401);
    const account=await lookupAdmin(session);
    if(!account.allowed||!account.verified)return json({error:"Sign in with the verified admin account."},401);
    if(input.action==="delete"){
      if(input.confirmation!=="DELETE")return json({error:"Type DELETE to confirm"},400);
      if(typeof input.password!=="string"||!input.password||input.password.length>1024)return json({error:"Confirm your password"},400);
      // Re-authentication is required before irreversible deletion.
      const fresh=await signIn(ADMIN_EMAIL,input.password);
      const freshAccount=await lookupAdmin(fresh.idToken);
      if(!freshAccount.allowed||!freshAccount.verified)return json({error:"Incorrect password or unverified account"},403);
      const result=await clearEvents(fresh.idToken);
      return cookieResponse({ok:true,...result},fresh.idToken,Math.min(3500,Number(fresh.expiresIn)||3500),request);
    }
    return json({error:"Unknown action"},400);
  }catch(e){return firebaseFailure(e,input.action==="login"||input.action==="verify"||input.action==="delete");}
}

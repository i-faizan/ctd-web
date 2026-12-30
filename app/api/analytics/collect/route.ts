import { FirebaseError } from "@/lib/analytics/firebase";
import { validateEvent, MAX_BATCH } from "@/lib/analytics/model";
import { appendEvents } from "@/lib/analytics/storage";
import { cappedJson, sameOrigin, json } from "@/lib/analytics/http";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(request:Request){
  if(!sameOrigin(request))return json({error:"Forbidden"},403);
  if(request.headers.get("sec-gpc")==="1"||request.headers.get("dnt")==="1")return json({error:"Collection disabled"},403);
  let body:Record<string,unknown>;
  try{const input=await cappedJson(request);if(!input||typeof input!=="object"||Array.isArray(input))return json({error:"Invalid request"},400);body=input as Record<string,unknown>;}
  catch(e){return json({error:"Invalid request"},e instanceof RangeError?413:400);}
  try{
    if(typeof body.token!=="string"||body.token.length>8192)return json({error:"Visitor session required"},401);
    if(!Array.isArray(body.events)||!body.events.length||body.events.length>MAX_BATCH)return json({error:"Invalid batch"},400);
    const country=request.headers.get("x-vercel-ip-country")||undefined;
    const events=body.events.map(e=>validateEvent(e,Date.now(),country));
    if(events.some(e=>!e))return json({error:"Invalid event"},400);
    const valid=events.filter(e=>e!==null);
    if(new Set(valid.map(e=>e.session)).size!==1||new Set(valid.map(e=>e.id)).size!==valid.length)return json({error:"Invalid session batch"},400);
    await appendEvents(body.token,valid);
    return json({ok:true});
  }catch(e){
    if(e instanceof FirebaseError){
      if(e.status===401)return json({error:"Visitor session expired"},401);
      if(e.status===429||e.code==="RESOURCE_EXHAUSTED")return json({error:"Firebase quota exceeded"},429);
      if(e.status===403)return json({error:"Firestore rules rejected this batch"},403);
    }
    return json({error:"Firebase analytics unavailable"},503);
  }
}

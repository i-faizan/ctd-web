import { validateEvent, MAX_BATCH } from "@/lib/analytics/model";
import { appendEvents } from "@/lib/analytics/storage";
import { cappedJson, sameOrigin, json } from "@/lib/analytics/http";
export const runtime="nodejs";
export async function POST(request:Request){
  if(!sameOrigin(request))return json({error:"Forbidden: request origin does not match this website."},403);
  if(request.headers.get("sec-gpc")==="1"||request.headers.get("dnt")==="1")return json({ok:true});
  let input:unknown;
  try{input=await cappedJson(request);}catch(e){return json({error:"Invalid payload"},e instanceof RangeError?413:400);}
  if(!input||typeof input!=="object"||!("events" in input)||!Array.isArray(input.events)||!input.events.length||input.events.length>MAX_BATCH)return json({error:"Invalid batch"},400);
  const country=process.env.VERCEL?request.headers.get("x-vercel-ip-country")||undefined:undefined;
  const events=input.events.map(e=>validateEvent(e,Date.now(),country)).filter(e=>e!==null);
  if(events.length!==input.events.length||events.some(e=>e.session!==events[0].session))return json({error:"Invalid event"},400);
  try{return await appendEvents(events)?json({ok:true}):json({error:"Rate limited"},429);}catch{return json({error:"Analytics storage unavailable"},503);}
}

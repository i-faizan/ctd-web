import { MAX_BODY } from "./model.ts";
// Next.js may expose an internal URL (e.g. http://localhost:3000) behind
// Vercel/reverse proxies. Match the public authority, not that internal URL.
function authorityOrigin(protocol:string,authority:string):string|undefined {
  if(!["http","https"].includes(protocol)||!authority||!/^[-a-zA-Z0-9.:[\]]+$/.test(authority))return;
  try{
    const url=new URL(protocol+"://"+authority);
    if(url.username||url.password||url.pathname!=="/"||url.search||url.hash)return;
    return url.origin;
  }catch{return;}
}
function requestOrigins(request:Request):string[]{
  const url=new URL(request.url);
  const headers=request.headers;
  const protocol=headers.get("x-forwarded-proto")||(process.env.VERCEL?"https":url.protocol.slice(0,-1));
  const host=headers.get("host");
  const forwardedHost=headers.get("x-forwarded-host");
  // On Vercel Host and X-Forwarded-Host describe the client's public domain.
  // In other proxies a different forwarded host is only accepted when
  // browser-controlled Fetch Metadata independently confirms same-origin.
  const primary=authorityOrigin(protocol,host||((process.env.VERCEL&&forwardedHost)||url.host));
  if(!primary)return [];
  const origins=[primary];
  if(headers.get("sec-fetch-site")==="same-origin"&&forwardedHost){
    const forwarded=authorityOrigin(protocol,forwardedHost);
    if(forwarded&&!origins.includes(forwarded))origins.push(forwarded);
  }
  return origins;
}
export function sameOrigin(request:Request){
  const origin=request.headers.get("origin");
  const site=request.headers.get("sec-fetch-site");
  // Same-site can still be a different origin (e.g. a sibling subdomain).
  if(site && site!=="same-origin" && site!=="none")return false;
  const origins=requestOrigins(request);
  if(!origins.length)return false;
  // Some browsers/privacy tools omit Origin. Only allow an explicit,
  // browser-controlled same-origin signal and our JSON request format.
  if(origin===null)return site==="same-origin"&&request.headers.get("content-type")?.split(";")[0].trim().toLowerCase()==="application/json";
  return origins.includes(origin);
}
export function isSecureRequest(request:Request){
  if(process.env.VERCEL)return true;
  return requestOrigins(request).some(origin=>origin.startsWith("https://"));
}
export async function cappedJson(request:Request, limit=MAX_BODY):Promise<unknown>{
  const declared=Number(request.headers.get("content-length")||0);
  if(declared>limit)throw new RangeError("Request too large");
  if(!request.body)throw new SyntaxError("Empty body");
  const reader=request.body.getReader();
  const chunks:Uint8Array[]=[];let length=0;
  try{
    for(;;){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>limit){await reader.cancel();throw new RangeError("Request too large");}chunks.push(value);}
  }finally{reader.releaseLock();}
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
export const noCache={"Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow"};
export function json(data:unknown,status=200){return Response.json(data,{status,headers:noCache});}

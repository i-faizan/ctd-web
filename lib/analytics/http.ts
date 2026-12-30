import { MAX_BODY } from "./model.ts";
export function sameOrigin(request:Request){
  const origin=request.headers.get("origin");
  const site=request.headers.get("sec-fetch-site");
  if(site && site!=="same-origin" && site!=="none")return false;
  if(!origin)return false;
  return origin===new URL(request.url).origin;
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

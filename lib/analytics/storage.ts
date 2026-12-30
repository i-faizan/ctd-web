import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import type { AnalyticsEvent } from "./model.ts";
import { DAY, RETENTION_DAYS, MAX_EVENTS } from "./model.ts";

const PREFIX = "memvey:analytics:v1:";
const EVENTS = PREFIX + "events";
const DELETED_BEFORE = PREFIX + "deleted-before";
const DATA = join(process.cwd(), ".analytics-data");
const FILE = join(DATA,"store.json");
const url = () => process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = () => process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
function mode() {
  if (url() && token()) return "redis";
  if (process.env.VERCEL || url() || token()) throw new Error("Connect Upstash Redis to this Vercel project.");
  return "local";
}
export function storageMode() {return mode();}
async function command<T>(...args: (string | number)[]): Promise<T> {
  const response = await fetch(url()!, {method:"POST",headers:{Authorization:"Bearer "+token(),"Content-Type":"application/json"},body:JSON.stringify(args),cache:"no-store",signal:AbortSignal.timeout(10_000)});
  if(!response.ok)throw new Error("Analytics database unavailable.");
  const data = await response.json() as {result:T;error?:string};
  if(data.error)throw new Error("Analytics database command failed.");
  return data.result;
}
type Local = {events:AnalyticsEvent[]; values:Record<string,{value:string;expires:number}>};
let lock:Promise<unknown> = Promise.resolve();
async function local<T>(fn:(data:Local)=>T, write=true):Promise<T>{
  const task = lock.then(async()=>{
    let data:Local={events:[],values:{}};
    try{data=JSON.parse(await readFile(FILE,"utf8")) as Local;}catch(error){if((error as NodeJS.ErrnoException).code!=="ENOENT")throw error;}
    const now=Date.now();data.events=data.events.filter(e=>e.at>=now-RETENTION_DAYS*DAY);
    for(const key of Object.keys(data.values))if(data.values[key].expires<=now)delete data.values[key];
    const result=fn(data);
    if(write){await mkdir(DATA,{recursive:true,mode:0o700});const tmp=join(DATA,randomUUID()+".tmp");await writeFile(tmp,JSON.stringify(data),{mode:0o600});await rename(tmp,FILE);}
    return result;
  });
  lock=task.catch(()=>{});return task;
}
const ADD = `
local n = redis.call('INCR', KEYS[2])
if n == 1 then redis.call('EXPIRE',KEYS[2],60) end
if n > 120 then return 0 end
local global = redis.call('INCR',KEYS[3])
if global == 1 then redis.call('EXPIRE',KEYS[3],60) end
if global > 600 then return 0 end
local deleted=tonumber(redis.call('GET',KEYS[4]) or '0')
for i=3,#ARGV,2 do if tonumber(ARGV[i])>deleted then redis.call('ZADD',KEYS[1],'NX',ARGV[i],ARGV[i+1]) end end
redis.call('ZREMRANGEBYSCORE',KEYS[1],'-inf',ARGV[1])
local count=redis.call('ZCARD',KEYS[1])
if count>tonumber(ARGV[2]) then redis.call('ZREMRANGEBYRANK',KEYS[1],0,count-tonumber(ARGV[2])-1) end
redis.call('EXPIRE',KEYS[1],7776000)
return 1`;
export async function appendEvents(events:AnalyticsEvent[]):Promise<boolean>{
  if(!events.length)return true;
  const now=Date.now(), cutoff=now-RETENTION_DAYS*DAY, session=events[0].session;
  const sessionKey=PREFIX+"rate:session:"+session, globalKey=PREFIX+"rate:global";
  if(mode()==="redis"){
    const args=events.flatMap(e=>[e.at,JSON.stringify(e)]);
    return (await command<number>("EVAL",ADD,4,EVENTS,sessionKey,globalKey,DELETED_BEFORE,cutoff,MAX_EVENTS,...args))===1;
  }
  return local(data=>{
    const increment=(key:string)=>{const previous=data.values[key];const value=Number(previous?.value||0)+1;data.values[key]={value:String(value),expires:previous?.expires||now+60_000};return value;};
    if(increment(sessionKey)>120||increment(globalKey)>600)return false;
    const ids=new Set(data.events.map(e=>e.id));
    const deleted=Number(data.values[DELETED_BEFORE]?.value||0);
    for(const event of events)if(event.at>deleted&&!ids.has(event.id)){data.events.push(event);ids.add(event.id);}
    data.events.sort((a,b)=>a.at-b.at);data.events=data.events.slice(-MAX_EVENTS);return true;
  });
}
export async function readEvents(since:number):Promise<{events:AnalyticsEvent[];capped:boolean}>{
  const lower=Math.max(since,Date.now()-RETENTION_DAYS*DAY);
  if(mode()==="local")return local(data=>({events:data.events.filter(e=>e.at>=lower),capped:data.events.length>=MAX_EVENTS}),false);
  // Read in pages to avoid per-request response limits. New events are deduplicated by ID.
  await command("ZREMRANGEBYSCORE",EVENTS,"-inf",Date.now()-RETENTION_DAYS*DAY);
  const result:AnalyticsEvent[]=[];const ids=new Set<string>();
  for(let offset=0;offset<MAX_EVENTS;offset+=2000){
    const rows=await command<string[]>("ZRANGEBYSCORE",EVENTS,lower,"+inf","LIMIT",offset,2000);
    for(const row of rows){try{const e=JSON.parse(row) as AnalyticsEvent;if(!ids.has(e.id)){result.push(e);ids.add(e.id);}}catch{}}
    if(rows.length<2000)break;
  }
  const count=await command<number>("ZCARD",EVENTS);
  return {events:result,capped:count>=MAX_EVENTS};
}
export async function clearEvents(){
  const now=Date.now();
  if(mode()==="redis"){await command("EVAL","redis.call('DEL',KEYS[1]); redis.call('SET',KEYS[2],ARGV[1],'EX',172800); return 1",2,EVENTS,DELETED_BEFORE,now);return;}
  await local(data=>{data.events=[];data.values[DELETED_BEFORE]={value:String(now),expires:now+2*DAY};});
}
export async function putValue(key:string,value:string,seconds:number){
  if(mode()==="redis"){await command("SET",PREFIX+key,value,"EX",seconds);return;}
  await local(data=>{data.values[PREFIX+key]={value,expires:Date.now()+seconds*1000};});
}
export async function getValue(key:string):Promise<string|null>{
  if(mode()==="redis")return command<string|null>("GET",PREFIX+key);
  return local(data=>data.values[PREFIX+key]?.value||null,false);
}
export async function deleteValue(key:string){
  if(mode()==="redis"){await command("DEL",PREFIX+key);return;}
  await local(data=>{delete data.values[PREFIX+key];});
}
const LOGIN_RATE="auth:login-rate";
export async function loginAttempt():Promise<boolean>{
  if(mode()==="redis")return (await command<number>("EVAL","local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],900) end; return n",1,PREFIX+LOGIN_RATE))<=8;
  return local(data=>{const k=PREFIX+LOGIN_RATE;const previous=data.values[k];const value=Number(previous?.value||0)+1;data.values[k]={value:String(value),expires:previous?.expires||Date.now()+900_000};return value<=8;});
}

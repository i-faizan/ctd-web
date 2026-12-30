// REST calls intentionally use Firebase Auth ID tokens, so deployed Firestore
// Security Rules apply to EVERY operation. No service-account key or SDK needed.
import { firebaseConfig, ADMIN_EMAIL } from "./firebase-config.ts";

export class FirebaseError extends Error {
  status: number; code: string;
  constructor(status: number, code: string) { super(code); this.status=status; this.code=code; }
}
async function call<T>(url: string, method: string, token?: string, body?: unknown): Promise<T> {
  const response = await fetch(url, {
    method, cache: "no-store", signal: AbortSignal.timeout(12_000),
    headers: { ...(body === undefined ? {} : {"Content-Type":"application/json"}), ...(token ? {Authorization:`Bearer ${token}`} : {}) },
    ...(body === undefined ? {} : {body: JSON.stringify(body)}),
  });
  const data = await response.json().catch(() => ({})) as {error?:{message?:string;status?:string}};
  if (!response.ok) {
    const messageCode = data.error?.message?.split(" : ")[0];
    const code = (messageCode && /^[A-Z_0-9]+$/.test(messageCode) ? messageCode : data.error?.status) || "FIREBASE_REQUEST_FAILED";
    throw new FirebaseError(response.status, code);
  }
  return data as T;
}
const authBase = "https://identitytoolkit.googleapis.com/v1/accounts:";
export type AuthResult = { idToken: string; localId: string; expiresIn: string; email?: string; refreshToken?: string };
function auth<T>(action:string, body:unknown) {
  return call<T>(authBase+action+"?key="+firebaseConfig.apiKey,"POST",undefined,body);
}
export function anonymousSignIn() {
  return auth<AuthResult>("signUp",{returnSecureToken:true});
}
export function signIn(email:string,password:string) {
  return auth<AuthResult>("signInWithPassword",{email,password,returnSecureToken:true});
}
export async function lookupAdmin(idToken:string) {
  const account = await auth<{users?:{email?:string;emailVerified?:boolean;disabled?:boolean}[]}>("lookup",{idToken});
  const user = account.users?.[0];
  return { allowed: user?.email?.toLowerCase()===ADMIN_EMAIL && !user.disabled, verified: user?.emailVerified===true };
}
export function sendVerification(idToken:string) {
  return auth("sendOobCode",{requestType:"VERIFY_EMAIL",idToken});
}
const root = `projects/${firebaseConfig.projectId}/databases/(default)/documents`;
export const documentName = (collection:string,id:string) => `${root}/${collection}/${id}`;
const fsBase = "https://firestore.googleapis.com/v1/"+root;
export type Value = {stringValue?:string;integerValue?:string;timestampValue?:string;doubleValue?:number;booleanValue?:boolean;mapValue?:{fields:Fields};arrayValue?:{values?:Value[]};nullValue?:null};
export type Fields = Record<string,Value>;
export type Document = {name:string;fields?:Fields};
export function encode(value:unknown):Value {
  if(value instanceof Date)return {timestampValue:value.toISOString()};
  if(typeof value==="string")return {stringValue:value};
  if(typeof value==="number")return Number.isInteger(value)?{integerValue:String(value)}:{doubleValue:value};
  if(typeof value==="boolean")return {booleanValue:value};
  if(Array.isArray(value))return {arrayValue:{values:value.map(encode)}};
  if(value&&typeof value==="object")return {mapValue:{fields:encodeFields(value as Record<string,unknown>)}};
  return {nullValue:null};
}
export function encodeFields(value:Record<string,unknown>):Fields {
  return Object.fromEntries(Object.entries(value).filter(([,v])=>v!==undefined).map(([k,v])=>[k,encode(v)]));
}
export function decode(value:Value):unknown {
  if(value.stringValue!==undefined)return value.stringValue;
  if(value.integerValue!==undefined)return Number(value.integerValue);
  if(value.timestampValue!==undefined)return Date.parse(value.timestampValue);
  if(value.doubleValue!==undefined)return value.doubleValue;
  if(value.booleanValue!==undefined)return value.booleanValue;
  if(value.mapValue)return decodeFields(value.mapValue.fields);
  if(value.arrayValue)return (value.arrayValue.values||[]).map(decode);
  return null;
}
export function decodeFields(fields:Fields={}):Record<string,unknown> {
  return Object.fromEntries(Object.entries(fields).map(([key,value])=>[key,decode(value)]));
}
export function getDocument(token:string,collection:string,id:string) {
  return call<Document>(fsBase+`/${collection}/${encodeURIComponent(id)}`,"GET",token);
}
export function commit(token:string,writes:unknown[]) {
  return call<unknown>(fsBase+":commit","POST",token,{writes});
}
export async function runQuery(token:string, structuredQuery:unknown) {
  const rows = await call<{document?:Document}[]>(fsBase+":runQuery","POST",token,{structuredQuery});
  return rows.flatMap(row=>row.document?[row.document]:[]);
}
// The payload is decoded ONLY to build a document path. Its signature and
// ownership are enforced by Firestore (never trust this value for admin access).
export function tokenUid(token:string):string|undefined {
  try {
    const parts=token.split(".");
    if(parts.length!==3||token.length>8192)return;
    const uid=JSON.parse(Buffer.from(parts[1],"base64url").toString("utf8")).sub;
    return typeof uid==="string"&&/^[a-zA-Z0-9_-]{1,128}$/.test(uid)?uid:undefined;
  } catch{return;}
}

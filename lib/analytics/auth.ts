import {createHash,randomBytes,scryptSync,timingSafeEqual} from "node:crypto";
import {getValue,putValue,deleteValue} from "./storage.ts";
export const ADMIN_EMAIL = "support@memvey.com";
// Requested development password: 123456. Rotate before exposing the dashboard publicly.
const PASSWORD_DIGEST = "67189db3a31c15180af6df3522a7e9998009593b4b0621c49b162b759a6e253a";
const SALT = "memvey-analytics-auth-v1";
export const COOKIE = "memvey_analytics_admin";
export const SESSION_SECONDS = 8*60*60;
export function passwordMatches(email:unknown,password:unknown){
  if(typeof email!=="string"||typeof password!=="string"||password.length>128)return false;
  const digest=scryptSync(password,SALT,32);
  return email.trim().toLowerCase()===ADMIN_EMAIL && timingSafeEqual(digest,Buffer.from(PASSWORD_DIGEST,"hex"));
}
const key=(secret:string)=>"auth:session:"+createHash("sha256").update(secret).digest("hex");
export async function createSession(){const secret=randomBytes(32).toString("hex");await putValue(key(secret),"valid",SESSION_SECONDS);return secret;}
export async function isAdmin(secret:string|undefined){return !!secret && /^[a-f0-9]{64}$/.test(secret) && await getValue(key(secret))==="valid";}
export async function revokeSession(secret:string|undefined){if(secret&&/^[a-f0-9]{64}$/.test(secret))await deleteValue(key(secret));}

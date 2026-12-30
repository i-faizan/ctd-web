import { CONTROL_COLLECTION, EVENTS_COLLECTION } from "./firebase-config.ts";
import { commit, decodeFields, documentName, encode, encodeFields, FirebaseError, getDocument, runQuery, tokenUid, type Document } from "./firebase.ts";
import { DAY, MAX_EVENTS, RETENTION_DAYS, type AnalyticsEvent, validateEvent } from "./model.ts";

const MAX_REPORT_BATCHES = 4000;
const DELETE_PAGE = 200;
const MAX_DELETE_PAGES = 10;
const controlId = "retention";
const field=(name:string,op:string,value:unknown)=>({fieldFilter:{field:{fieldPath:name},op,value:encode(value)}});
const order=(direction="DESCENDING")=>[{field:{fieldPath:"at"},direction}];
async function marker(token:string):Promise<number> {
  try {const doc=await getDocument(token,CONTROL_COLLECTION,controlId);const n=decodeFields(doc.fields).deletedBefore;return typeof n==="number"?n:0;}
  catch(e){if(e instanceof FirebaseError&&e.status===404)return 0;throw e;}
}
export async function appendEvents(token:string, events:AnalyticsEvent[]) {
  if(!events.length)return;
  const uid=tokenUid(token);if(!uid)throw new FirebaseError(401,"INVALID_VISITOR_TOKEN");
  // One event per document keeps every individual rule evaluation below the
  // Firestore expression limit. An HTTP batch submits up to ten independent writes.
  const writes=events.map(event=>({
    update:{name:documentName(EVENTS_COLLECTION,uid+"_"+event.id),fields:encodeFields({owner:uid,session:event.session,at:event.at,firstAt:event.at,events:[event]})},
    updateTransforms:[{fieldPath:"receivedAt",setToServerValue:"REQUEST_TIME"}],
    currentDocument:{exists:false},
  }));
  try{await commit(token,writes);return;}
  catch(e){
    if(!(e instanceof FirebaseError)||![400,403,409].includes(e.status))throw e;
    // Retried IDs and events arriving after a clear can make an atomic
    // commit fail. Retry the individual writes so fresh events still survive.
    if(writes.length===1){
      if(e.status===409||e.code==="ALREADY_EXISTS")return;
      throw e;
    }
  }
  const results=await Promise.allSettled(writes.map(write=>commit(token,[write])));
  let accepted=0,denied=0;
  for(const result of results){
    if(result.status==="fulfilled"){accepted++;continue;}
    const error=result.reason;
    if(error instanceof FirebaseError){
      if(error.status===409||error.code==="ALREADY_EXISTS"){accepted++;continue;}
      if(error.status===403){denied++;continue;}
    }
    throw error;
  }
  if(!accepted&&denied)throw new FirebaseError(403,"PERMISSION_DENIED");

}
function decodeEvents(docs:Document[],since:number,now:number,deletedBefore:number) {
  const unique=new Map<string,AnalyticsEvent>();
  for(const doc of docs){
    const record=decodeFields(doc.fields);
    if(typeof record.receivedAt==="number"&&record.receivedAt<=deletedBefore)continue;
    const values=record.events;
    if(!Array.isArray(values))continue;
    for(const value of values){
      if(!value||typeof value!=="object")continue;
      const raw=value as Record<string,unknown>, at=raw.at;
      if(typeof at!=="number"||at<since||at>now+60_000)continue;
      const check=validateEvent(raw,at,typeof raw.country==="string"?raw.country:undefined);
      if(check)unique.set(check.id,check);
    }
  }
  return [...unique.values()].sort((a,b)=>a.at-b.at);
}
export async function readEvents(token:string,since:number,session?:string) {
  const now=Date.now(),deletedBefore=await marker(token);
  const lower=Math.max(since,now-RETENTION_DAYS*DAY,deletedBefore+1);
  // Session details use a single-field query, avoiding a composite index.
  const docs=await runQuery(token,{
    from:[{collectionId:EVENTS_COLLECTION}],
    where:session?field("session","EQUAL",session):field("at","GREATER_THAN_OR_EQUAL",lower),
    ...(session?{}:{orderBy:order()}),
    limit:session?501:MAX_REPORT_BATCHES+1,
  });
  const cap=session?500:MAX_REPORT_BATCHES;
  const events=decodeEvents(docs.slice(0,cap),lower,now,deletedBefore);
  return {events:events.slice(-MAX_EVENTS),capped:docs.length>cap||events.length>MAX_EVENTS,readBatches:Math.min(docs.length,cap+1)};
}
async function removeBefore(token:string,cutoff:number,maxPages:number) {
  let deleted=0;
  for(let i=0;i<maxPages;i++){
    const docs=await runQuery(token,{from:[{collectionId:EVENTS_COLLECTION}],where:field("receivedAt","LESS_THAN_OR_EQUAL",new Date(cutoff)),orderBy:[{field:{fieldPath:"receivedAt"},direction:"ASCENDING"}],limit:DELETE_PAGE});
    if(!docs.length)return {deleted,remaining:false};
    await commit(token,docs.map(doc=>({delete:doc.name})));
    deleted+=docs.length;
    if(docs.length<DELETE_PAGE)return {deleted,remaining:false};
  }
  return {deleted,remaining:true};
}
// On dashboard use only; TTL deletes require paid Firestore billing.
export async function pruneOldEvents(token:string) {
  const cutoff=Math.max(Date.now()-RETENTION_DAYS*DAY,await marker(token));
  return removeBefore(token,cutoff,1);
}
export async function clearEvents(token:string) {
  const cutoff=Math.max(Date.now(),await marker(token));
  // A deletion watermark excludes delayed pre-clear events from future reports.
  await commit(token,[{update:{name:documentName(CONTROL_COLLECTION,controlId),fields:encodeFields({deletedBefore:cutoff})}}]);
  return removeBefore(token,cutoff,MAX_DELETE_PAGES);
}

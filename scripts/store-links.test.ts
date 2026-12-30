import {test} from "node:test";
import assert from "node:assert/strict";
import {withStoreTracking} from "../lib/store-links.ts";
test("preserves the Google Play package ID",()=>{
 const url=new URL(withStoreTracking("https://play.google.com/store/apps/details?id=com.fyizan.hourstory","shared-todo-list"));
 assert.equal(url.searchParams.get("id"),"com.fyizan.hourstory");
 assert.equal(url.searchParams.get("utm_campaign"),"shared-todo-list");
 assert.equal(url.searchParams.get("utm_source"),"website");
 assert.equal(url.searchParams.get("utm_medium"),"organic");
});
test("sets tracking once, preserving other parameters and fragments",()=>{
 const url=new URL(withStoreTracking("https://apps.apple.com/us/app/memvey-couples-journal-todo/id6787663620?pt=abc&utm_source=old#details","home"));
 assert.equal(url.searchParams.get("pt"),"abc");
 assert.deepEqual(url.searchParams.getAll("utm_source"),["website"]);
 assert.equal(url.hash,"#details");
 assert.equal(url.pathname,"/us/app/memvey-couples-journal-todo/id6787663620");
});

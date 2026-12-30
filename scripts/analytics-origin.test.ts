import {test} from "node:test";
import assert from "node:assert/strict";
import {sameOrigin,isSecureRequest} from "../lib/analytics/http.ts";

const request=(url:string,headers:Record<string,string>)=>new Request(url,{method:"POST",headers:{"Content-Type":"application/json",...headers},body:"{}"});
const internal="http://localhost:3000/api/analytics/admin";
const publicHeaders={Host:"memvey.example",Origin:"https://memvey.example","X-Forwarded-Proto":"https","X-Forwarded-Host":"memvey.example","Sec-Fetch-Site":"same-origin"};
test("accepts legitimate same-origin local and proxy requests",()=>{
 assert(sameOrigin(request(internal,{Origin:"http://localhost:3000"})));
 assert(sameOrigin(request(internal,{Host:"127.0.0.1:3000",Origin:"http://127.0.0.1:3000"})));
 assert(sameOrigin(request(internal,publicHeaders)));
 assert(isSecureRequest(request(internal,publicHeaders)));
 assert(sameOrigin(request(internal,{...publicHeaders,Host:"localhost:3000"})));
 assert(sameOrigin(request(internal,{Host:"[::1]:3000",Origin:"http://[::1]:3000"})));
 assert(!isSecureRequest(request(internal,{Origin:"http://localhost:3000"})));
});
test("rejects cross-site, same-site, wrong host, port and protocol",()=>{
 for(const site of ["cross-site","same-site"])assert(!sameOrigin(request(internal,{...publicHeaders,"Sec-Fetch-Site":site})));
 for(const origin of ["https://evil.example","http://memvey.example","https://memvey.example:8443","https://memvey.example/","null","https://memvey.example.evil.example"])assert(!sameOrigin(request(internal,{...publicHeaders,Origin:origin})));
 assert(!sameOrigin(request(internal,{Origin:"http://localhost:3000",Host:"other.example","X-Forwarded-Proto":"https"})));
 assert(!sameOrigin(request(internal,{Origin:"https://evil.example",Host:"memvey.example","X-Forwarded-Host":"evil.example","X-Forwarded-Proto":"https"})));
 assert(!sameOrigin(request(internal,{...publicHeaders,Host:"memvey.example,evil.example"})));
 assert(!sameOrigin(request(internal,{...publicHeaders,"X-Forwarded-Proto":"https,http"})));
});
test("missing Origin is only accepted with explicit same-origin fetch metadata and JSON",()=>{
 assert(sameOrigin(request(internal,{Host:"localhost:3000","Sec-Fetch-Site":"same-origin"})));
 assert(!sameOrigin(request(internal,{Host:"localhost:3000","Sec-Fetch-Site":"none"})));
 assert(!sameOrigin(request(internal,{Host:"localhost:3000","Sec-Fetch-Site":"same-origin","Content-Type":"text/plain"})));
 assert(!sameOrigin(request(internal,{Host:"localhost:3000",Origin:"null","Sec-Fetch-Site":"same-origin"})));
});

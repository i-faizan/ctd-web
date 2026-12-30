import type { NextConfig } from "next";
const config:NextConfig={
 experimental:{globalNotFound:true},
 async headers(){return [{source:"/(.*)",headers:[
 {key:"X-Frame-Options",value:"DENY"},{key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},{key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}]}];},
 async redirects(){return [
 {source:"/en",destination:"/",permanent:true},
 {source:"/en/:path*",destination:"/:path*",permanent:true},
 {source:"/hourstory",destination:"/",permanent:true},
 {source:"/hourstory/privacy",destination:"/privacy",permanent:true},
 {source:"/hourstory/terms",destination:"/terms",permanent:true},
 {source:"/hourstory/support",destination:"/support",permanent:true},
 {source:"/features/nudges-appreciation",destination:"/features/private-chat",permanent:true},
 {source:"/features/real-time-sync",destination:"/features/long-distance-sync",permanent:true},
 {source:"/blog/todoist-vs-couple-todo",destination:"/blog/todoist-vs-memvey",permanent:true},
 {source:"/blog/best-apps-for-couples",destination:"/blog/best-couple-apps",permanent:true},
 ];},
 images:{formats:["image/avif","image/webp"]},
};
export default config;

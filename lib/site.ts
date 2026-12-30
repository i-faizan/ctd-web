export const SITE_NAME = "Memvey";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://hourstory.app").replace(/\/+$/, "");
export const SUPPORT_EMAIL = "support@fyizan.com";
const measurementId = process.env.NEXT_PUBLIC_GA_ID || "";
export const GA_ID = /^G-[A-Z0-9]+$/i.test(measurementId) ? measurementId : "";
export const STORE_URLS = {
  apple: process.env.NEXT_PUBLIC_APP_STORE_URL || "https://apps.apple.com/us/app/memvey-couples-journal-todo/id6787663620",
  google: process.env.NEXT_PUBLIC_PLAY_STORE_URL || "https://play.google.com/store/apps/details?id=com.fyizan.hourstory",
} as const;
export const nav = [
  {href:"/features",label:"Features"},
  {href:"/how-it-works",label:"How it works"},
  {href:"/use-cases",label:"For couples"},
  {href:"/pricing",label:"Pricing"},
  {href:"/blog",label:"Guides"},
] as const;
export const siteDescription = "Share your days hour by hour and keep one shared to-do list. Memvey is the private journal and task app for couples, together or long distance.";

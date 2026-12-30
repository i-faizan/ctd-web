import { localizedPaths, splitLocale, hasTranslation } from "../i18n/routes.ts";
export const RETENTION_DAYS = 90;
export const MAX_EVENTS = 50_000;
export const MAX_BATCH = 10;
export const MAX_BODY = 48_000;
export const DAY = 86_400_000;
export const EVENT_TYPES = ["page_view", "page_progress", "page_exit", "scroll", "click", "store_click", "form_submit", "visibility"] as const;
export type EventType = typeof EVENT_TYPES[number];
export type AnalyticsEvent = {
  id: string; session: string; page: string; at: number; path: string; type: EventType;
  active: number; visible: number; elapsed: number; scroll: number;
  source?: string; medium?: string; campaign?: string; referrer?: string;
  device?: "mobile" | "tablet" | "desktop"; browser?: string; os?: string; country?: string;
  label?: string; placement?: string; destination?: string; platform?: "ios" | "android";
  state?: "visible" | "hidden";
};
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
// Explicit public routes: keep this catalog synchronized with content/blog and
// lib/i18n/routes.ts; the shared Firestore rules mirror the same route policy.
const BLOG_SLUGS = ["5-daily-rituals-for-couples-apart", "best-couple-apps", "best-shared-grocery-list-apps", "best-shared-todo-list-apps", "communicate-household-responsibilities", "couple-app-privacy-checklist", "couple-app-vs-shared-notes", "couple-chore-chart-guide", "couple-communication-guide", "couple-finance-management", "couple-habits-guide", "couple-location-sharing-boundaries", "couples-journal-guide", "couples-journal-prompts", "daily-couple-check-in", "date-night-planning-guide", "grocery-shopping-as-couple", "how-to-split-chores-fairly", "introducing-memvey", "long-distance-date-ideas", "long-distance-relationship-apps", "long-distance-time-zone-tips", "making-long-distance-feel-close", "meal-planning-for-couples", "mental-load-in-relationships", "moving-in-together-checklist", "newlywed-organization-guide", "photo-diary-for-couples", "private-couples-journal", "reduce-chore-arguments", "relationship-memory-book", "save-money-groceries-couple", "shared-household-management-guide", "shared-todo-list-template", "stop-nagging-partner", "teamwork-in-relationships", "the-lost-art-of-the-small-moment", "todoist-vs-memvey", "why-generic-task-apps-fail-couples"] as const;
const ENGLISH_PATHS = new Set([...localizedPaths, "/privacy", "/terms", ...BLOG_SLUGS.map(slug => "/blog/"+slug)]);
export function publicPath(path: unknown): string | undefined {
  if (typeof path !== "string") return;
  const clean = path.replace(/\/$/, "") || "/";
  const {locale,path:base}=splitLocale(clean);
  if(locale!=="en" && hasTranslation(base))return clean;
  if (ENGLISH_PATHS.has(clean)) return clean;
}
export function safeDestination(value:unknown):string|undefined {
  if(typeof value==="string"){
    const [path,anchor]=value.split("#");
    if(value.split("#").length===2&&publicPath(path)&&["features","how-it-works","download","main"].includes(anchor))return /^(?:\/|\/(?:fr|es|de|zh|ar|ja))$/.test(path)?path+"#"+anchor:publicPath(path);
  }
  return publicPath(value)||safeHost(value)||safeLabel(value);
}
export function safeLabel(value: unknown, max = 80): string | undefined {
  if (typeof value !== "string" || value.length > max || !/^[a-zA-Z0-9][a-zA-Z0-9 ._:-]*$/.test(value)) return;
  // No emails, arbitrary URLs, long numeric identifiers or tracking tokens.
  if (/\d{7,}|[a-f0-9]{20,}/i.test(value)) return;
  return value.trim() || undefined;
}
export function safeHost(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 120 || !/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(value)) return;
  return /\d{7,}|[a-f0-9]{20,}/i.test(value)?undefined:value.toLowerCase();
}
const bounded = (value: unknown, max: number) => typeof value === "number" && Number.isFinite(value) ? Math.round(Math.max(0, Math.min(max, value))) : 0;
export function validateEvent(input: unknown, now = Date.now(), country?: string): AnalyticsEvent | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const e = input as Record<string, unknown>;
  const path = publicPath(e.path);
  if (!path || ![e.id, e.session, e.page].every(v => typeof v === "string" && UUID.test(v)) || typeof e.at !== "number" || !Number.isFinite(e.at) || e.at < now - DAY || e.at > now + 60_000 || !EVENT_TYPES.includes(e.type as EventType)) return null;
  const elapsed = bounded(e.elapsed, DAY);
  const visible = bounded(e.visible, elapsed);
  const result: AnalyticsEvent = {
    id: e.id as string, session: e.session as string, page: e.page as string, at: Math.round(e.at),
    path, type: e.type as EventType, elapsed, visible, active: bounded(e.active, visible), scroll: bounded(e.scroll, 100),
  };
  if (e.type === "page_view") {
    result.source = e.source === "Direct / unknown" ? e.source : safeLabel(e.source); result.medium = safeLabel(e.medium); result.campaign = safeLabel(e.campaign);
    result.referrer = safeHost(e.referrer);
    if (["mobile","tablet","desktop"].includes(String(e.device))) result.device = e.device as AnalyticsEvent["device"];
    result.browser = safeLabel(e.browser, 24); result.os = safeLabel(e.os, 24);
    if (country && /^[A-Z]{2}$/.test(country)) result.country = country;
  }
  if (["click","store_click","form_submit"].includes(String(e.type))) {
    result.label = safeLabel(e.label); result.placement = safeLabel(e.placement);
    result.destination = safeDestination(e.destination);
    if (e.platform === "ios" || e.platform === "android") result.platform = e.platform;
    if (e.type === "store_click" && !result.platform) return null;
  }
  if (e.type === "visibility" && (e.state === "visible" || e.state === "hidden")) result.state = e.state;
  return result;
}
export function sourceFrom(host: string | undefined, source?: string, medium?: string) {
  if (source) return {source, medium: medium || "campaign"};
  if (!host) return {source:"Direct / unknown",medium:"direct"};
  if (/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|baidu\.com|yandex\.[a-z.]+)$/.test(host)) return {source:host,medium:"organic search"};
  if (/(^|\.)(instagram\.com|facebook\.com|tiktok\.com|reddit\.com|linkedin\.com|twitter\.com|x\.com|pinterest\.com|youtube\.com)$/.test(host)) return {source:host,medium:"social"};
  return {source:host,medium:"referral"};
}

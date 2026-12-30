/** Preserves existing store query parameters and fragments; campaign uses page path, not visitor data. */
export function withStoreTracking(base: string, campaign: string): string {
  const url = new URL(base);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_medium", "organic");
  url.searchParams.set("utm_campaign", campaign || "home");
  return url.toString();
}

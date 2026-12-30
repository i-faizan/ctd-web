# Memvey first-party analytics

## Access and local use

Run `npm install` (if needed), then `npm run dev`. Visit the actual website on localhost, navigate, scroll and click the store buttons. Open **/analytics** and sign in with the requested account:

- Email: support@memvey.com
- Initial password: 123456

The password is checked on the server against a salted scrypt digest; it is not sent to the frontend. This six-digit default is weak. **Change the digest and salt in lib/analytics/auth.ts before publicly deploying** or use private deployment protection in addition. Login attempts and destructive actions are rate-limited. The admin session uses a random, opaque HttpOnly/SameSite=Strict cookie with an eight-hour expiry, stored server-side and revoked on sign-out. All data endpoints require authenticated sessions; writes require same-origin requests. The admin URL is not linked publicly or indexed.

Locally, no configuration is required. The database file is `.analytics-data/store.json` in the project directory (gitignored, restricted file permissions, atomic replacement). It is durable on the same computer, but intended for one Node process only. No database credentials, Google Analytics account, or manually configured analytics environment variables are needed locally.

## Vercel

Vercel Functions have a read-only deployed filesystem; /tmp is ephemeral, so storing analytics in a JSON file, SQLite file or deployed repository on Vercel is not durable. The code deliberately rejects Vercel writes if a remote store is not connected.

1. In the Vercel project's Storage or Marketplace section, add **Upstash Redis**, choose the free tier if eligible, and connect the database to this project.
2. The integration automatically supplies server-only KV_REST_API_URL and KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN). The code discovers either pair; you do not create an environment file or hardcode a live database token in Git.
3. Redeploy, then test a visit and sign in to /analytics. The toolbar should say redis; if it says local on a non-Vercel server, only the local file is used.
4. Use separate Redis databases for production and previews if you want to keep preview data separate. Restrict credentials to the server. Use the dashboard rather than deleting the whole Redis database.

See the official provider documentation: https://upstash.com/docs/redis/howto/vercelintegration and https://vercel.com/docs/plans/hobby. Upstash's free tier has finite command, storage and transfer quotas; monitor usage and upgrade when needed. Vercel Hobby is for personal/non-commercial use. The website advertises paid subscriptions, so assess plan eligibility for the whole website, not the analytics purpose.

## Event contract

Every event includes random per-tab session, per-page visit and event identifiers, public page path, timestamp, cumulative elapsed/visible/active milliseconds and maximum scroll depth. Identifiers are generated in memory, not stored in browser cookies or localStorage; a reload or new tab starts a new session. SPA navigation stays in the same session. No cross-session unique visitors or account-level tracking.

| Event | Trigger / details |
|---|---|
| page_view | Entry or SPA navigation; first external referring hostname, source/channel, bounded UTM source/medium/campaign, device category, browser and operating system family, optional country from Vercel |
| page_progress | Every 15 seconds while recently active and visible; cumulative timing/depth |
| scroll | New 25/50/75/100% page-depth milestone; maximum depth recorded on other events too |
| click | Links, buttons, FAQ, demo controls, theme/menu/filter actions; static action/placement and safe destination |
| store_click | Apple or Google Play link; platform, placement and source attribution |
| form_submit | Form type only, never field values |
| visibility | Hidden or visible document transition |
| page_exit | SPA navigation or pagehide, best-effort beacon |

Traffic attribution uses the external referrer domain or selected UTM values; absent referrer is direct/unknown. No raw full referrer URLs, arbitrary query strings, search terms, raw IPs, typed content, coordinates, recording/replay, or cross-site advertising identifiers. Device/browser/OS are calculated in-browser from user-agent categories; the raw agent is not stored. Country is a coarse host-supplied code and may be missing. Prior GA declines are respected; users can disable future tracking in the footer; supported GPC/DNT signals suppress collection. The site does not show an opt-in banner. Non-commercial motivation alone does not establish a consent exemption; review applicable privacy laws before public deployment, and configure or disable collection as needed.

## Dashboard and data semantics

- Rolling 24h, 7d, 30d, 90d reports, manual refresh or optional 60-second auto-refresh.
- Sessions, distinct page visits, average active/visible/elapsed time, interactions, store click/session conversion rate, engagement/bounce, scroll and deep-scroll rate.
- Acquisition: sources, referrers, channel, UTM campaign, landing pages, source-to-store clicks.
- Page table: views, entries/exits, average active time/scroll, scroll rate, clicks and store clicks.
- Recent journeys: ordered pages, timestamps, device, source, per-session timeline, event details; last 200 journeys, most recent 500 events per selected journey.
- Interactions: button/link/demos, store platform and placement, event breakdown, most recent 100 events.
- Device reports, UTC traffic trend, JSON report export and authenticated delete-all analytics action with typed confirmation and password re-entry.
- Delete only clears the analytics event namespace; credentials, active admin sessions, app data, website content remain intact. New arrivals may create new data immediately. Delayed events timestamped before the deletion are ignored.

Time counts while the tab is visible and focused and the last interaction was within 60 seconds; visible time can be longer than active time. Elapsed time is reconstructed from collected event snapshots. Exit and heartbeat events may be lost if a browser blocks requests, closes abruptly, or goes offline; approximate rather than exact. Scroll depth is maximum actual vertical progress through the scrollable page, 0 for pages that do not scroll. Engagement is >=10 seconds of active time, a second page, or any interaction; bounce is the inverse. Store click rate is sessions with at least one store click divided by recorded sessions; **not actual installations**. Recent activity means an event in the last two minutes, not real-time presence.

Storage retains a rolling maximum of 90 days and 50,000 events, pruning on new writes and Redis report reads; Redis expires an entirely inactive event set after 90 days. If nobody reads or writes, old entries can remain physically in the inactive set until its TTL expires. Reports never include events older than 90 days. Large reports are summarized server-side, not sent as entire raw event datasets. Client batching and server-side event ID deduplication reduce repeated events. Rate limits protect ingestion (120 batches per session / minute, 600 global batches / minute). Public analytics data remains untrusted: automated or malicious requests can distort reports despite validation and rate limits. When storage quotas, network or request limits are reached, data can be lost; monitor provider usage. In single-process local mode file writes are serialized; on Vercel Redis mutations are atomic. A live visit may generate new events after deletion.

## Validation

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run audit:seo
node scripts/smoke-analytics.cjs
npm start
```

Test /analytics login, invalid credentials, anonymous API 401, navigation between public pages, click/scroll/active metrics, launch store links, opt-out, refresh, delete confirmation and sign-out. Test both mobile and desktop, and the actual Vercel integration separately before deployment.

## Multilingual reporting

The Acquisition section includes landing language (sessions), page views by language and store clicks by language. Journey details show the landing language. Localized URL prefixes are recorded as part of the existing public path, and language-switch clicks are tracked with the same action pipeline. Language changes that cross root layouts reload the document and start a new anonymous session. No browser fingerprint or persistent identifier is added.

### Troubleshooting Forbidden (HTTP 403) at sign-in

The login and collector validate the browser's origin against the public request host and protocol, including Vercel's forwarded protocol. An internal Next.js URL may use localhost or HTTP even when the visitor uses the site's HTTPS domain. Behind a custom reverse proxy, preserve the public Host header and set the correct X-Forwarded-Proto. Genuine cross-origin requests remain forbidden; HTTPS requests receive a Secure admin cookie. A 503 storage error is separate: connect persistent Redis on Vercel.

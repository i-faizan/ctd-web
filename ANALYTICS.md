# Memvey first-party analytics

## Shared Firebase project and private administrator

Website: **coupletodo.com**. Firebase project: **thecoupleapp-9**, default Firestore database. This is the same project as thecoupleapp.com, but **not the same analytics collection**.

| Site | Events | Clear/retention watermark |
|---|---|---|
| coupletodo.com (ctd-web) | ctd_web_analytics_batches_v1 | ctd_web_analytics_control_v1/retention |
| thecoupleapp.com | site_analytics_batches_v1 | site_analytics_control_v1/retention |

Both use the verified Firebase Authentication account support@memvey.com. Use its existing password, not a password hardcoded in Git. If the original six-digit password is still active, rotate it in Firebase Authentication before deploying. A verified email is required; use Send verification email on /analytics if needed. Firebase ID tokens are stored in separate per-domain HttpOnly/SameSite=Strict cookies, scoped to the admin API and valid for approximately one hour. Sign in again when they expire. Signing out clears the browser cookie. Firebase credentials and permissions are shared; the application collection names are fixed, so each dashboard reads/deletes **only its own website's data**. The same verified admin can access both namespaces under the shared rules.

## Deployment (no credentials or environment variables to add)

1. Firebase Authentication must have Email/Password and Anonymous enabled in thecoupleapp-9 project. The existing administrator account may be reused. 
2. Publish the shared firestore.rules in the existing project's default Firestore database. Both repositories contain the same combined rules and index configuration; deploying either must preserve both namespaces. The index exemptions are optional optimization, not a prerequisite for queries. The stores use single-field queries.
3. Deploy ctd-web as usual. There is no Redis dependency, local-file fallback, service account, manually configured environment variable, Google Analytics SDK, or Google Analytics collection. The public Firebase web configuration is checked in; REST requests use Firebase Authentication tokens and Firestore security rules.
4. After deployment, visit coupletodo.com, then sign into /analytics. Verify actual navigation, scroll and store-click data appears under Firebase Firestore. Check the separate thecoupleapp.com dashboard too. Test local development with mocks to avoid adding test traffic to the live project; real browser visits on localhost or preview deployments use the same collection unless analytics is disabled via the footer.
5. Once verified, optionally disconnect the previous Upstash/Redis integration from ctd-web in Vercel. Do not delete the Redis database or export unless you deliberately decide how to preserve old history. Existing Redis events are not automatically imported and this migration does not delete them. 

Both websites now share the same free Firestore quota. Standard/Spark free quota is 50,000 document reads, 20,000 writes and 20,000 deletes per day, plus 1 GiB stored data; https://firebase.google.com/docs/firestore/quotas. Each valid event is an independent Firestore document; ten events in a network batch still count as ten writes, and rule-dependent document reads may also count. Reports are capped at 4,000 recent documents per request, sessions at 500. Auto-refresh is off by default. One report querying 4,000 documents twelve times uses around 48,000 queried document reads, before other reads. Firebase Auth creates anonymous guest accounts for active tabs, which share project limits too. Monitor Authentication and Firestore usage. No billing upgrade or paid TTL is required; physical cleanup happens on dashboard visits.

## Event contract

Every event includes random per-tab session, per-page visit and event identifiers, public page path, timestamp, cumulative elapsed/visible/active milliseconds and maximum scroll depth. Identifiers and the short-lived Firebase anonymous credential are kept in memory, not stored in visitor cookies or localStorage; a reload or new tab starts a new session. Firebase Authentication may retain anonymous account records; they are not linked to app accounts or reused for cross-session reports. SPA navigation stays in the same session. No cross-session unique visitors or account-level tracking.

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

Reports cover at most 90 days; the API queries up to 4,000 recent event documents (500 for individual sessions). Older events and records excluded by a clear watermark are physically pruned in bounded batches during authenticated dashboard use, not on every visitor event. If the dashboard is never opened, old documents can remain physically stored. Deletion is scoped to CTD's collection; clearing first updates its own watermark, then deletes up to 2,000 documents per operation. Repeat Delete data if more physical records remain. Reports immediately exclude pre-clear events. Arrival of new events after deletion is expected. Firebase rules validate guest writes, deny guest reads/updates/deletes and allow only the verified password-auth administrator to access reports. Client retries and deterministic document IDs reduce duplicates. Anonymous public ingestion is inherently untrusted; Firebase quotas and client backoff are not a global bot/rate-limit guarantee. Quota exhaustion or outages can lose events. No raw IPs, form values, private page paths or user-supplied arbitrary URL slugs are saved.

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

Test /analytics login, invalid credentials, anonymous API 401, navigation between public pages, click/scroll/active metrics, launch store links, opt-out, refresh, delete confirmation and sign-out. Test both mobile and desktop and verify live Firebase connectivity after deployment. The smoke test mocks Firebase to avoid touching production data. For rules tests, start the Firestore emulator on localhost:8787, project demo-thecoupleapp, with the shared firestore.rules, then run npm run test:analytics:rules.

## Multilingual reporting

The Acquisition section includes landing language (sessions), page views by language and store clicks by language. Journey details show the landing language. Localized URL prefixes are recorded as part of the existing public path, and language-switch clicks are tracked with the same action pipeline. Language changes that cross root layouts reload the document and start a new anonymous session. No browser fingerprint or persistent identifier is added.

### Troubleshooting Forbidden (HTTP 403) at sign-in

The login and collector validate the browser's origin against the public request host and protocol, including Vercel's forwarded protocol. An internal Next.js URL may use localhost or HTTP even when the visitor uses the site's HTTPS domain. Behind a custom reverse proxy, preserve the public Host header and set the correct X-Forwarded-Proto. Genuine cross-origin requests remain forbidden; HTTPS requests receive a Secure admin cookie. A 503 storage error is separate: check Firebase Authentication, verified administrator email, live shared Firestore rules and quota.

# Memvey — unified website

Marketing and SEO website for the merged Memvey couples journal and shared to-do list, rebuilt from the previous Couple Todo website using the actual Memvey Flutter app design tokens, fonts, icon, store listing, and owned store screenshot assets.

## Run locally

Use Node 24 (or a Next.js 16-compatible Node version; the native test script uses Node's TypeScript stripping).

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. Existing local node_modules are present in the prepared working copy. The package lock tracks the existing Next 16/React 19 stack.

### Deployment settings

- Set `NEXT_PUBLIC_SITE_URL` to the **confirmed** final canonical domain before building. The existing Memvey web config used `https://hourstory.app`; this is the fallback, not a claim about domain ownership or a newly registered URL.
- First-party analytics is built in; see **ANALYTICS.md** for local storage, Vercel Redis integration and admin access. No manually configured analytics environment variables or Google Analytics account are required.
- The exact Apple and Google store URLs requested are built-in defaults. Optional env overrides are shown in .env.example. URLSearchParams sets the UTM parameters without losing existing query values.
- Set the final domain's redirects for old Couple Todo and Hourstory domains at your hosting provider. Existing site path redirects are in next.config.ts.
- The public app-ads.txt from the original site was preserved, not assigned to a new advertising account. Confirm whether it remains needed for the merged app before removing it.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run audit:seo
npm start
```

The default build script uses Webpack because in this workspace Turbopack's CSS worker was prohibited from binding a local port. Production rendering still uses Next.js App Router and SSG. Build/write permissions on the original Git repository were unavailable at the time this rewrite was created, so this complete working copy is separate.

## Website structure

- 12 core pages (home, feature/use-case hubs, how it works, download, pricing, guides, about, support, privacy, terms, delete account).
- 11 feature landing pages and 9 use-case landing pages.
- 39 individual MDX guides with topical interlinking, unique OG images and a search/category filter.
- Sitemap, robots, RSS, JSON-LD, canonical metadata and legacy redirects.
- Responsive light/dark design, self-hosted Plus Jakarta Sans and Pacifico, app screenshots, interactive local demonstration (not the actual app/backend).
- Store tracking URLs and first-party analytics and a private dashboard.

## Content and maintenance

See `SEO_PLAN.md` for every published article, mapped query, pillar, intent, page linkage and rollout/measurement plan. Source guides live at `content/blog/*.mdx`; use the existing frontmatter pattern. To add a new guide, author its content, run `npm run og`, and rebuild. This regenerates individual share images from the app's supplied imagery. The OG generation uses the installed Next image rendering dependency and pre-optimized WebP previews; the site's own fonts come directly from the app.

Product features and use cases live in `lib/product.ts`. Store links, site name, nav, and canonical origin are in `lib/site.ts`. Website analytics lives in `components/analytics.tsx`, `lib/analytics/`, and `app/analytics/`. Mobile prices and entitlement rules come from the app's December 2026 store listing and code; check the actual in-app store offering before publishing future updates.

## Launch checklist

- Confirm domain; connect persistent analytics storage on Vercel; change the requested weak admin password before production; exercise SPA navigation, collection and deletion using the private dashboard.
- Check native App Store and Play Store destinations on both devices.
- Review legal copy: it was adapted from the app's existing legal screens, with the actual optional foreground location behavior and first-party website analytics added. The mobile app policy source still said no location data; update it to match actual shipping behavior if the location feature ships. Have the owner review final legal text and applicable requirements before public deployment.
- Verify layout/keyboard interaction on mobile and desktop, and performance via real-user metrics/Lighthouse. Static build and link/metadata checks are not a substitute for visual browser and analytics tests.
- No live publish, domain or external account modification was performed.

## Migration to the existing ctd-web repository

The accompanying binary-capable Git patch was created from the original clean HEAD against this rebuilt code. It includes source, docs, fonts and social images, but does not include `node_modules`, `.next` or private environment files.

From the original repository, confirm a clean working tree, create a new branch, and **check** the patch first:

```sh
cd /Users/faizan/Desktop/App/ctd-web
git switch -c memvey-website-redesign
git apply --check /Users/faizan/Documents/Codex/2026-12-30/new-chat/outputs/memvey-website.patch
git apply /Users/faizan/Documents/Codex/2026-12-30/new-chat/outputs/memvey-website.patch
npm ci
cp .env.example .env.local  # only do this if .env.local does not already exist
npm run build
```

If your original project has changed, the patch check may fail; stop and resolve differences instead of overwriting unrelated work. Review modifications and commit only once you are satisfied.

## Multilingual website

Memvey supports English plus French, Spanish, German, Simplified Chinese, Arabic and Japanese. English URLs are unchanged. The other languages use /fr, /es, /de, /zh, /ar and /ja. Each has 33 localized pages, including all main marketing, feature and use-case routes and three priority guides. Remaining guides and full legal documents are explicitly marked English. Language SEO, RTL Arabic, language-aware analytics and the translation maintenance workflow are documented in [LOCALIZATION.md](LOCALIZATION.md).

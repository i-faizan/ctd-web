# Memvey website localization

## Languages and URL strategy

English stays at its existing unprefixed URLs. Six additional languages use stable subdirectories:

| Language | URL | HTML language | Direction |
|---|---|---|---|
| English | / | en | LTR |
| French | /fr | fr | LTR |
| Spanish | /es | es | LTR |
| German | /de | de | LTR |
| Simplified Chinese | /zh | zh-Hans | LTR |
| Arabic | /ar | ar | RTL |
| Japanese | /ja | ja | LTR |

The language menu is available on public pages in the header on desktop and mobile. Switching a translated route retains the corresponding page. No user is automatically redirected based on IP or browser language; explicit stable URLs are useful for sharing, crawlability and indexing. Legacy English redirects and /en redirects continue to resolve. Links within localized sections remain in the selected locale. The private analytics dashboard stays at /analytics.

## Coverage

Each additional locale has 33 static pages: home, features index, how it works, use-case index, pricing, guides index, about, download, support, delete-account, 11 feature detail pages, 9 use-case pages, and three localized guide articles. The localized marketing copy is written for each language (feature/use-case detail content is a concise adaptation of the existing English source, rather than a paragraph-by-paragraph translation).

Three priority guide articles have localized versions: choosing a couples app, maintaining closeness long-distance, and splitting household responsibilities fairly. The other 36 guides remain available in English with explicit language labels, and the original legal privacy policy and terms remain available in English with explicit labels. The language switch on an English-only guide leads to the selected language's guides index; on legal pages it leads to localized support. Do not advertise untranslated content as translated or generate duplicate localized URLs. Product screenshots are unchanged app assets and can include English inside the UI. Translations should receive a native-speaker editorial review before public use, particularly support/account instructions and pricing.

The language selector controls the website, not the separate Flutter mobile app.

## Code layout

- `app/(english)/`: existing English routes with unchanged public URLs.
- `app/[locale]/layout.tsx`: root document uses the correct HTML language and direction; all locale content is server rendered.
- `app/[locale]/[[...segments]]/page.tsx`: generates only supported localized routes.
- `lib/i18n/routes.ts`: supported language codes, route availability, locale-specific links, hreflang helpers.
- `lib/i18n/fr.json` and the other five JSON files: structured localized messages, product/use-case details and guides. Keys must be maintained across all six dictionaries.
- `lib/i18n/dictionaries.ts`, `page-data.ts`: server-side dictionary selection and page metadata.
- `components/localized-page.tsx`, `localized-shell.tsx`, `localized-demo.tsx`, `localized-guide-filter.tsx`: localized page rendering and interactions. The language selector lives in `components/language-switcher.tsx`.

To add a localized guide, add the corresponding slug to `guideSlugs` in the routes file if translations for all six locales exist. Add its title, summary, intro and the three heading/body sections to all dictionaries (g.slug.part), and update relevant guides links. Do not add a guide with English placeholders: make a genuine translation suitable for its reader. For language-specific availability in the future, change the route registry and sitemap generation to track translations per locale.

## SEO

There are 71 original English indexable pages and 198 new translated indexable pages, for 269 in total. Each translated page has visible native-language copy, title, meta description, canonical, Open Graph locale, and localized WebPage/Article/FAQ structured data where applicable. Reciprocal hreflang links include en, fr, es, de, zh-Hans, ar, ja and x-default for genuine translation equivalents only. The sitemap also includes the matching alternates. The 36 English-only articles and original legal pages have no fictitious localized alternates. The admin and API routes remain excluded.

Submit the updated sitemap.xml in Search Console once the real production site is deployed. Monitor results by language URL prefix.

## Analytics

The existing first-party collector accepts supported language URLs and rejects admin/API or unsupported localized paths. The analytics dashboard's Acquisition tab now reports landing-language sessions, page views by language, and store clicks by language. Journey details display landing language. The locale selector emits a language_switch action (subject to existing analytics preferences). Locale transitions between English and translated root documents involve a page load and are counted as a new tab session by the existing cookieless analytics implementation; the pre-navigation click is recorded in the outgoing journey. No new environment variables or external translation service are required.

## Verification

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run audit:seo
node scripts/smoke-analytics.cjs
```

The SEO audit checks language/direction, canonical URLs, reciprocal hreflang links in rendered HTML and sitemap, metadata, structured data, internal links and store links. Visually review each language at desktop/mobile widths, native script glyphs, language menu, Arabic RTL layout, and the search/filter/demo interactions in a real browser before launch.

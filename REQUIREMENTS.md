# Memvey unified site requirements

Source of truth: the supplied Flutter project at /Users/faizan/Desktop/fyizan/hs/hourstory (Memvey rebrand, shared to-dos and private journal), together with the former Couple Todo website requirements. The actual app code and English store listing are authoritative for feature claims.

- One Memvey identity, responsive and dark/light modes, app colors #F05A22 and #7C4DE0, dotted surfaces, app fonts, app icon, supplied screenshots.
- Free shared to-dos; no separate Couple Todo or Hourstory app marketing identity. Current app pricing and trial described clearly, without invented ratings.
- Rebuild homepage + feature, use-case, guides, pricing, download, support, legal and account deletion pages. Preserve legacy search and store-support paths.
- Implement comprehensive topical SEO content: see SEO_PLAN.md for editorial map, published routes and measurement workflow.
- Implement first-party cookieless session analytics, a protected dashboard, deletion, retention, opt-out and no app private content in website event payloads.
- Use user-provided Apple/Google URLs and preserve their existing query parameters in tracked CTA links.
- Verify no-emit TypeScript, lint, unit tests, full build and generated HTML/sitemap/internal links.
- Do not claim verification of production analytics storage until Firebase rules, verified admin authentication and live collection are tested.

- Support English, French, Spanish, German, Simplified Chinese, Arabic (RTL), and Japanese. Preserve English URLs, generate only translated routes, add reciprocal hreflang and language-aware analytics. See LOCALIZATION.md.

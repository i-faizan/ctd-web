# Couple Todo (todoCouples) — Website Requirements & Specification

> **Document version:** 1.0
> **Date:** 2026-03-24
> **Status:** Draft — awaiting approval before implementation
> **Project:** `ctd-web` (Next.js 16 + Tailwind CSS 4 + TypeScript)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Goals & Success Metrics](#2-goals--success-metrics)
3. [Target Audience](#3-target-audience)
4. [Tech Stack & Constraints](#4-tech-stack--constraints)
5. [Information Architecture & Sitemap](#5-information-architecture--sitemap)
6. [Semantic SEO Strategy](#6-semantic-seo-strategy)
7. [Topical Map](#7-topical-map)
8. [Page-by-Page Specifications](#8-page-by-page-specifications)
9. [Copywriting Framework](#9-copywriting-framework)
10. [Design System](#10-design-system)
11. [Performance & Technical SEO](#11-performance--technical-seo)
12. [Analytics & Tracking](#12-analytics--tracking)
13. [Deployment & Infrastructure](#13-deployment--infrastructure)
14. [Content Production Plan](#14-content-production-plan)
15. [Future Phases](#15-future-phases)

---

## 1. Project Overview

### What
A marketing website and SEO content hub for **Couple Todo** — a shared task management app built exclusively for couples. The website serves as the primary organic acquisition channel, ranking for "couple app" and adjacent queries through semantic SEO and topical authority.

### Why
- The app is free with no ad spend planned. Organic search is the primary growth channel.
- "Couple apps" is a competitive but achievable keyword cluster with high commercial intent.
- A well-structured content hub builds topical authority faster than a single landing page.

### What This Is NOT
- Not a web version of the app (no app functionality).
- Not a blog-only site — it's a conversion-focused marketing site with supporting content.
- Not a documentation site.

---

## 2. Goals & Success Metrics

### Primary Goals
1. **Rank on page 1** for "couple todo app", "shared todo list for couples", "couple task manager" within 6 months.
2. **Build topical authority** for the "couple apps" cluster to rank for broader head terms.
3. **Convert visitors to app downloads** (App Store / Play Store) at ≥ 5% CTR on CTA buttons.

### KPIs
| Metric | Target (6 months) |
|--------|-------------------|
| Organic monthly sessions | 10,000+ |
| Core Web Vitals | All green (LCP < 2.5s, INP < 200ms, CLS < 0.1) |
| Download CTA click-through rate | ≥ 5% |
| Domain authority / DR | 20+ |
| Indexed pages | 40+ |
| Average position for primary keywords | Top 20 |

---

## 3. Target Audience

### Primary Persona: "The Organized Partner"
- **Age:** 22–40
- **Relationship:** In a committed relationship, living together or planning to
- **Pain:** Miscommunication about who's doing what; scattered grocery lists in texts; forgotten chores; mental load imbalance
- **Search behavior:** "app for couples to share tasks", "best couple apps", "shared grocery list app", "how to split chores with partner"
- **Device:** Mobile-first (70%+ traffic expected from mobile)

### Secondary Persona: "The Relationship Optimizer"
- **Age:** 25–35
- **Mindset:** Actively looks for tools and advice to improve their relationship
- **Search behavior:** "couple goals apps", "how to communicate better with partner", "reduce arguments about chores"

---

## 4. Tech Stack & Constraints

### Existing Setup
- **Framework:** Next.js 16.2.1 (App Router)
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript 5
- **React:** 19.2.4

### Additional Dependencies (to add)
| Package | Purpose |
|---------|---------|
| `next-sitemap` | Auto-generated sitemap.xml + robots.txt |
| `@next/third-parties` | Google Analytics / Tag Manager integration |
| `next-mdx-remote` or `@next/mdx` | MDX support for blog/content pages |
| `sharp` | Image optimization |
| `framer-motion` | Scroll animations, section reveals |
| `schema-dts` | Type-safe JSON-LD structured data |

### Constraints
- No server-side database. All content is static/MDX files compiled at build time (SSG).
- No user accounts on the website. All CTAs lead to app store links.
- Must score 95+ on Lighthouse for Performance, Accessibility, Best Practices, and SEO.
- Must work without JavaScript for core content (progressive enhancement).
- Zero CLS — no layout shifts from fonts, images, or dynamic content.

---

## 5. Information Architecture & Sitemap

```
/                               → Homepage (primary landing page)
/features                       → All features overview
/features/shared-todo-list      → Feature: Shared task management
/features/grocery-list          → Feature: Grocery mode
/features/chore-tracker         → Feature: Chore management
/features/date-planner          → Feature: Date planning
/features/nudges-appreciation   → Feature: Nudges & appreciation
/features/real-time-sync        → Feature: Real-time sync
/use-cases                      → Use cases hub
/use-cases/living-together      → Moving in together / shared household
/use-cases/newlyweds            → Newlywed organization
/use-cases/long-distance        → Long-distance couples
/use-cases/busy-couples         → Dual-income busy schedules
/blog                           → Blog index (content hub)
/blog/[slug]                    → Individual blog posts (see topical map)
/about                          → About / Our story
/privacy                        → Privacy policy
/terms                          → Terms of service
/download                       → Download redirect / smart app banner
/sitemap.xml                    → Auto-generated
/robots.txt                     → Auto-generated
```

### URL Structure Rules
- All URLs are lowercase, hyphenated, no trailing slashes.
- Feature pages use `/features/[slug]` — keyword-rich slugs.
- Blog posts use `/blog/[slug]` — topically clustered slugs.
- No date-based URLs for blog posts (evergreen content strategy).

---

## 6. Semantic SEO Strategy

### Keyword Clusters

#### Cluster 1: Brand + Product (High Intent)
| Keyword | Volume Est. | Intent | Target Page |
|---------|-------------|--------|-------------|
| couple todo app | Low-Med | Transactional | Homepage |
| shared todo list for couples | Med | Transactional | Homepage + /features/shared-todo-list |
| couple task manager | Med | Transactional | Homepage |
| best app for couples to share tasks | Med | Commercial | Homepage |
| todo app for two people | Low | Transactional | /features/shared-todo-list |

#### Cluster 2: Feature-Specific (Mid Intent)
| Keyword | Target Page |
|---------|-------------|
| shared grocery list app for couples | /features/grocery-list |
| chore tracker for couples | /features/chore-tracker |
| couple date planner app | /features/date-planner |
| shared household task app | /features/shared-todo-list |
| couple reminder app | /features/nudges-appreciation |

#### Cluster 3: Problem-Aware (Informational → Commercial)
| Keyword | Target Page |
|---------|-------------|
| how to split chores with partner | /blog/how-to-split-chores-fairly |
| couple communication about housework | /blog/reduce-chore-arguments |
| apps for couples | /blog/best-apps-for-couples |
| moving in together checklist | /blog/moving-in-together-checklist |
| shared household management | /blog/shared-household-management-guide |

#### Cluster 4: Comparison / Alternatives (Commercial)
| Keyword | Target Page |
|---------|-------------|
| best couple apps 2026 | /blog/best-couple-apps |
| todoist for couples | /blog/todoist-vs-couple-todo |
| shared todo list app comparison | /blog/best-shared-todo-list-apps |
| couple app vs shared notes | /blog/couple-app-vs-shared-notes |

### On-Page SEO Rules
- Every page has a unique `<title>` (50-60 chars) and `<meta description>` (150-160 chars).
- One H1 per page containing the primary keyword naturally.
- H2/H3 hierarchy mirrors the topical structure.
- Internal links between related content pages (hub-and-spoke model).
- Image alt text is descriptive and keyword-relevant (not stuffed).
- Every page has JSON-LD structured data (see Section 11).

### Content Interlinking Strategy
```
Homepage ←→ Feature Pages ←→ Blog Posts
    ↕              ↕              ↕
Use Cases ←→ Feature Pages ←→ Blog Posts
```
- Homepage links to all feature pages and top blog posts.
- Each feature page links to 2-3 related blog posts.
- Each blog post links to the most relevant feature page and 2-3 other blog posts.
- Use case pages link to relevant features and blog posts.
- Every content page has a CTA leading to /download or direct store links.

---

## 7. Topical Map

The topical map establishes Couple Todo as the authority on "couple task management" and adjacent topics. Content is organized in pillar → cluster → supporting structure.

### Pillar 1: Couple Task Management
**Pillar page:** /features/shared-todo-list

| Cluster Article | Slug | Target Keyword |
|----------------|------|----------------|
| How to Split Chores Fairly with Your Partner | /blog/how-to-split-chores-fairly | split chores with partner |
| The Mental Load in Relationships: What It Is & How to Fix It | /blog/mental-load-in-relationships | mental load relationship |
| Why Couples Fight About Housework (And How to Stop) | /blog/reduce-chore-arguments | couples argue about chores |
| Shared Household Management: The Complete Guide | /blog/shared-household-management-guide | shared household management |
| How to Create a Chore Chart That Actually Works for Two | /blog/couple-chore-chart-guide | chore chart for couples |

### Pillar 2: Couple Apps & Tools
**Pillar page:** /blog/best-couple-apps

| Cluster Article | Slug | Target Keyword |
|----------------|------|----------------|
| Best Apps for Couples in 2026 | /blog/best-couple-apps | best apps for couples |
| Best Shared To-Do List Apps for Couples | /blog/best-shared-todo-list-apps | shared todo list app |
| Todoist vs Couple Todo: Which Is Better for Couples? | /blog/todoist-vs-couple-todo | todoist for couples |
| Why Generic Task Apps Don't Work for Couples | /blog/why-generic-task-apps-fail-couples | task app for couples |
| Couple App vs Shared Notes: What Actually Works | /blog/couple-app-vs-shared-notes | couple app vs notes |

### Pillar 3: Grocery Shopping as a Couple
**Pillar page:** /features/grocery-list

| Cluster Article | Slug | Target Keyword |
|----------------|------|----------------|
| Best Shared Grocery List Apps for Couples | /blog/best-shared-grocery-list-apps | shared grocery list app |
| How to Grocery Shop Together Without Losing Your Mind | /blog/grocery-shopping-as-couple | couple grocery shopping |
| Meal Planning for Two: A Simple System | /blog/meal-planning-for-couples | meal planning for two |
| How to Save Money on Groceries as a Couple | /blog/save-money-groceries-couple | couple grocery budget |

### Pillar 4: Couple Life Organization
**Pillar page:** /use-cases/living-together

| Cluster Article | Slug | Target Keyword |
|----------------|------|----------------|
| The Ultimate Moving In Together Checklist | /blog/moving-in-together-checklist | moving in together checklist |
| How to Manage Finances as a Couple | /blog/couple-finance-management | couple finance management |
| Date Night Ideas + How to Actually Plan Them | /blog/date-night-planning-guide | plan date nights |
| Newlywed Organization: Setting Up Your Shared Life | /blog/newlywed-organization-guide | newlywed organization |
| How to Communicate Better About Household Responsibilities | /blog/communicate-household-responsibilities | communicate about housework |

### Pillar 5: Relationship Communication & Habits
**Pillar page:** /blog/couple-communication-guide

| Cluster Article | Slug | Target Keyword |
|----------------|------|----------------|
| How to Build Better Habits as a Couple | /blog/couple-habits-guide | couple habits |
| The 5-Minute Daily Check-In That Saves Relationships | /blog/daily-couple-check-in | couple check in |
| How to Stop Nagging Your Partner (Without Giving Up) | /blog/stop-nagging-partner | stop nagging partner |
| Teamwork in Relationships: Why It Matters More Than Romance | /blog/teamwork-in-relationships | teamwork in relationship |

**Total planned content pieces: ~28 blog posts + 6 feature pages + 4 use case pages + 5 static pages = ~43 pages**

---

## 8. Page-by-Page Specifications

### 8.1 Homepage `/`

**Purpose:** Primary landing page. Convert visitors searching for couple task apps.

**Title tag:** `Couple Todo — The Shared To-Do List Built for Two`
**Meta description:** `Assign tasks, share grocery lists, plan dates, and tackle chores together. The beautifully simple to-do app built exclusively for couples.`

**Sections (scroll order):**

1. **Hero**
   - Headline: Problem-aware hook (e.g., "Stop texting grocery lists. Start getting things done together.")
   - Subheadline: One-sentence value prop
   - Two CTAs: "Download Free" (primary) + "Try Demo" (secondary/ghost)
   - Hero image: App screenshot mockup (phone frame) showing Today dashboard
   - Trust signal: "Free forever. No ads. No sign-up wall."

2. **Social Proof Bar**
   - App Store rating (when available)
   - Number of couples using the app (when available)
   - One-line testimonial or press mention (when available)
   - Fallback for launch: "Built by a couple, for couples" + featured on badge

3. **Problem → Solution**
   - Left: Pain points with icons (scattered texts, forgotten tasks, "I thought you were doing that" moments, unequal mental load)
   - Right: How Couple Todo solves each one
   - Visual: Before/after or problem/solution cards

4. **Feature Highlights (6 cards)**
   - Each card: Icon + title + one-line description + link to feature page
   - Cards: Shared Tasks, Grocery Mode, Chore Tracker, Date Planner, Nudges & Appreciation, Real-time Sync
   - Layout: 3×2 grid on desktop, scrollable on mobile

5. **How It Works (3 steps)**
   - Step 1: "Sign up & invite your partner" — invite code illustration
   - Step 2: "Add tasks to shared lists" — task creation screenshot
   - Step 3: "Get things done together" — completed tasks + streak screenshot

6. **Use Case Showcase**
   - Tabs or horizontal scroll: Living Together | Newlyweds | Busy Couples | Long Distance
   - Each tab: Short paragraph + relevant screenshot + CTA to use case page

7. **Testimonials / Social Proof**
   - 3 testimonial cards (placeholder design — populate when reviews come in)
   - Star ratings + names + "together for X years"

8. **Comparison Table**
   - Couple Todo vs generic to-do apps (Todoist, Google Tasks, Apple Reminders)
   - Columns: Feature | Couple Todo | Generic Apps
   - Rows: Built for 2, Shared lists, Nudges, Grocery mode, Streaks, Free

9. **Final CTA Section**
   - Emotional headline: "Your relationship deserves better than a shared note."
   - Download buttons (App Store + Play Store)
   - QR code for quick mobile download

10. **Footer**
    - Links: Features, Blog, About, Privacy, Terms, Download
    - Social links (if applicable)
    - "Made with ❤️ for couples everywhere"

**Structured Data:** `SoftwareApplication` + `Organization` + `WebSite` with `SearchAction`

---

### 8.2 Feature Pages `/features/[slug]`

**Template structure (shared across all 6 feature pages):**

1. **Feature Hero**
   - H1 with primary keyword
   - 2-3 sentence description of the feature
   - Screenshot/mockup of the feature in action
   - CTA: "Try it free"

2. **Deep Dive**
   - 3-5 sub-sections with H2s covering specific capabilities
   - Each sub-section: description + screenshot or illustration
   - Example for Grocery Mode: Categories, Quantity tracking, Real-time partner sync, One-tap check-off

3. **Why This Matters for Couples**
   - Emotional/relatable angle connecting the feature to relationship health
   - Statistics or research citation if available

4. **Related Features**
   - Cards linking to 2-3 other feature pages

5. **Related Blog Posts**
   - Cards linking to 2-3 topically related blog articles

6. **CTA Section**
   - Download CTA with app store badges

**Individual Feature Pages:**

| Page | H1 | Key Sections |
|------|-----|-------------|
| /features/shared-todo-list | Share Your To-Do List with Your Partner | Assign tasks (Me/Partner/Both), Priority levels, Due dates, Activity log per task, Comments on tasks |
| /features/grocery-list | Shared Grocery List for Couples | Smart categories (Produce, Dairy, etc.), Quantity tracking, Real-time sync while shopping, One-tap check-off |
| /features/chore-tracker | Chore Tracker for Couples | Room-based organization, Fair division visibility, Streak tracking, Gentle nudge reminders |
| /features/date-planner | Plan Date Nights Together | Shared date ideas list, Due dates and reminders, Notes and details per date, Never forget a plan |
| /features/nudges-appreciation | Nudges & Appreciation | Gentle reminder tones, 3 nudge limit per day, Appreciation reactions, Keep things positive |
| /features/real-time-sync | Real-Time Sync | Instant updates, See partner activity, Cloud-based, Works on any device |

---

### 8.3 Use Case Pages `/use-cases/[slug]`

**Template structure:**

1. **Hero with persona-specific headline**
2. **The challenge** — describe the specific situation and pain
3. **How Couple Todo helps** — 3-4 feature-mapped solutions
4. **Day-in-the-life scenario** — relatable narrative
5. **CTA**

| Page | Persona | Key Angle |
|------|---------|-----------|
| /use-cases/living-together | Couples moving in together | First time sharing a household, establishing routines |
| /use-cases/newlyweds | Newly married couples | Post-wedding life organization, merging households |
| /use-cases/long-distance | Long-distance couples | Staying coordinated across distance, shared planning |
| /use-cases/busy-couples | Dual-income busy couples | Time-poor, need efficiency, reducing friction |

---

### 8.4 Blog `/blog` and `/blog/[slug]`

**Blog Index Page:**
- Featured/latest post hero
- Grid of posts with: title, excerpt, reading time, category tag
- Category filter tabs: Relationships, Organization, Apps & Tools, Lifestyle
- Pagination or infinite scroll (prefer pagination for SEO)

**Blog Post Template:**
1. **Article header:** H1, author, date, reading time, category
2. **Table of contents** (auto-generated from H2s, sticky sidebar on desktop)
3. **Content body** with MDX support for:
   - Custom callout boxes (tip, warning, pro-tip)
   - In-content CTAs ("Try this feature in Couple Todo →")
   - Comparison tables
   - Image with caption
   - Embedded app screenshots
4. **Author bio** (brief, links to About)
5. **Related posts** (3 posts from same topical cluster)
6. **CTA banner** ("Ready to get organized together?")
7. **Schema:** `Article` with `author`, `datePublished`, `dateModified`

**Content Guidelines for Blog Posts:**
- Length: 1,200–2,500 words (comprehensive but not padded)
- Every post must naturally mention Couple Todo at least once, with a contextual CTA
- Tone: Warm, practical, slightly playful — never preachy or clinical
- Use real-world examples and scenarios couples relate to
- Include actionable takeaways (not just "use our app")
- Internal link to at least 2 other blog posts and 1 feature page

---

### 8.5 Static Pages

**About `/about`:**
- Short story: "Built by a couple who were tired of texting grocery lists"
- Mission statement
- Values: Privacy-first, simplicity, built for two
- Team photo/illustration (optional)

**Privacy Policy `/privacy`:**
- Standard privacy policy covering app and website
- Clear language about data collection (Firebase, analytics)
- GDPR/CCPA considerations

**Terms of Service `/terms`:**
- Standard terms for a free app

**Download `/download`:**
- Smart redirect: detect OS and redirect to appropriate store
- Fallback: page with both store badges + QR code
- UTM parameter passthrough for attribution

---

## 9. Copywriting Framework

### Voice & Tone
- **Voice:** Warm, supportive, practical — like advice from a friend who's figured it out
- **Tone:** Slightly playful, never corporate. Direct, never preachy.
- **POV:** Second person ("you" and "your partner"), occasionally first-person plural ("we built this because...")

### Messaging Hierarchy
1. **Primary message:** "The to-do list built for two"
2. **Supporting messages:**
   - "Stop texting grocery lists"
   - "No more 'I thought you were doing that'"
   - "Shared tasks, no confusion"
   - "Get things done together"
3. **Trust messages:**
   - "Free forever. No ads."
   - "Private by design — invite-only, no social feeds"
   - "Built by a couple, for couples"

### CTA Copy (variants for A/B testing)
- Primary: "Download Free" / "Get Started Free" / "Try Couple Todo"
- Secondary: "See How It Works" / "Try Demo" / "Explore Features"
- In-content: "Try this in Couple Todo →" / "See it in action →"

### Conversion Copy Principles
1. **Lead with the pain, not the feature.** "Stop arguing about who's buying milk" > "Shared grocery list feature"
2. **Specificity sells.** "6 pre-built lists for groceries, chores, dates, finance, home, and errands" > "Customizable lists"
3. **Social proof where possible.** Even "Join X couples" when numbers are available.
4. **Reduce friction.** Emphasize: free, no credit card, no sign-up wall, 30-second setup.
5. **Emotional outcome.** Frame features as relationship benefits: "Spend less time managing, more time together."

### Headline Formulas for Blog Posts
- How to [desired outcome] — "How to Split Chores Fairly with Your Partner"
- [Number] [things] for [audience] — "7 Apps Every Couple Needs in 2026"
- [Problem]: [what it is] and [how to fix it] — "The Mental Load: What It Is and How to Share It"
- [X] vs [Y]: [question] — "Todoist vs Couple Todo: Which Is Better for Couples?"
- The [adjective] guide to [topic] — "The Complete Guide to Shared Household Management"

---

## 10. Design System

### Brand Colors (from app)
| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `primary` | #F05A22 | #FF5A1F | CTAs, links, accents |
| `primary-hover` | #D94F1E | #E5511B | Button hover states |
| `bg-page` | #F9F6F7 | #050505 | Page background |
| `bg-card` | #FFFFFF | #121214 | Cards, sections |
| `text-primary` | #0F172A | #FFFFFF | Headlines, body text |
| `text-secondary` | #64748B | #A1A1AA | Captions, meta text |
| `border` | #E2E8F0 | #222226 | Dividers, card borders |
| `green` | #10B981 | #10B981 | Success, grocery |
| `blue` | #3B82F6 | #3B82F6 | Info, chores |
| `purple` | #8B5CF6 | #8B5CF6 | Finance |
| `pink` | #EC4899 | #EC4899 | Dates, love |

### Typography
- **Font:** Inter (variable, self-hosted via `next/font`)
- **Scale:**
  - H1: 48px / 56px line-height (mobile: 36px / 44px)
  - H2: 36px / 44px (mobile: 28px / 36px)
  - H3: 24px / 32px (mobile: 20px / 28px)
  - Body: 18px / 28px (mobile: 16px / 26px)
  - Small: 14px / 20px
- **Weights:** 400 (body), 500 (UI elements), 600 (subheadings), 700 (headings)

### Component Library (build from scratch with Tailwind)
- **Button:** Primary (orange fill), Secondary (outline), Ghost (text only)
- **Card:** Feature card, Blog post card, Testimonial card, Comparison card
- **Section:** Alternating bg colors, max-w-6xl centered, generous vertical padding
- **App Screenshot:** Phone frame mockup component (reusable, responsive)
- **CTA Banner:** Full-width section with headline + store badges
- **Store Badge:** Apple App Store + Google Play Store SVG badges
- **Navigation:** Sticky header with logo, nav links, "Download" CTA button
- **Footer:** Multi-column links + legal + social
- **Blog:** TOC sidebar, MDX components (callout, comparison table, image-caption)
- **FAQ Accordion:** For feature pages and blog posts (generates `FAQPage` schema)

### Dark Mode
- Respect system preference via `prefers-color-scheme`
- Optional manual toggle in nav
- All colors have light/dark variants (see color table above)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px–1024px
- Desktop: > 1024px
- Max content width: 1152px (72rem)

### Animations
- Scroll-triggered fade-in-up for sections (framer-motion, `once: true`)
- Subtle hover transitions on cards and buttons (150ms ease)
- No hero animations that delay LCP
- Reduced motion: respect `prefers-reduced-motion`

---

## 11. Performance & Technical SEO

### Core Web Vitals Targets
| Metric | Target |
|--------|--------|
| LCP | < 2.0s |
| INP | < 150ms |
| CLS | 0 |

### Image Strategy
- All screenshots served as WebP/AVIF via `next/image`
- Explicit `width` and `height` on all images (zero CLS)
- Lazy loading for below-fold images
- Hero image: priority loaded, preconnected
- App screenshots: standardized phone mockup frame component

### Font Strategy
- Self-host Inter via `next/font/google` with `display: swap`
- Subset to latin only
- Preload the primary weight (400, 700)

### Structured Data (JSON-LD)
| Page Type | Schema |
|-----------|--------|
| Homepage | `SoftwareApplication` + `Organization` + `WebSite` |
| Feature pages | `SoftwareApplication` + `FAQPage` (if FAQ section) |
| Blog posts | `Article` + `BreadcrumbList` |
| Blog index | `CollectionPage` + `BreadcrumbList` |
| Use case pages | `WebPage` + `BreadcrumbList` |
| All pages | `BreadcrumbList` |

### Meta & Open Graph
- Every page: `<title>`, `<meta name="description">`, `<link rel="canonical">`
- Open Graph: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- Twitter Card: `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`
- OG images: Auto-generated or per-page custom (1200×630px)

### Sitemap & Robots
- `next-sitemap` generates `/sitemap.xml` and `/robots.txt` at build time
- All content pages included; utility pages (404, etc.) excluded
- `lastmod` updated on each build

### Redirects & 404
- Custom 404 page with search and popular links
- Redirect map for any future URL changes (next.config.ts)

### Security Headers
- Content-Security-Policy
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin

---

## 12. Analytics & Tracking

### Tools
- **Google Analytics 4** via `@next/third-parties` (loaded after consent)
- **Google Search Console** (verify at deploy)

### Events to Track
| Event | Trigger |
|-------|---------|
| `download_cta_click` | Any download/store CTA click |
| `demo_cta_click` | "Try Demo" button click |
| `feature_page_view` | Feature page load |
| `blog_post_read` | Blog post scrolled > 75% |
| `outbound_link_click` | Any external link click |

### UTM Strategy
- All app store links include UTM parameters: `?utm_source=website&utm_medium=organic&utm_campaign=[page-slug]`
- Track which pages drive the most downloads

---

## 13. Deployment & Infrastructure

### Hosting
- **Vercel** (optimal for Next.js, free tier sufficient at launch)
- Custom domain: TBD (e.g., `coupletodo.app` or `coupletodo.com`)

### Build & Deploy
- Static Site Generation (SSG) for all pages — no server-side rendering needed
- Automatic deploys on push to `main` branch
- Preview deployments for PRs

### Environment Variables
| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID |
| `NEXT_PUBLIC_APP_STORE_URL` | Apple App Store link |
| `NEXT_PUBLIC_PLAY_STORE_URL` | Google Play Store link |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |

---

## 14. Content Production Plan

### Phase 1: Launch (Week 1-2)
Build and deploy:
- Homepage
- All 6 feature pages
- Download page
- About, Privacy, Terms
- Blog infrastructure (index + template)
- 3 foundational blog posts:
  1. "Best Apps for Couples in 2026" (comparison, high volume)
  2. "How to Split Chores Fairly with Your Partner" (problem-aware, evergreen)
  3. "Best Shared Grocery List Apps for Couples" (feature-adjacent, commercial)

### Phase 2: Topical Authority (Week 3-6)
Publish 2 blog posts per week:
- Prioritize by search volume and topical coverage
- Order: Pillar 1 cluster → Pillar 2 cluster → Pillar 3 cluster
- 4 use case pages
- Build internal link network as content grows

### Phase 3: Expansion (Week 7-12)
- Remaining blog posts from topical map
- Add FAQ sections to feature pages (for `FAQPage` schema + featured snippets)
- Refine copy based on Search Console data (CTR optimization)
- Add testimonials as reviews come in

### Phase 4: Optimization (Ongoing)
- Update "Best of 2026" posts quarterly
- Add new blog posts based on Search Console keyword opportunities
- A/B test CTA copy and placement
- Expand topical map based on emerging keyword gaps

---

## 15. Future Phases (Out of Scope for V1)

- Localization / i18n (multi-language content)
- Web app version (actual app functionality in browser)
- User-generated content (couple stories, tips)
- Email newsletter and lead magnet
- Comparison landing pages (Couple Todo vs [competitor])
- Video content and YouTube SEO
- Affiliate or partnership pages

---

## Appendix A: File Structure

```
ctd-web/
├── app/
│   ├── layout.tsx                  # Root layout (nav, footer, fonts, analytics)
│   ├── page.tsx                    # Homepage
│   ├── features/
│   │   ├── page.tsx                # Features hub
│   │   └── [slug]/
│   │       └── page.tsx            # Individual feature pages
│   ├── use-cases/
│   │   ├── page.tsx                # Use cases hub
│   │   └── [slug]/
│   │       └── page.tsx            # Individual use case pages
│   ├── blog/
│   │   ├── page.tsx                # Blog index
│   │   └── [slug]/
│   │       └── page.tsx            # Blog post (MDX rendered)
│   ├── about/
│   │   └── page.tsx
│   ├── download/
│   │   └── page.tsx
│   ├── privacy/
│   │   └── page.tsx
│   ├── terms/
│   │   └── page.tsx
│   ├── not-found.tsx               # Custom 404
│   ├── globals.css
│   └── sitemap.ts                  # Dynamic sitemap generation
├── components/
│   ├── ui/                         # Base UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── accordion.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── nav.tsx
│   │   └── mobile-nav.tsx
│   ├── sections/                   # Homepage & shared sections
│   │   ├── hero.tsx
│   │   ├── features-grid.tsx
│   │   ├── how-it-works.tsx
│   │   ├── comparison-table.tsx
│   │   ├── testimonials.tsx
│   │   ├── cta-banner.tsx
│   │   └── social-proof-bar.tsx
│   ├── blog/
│   │   ├── post-card.tsx
│   │   ├── toc.tsx
│   │   ├── mdx-components.tsx
│   │   └── callout.tsx
│   ├── phone-mockup.tsx            # Reusable app screenshot frame
│   └── store-badges.tsx            # App Store + Play Store badges
├── content/
│   └── blog/                       # MDX blog posts
│       ├── best-couple-apps.mdx
│       ├── how-to-split-chores-fairly.mdx
│       └── ...
├── lib/
│   ├── metadata.ts                 # Shared metadata helpers
│   ├── schema.ts                   # JSON-LD structured data generators
│   ├── blog.ts                     # Blog content loading utilities
│   └── constants.ts                # Store URLs, site config
├── public/
│   ├── images/
│   │   ├── screenshots/            # App screenshots for mockups
│   │   ├── og/                     # Open Graph images
│   │   └── icons/                  # Feature icons, list icons
│   ├── logo-orange.png
│   ├── logo-white.png
│   └── favicon.ico
├── next.config.ts
├── next-sitemap.config.js
├── tsconfig.json
├── package.json
└── REQUIREMENTS.md                 # This document
```

---

## Appendix B: SEO Checklist Per Page

Before publishing any page, verify:

- [ ] Unique `<title>` tag (50-60 chars, primary keyword included)
- [ ] Unique `<meta description>` (150-160 chars, includes CTA language)
- [ ] Single H1 with primary keyword
- [ ] Logical H2/H3 hierarchy
- [ ] Canonical URL set
- [ ] Open Graph tags complete (title, description, image, url)
- [ ] Twitter Card tags complete
- [ ] JSON-LD structured data valid (test with Google Rich Results)
- [ ] Internal links to 2+ related pages
- [ ] At least one download CTA
- [ ] All images have descriptive alt text
- [ ] All images use `next/image` with explicit dimensions
- [ ] Page loads in < 2s on 3G throttled
- [ ] No layout shifts (CLS = 0)
- [ ] Mobile responsive and thumb-friendly CTAs
- [ ] Breadcrumb navigation present

---

*End of specification. Awaiting approval before implementation begins.*

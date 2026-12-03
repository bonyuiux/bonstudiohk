# Project log: bonstudiohk.com

> **Agents: read this first.** Update it (newest entry at the top of "Log") when you change something significant.

## Current status (2026-12-01)

- **Live:** https://bonstudiohk.com on **Cloudflare Workers** (static files + a tiny script that redirects www). Domain and DNS are in the owner's Cloudflare account (Bonphotograph@gmail.com), zone `bonstudiohk.com`.
- **Updates go live automatically:** every push to `main` triggers a Cloudflare Workers Build (`npx wrangler deploy`, which runs `npm run build` first via `wrangler.jsonc`). Build status: Cloudflare → Workers & Pages → bonstudiohk → Deployments.
- **How the site is built:** Next.js static export (`output: "export"`). Photos are resized ahead of time by `scripts/build-images.mjs` into `public/img/<width>/` (WebP, gitignored) and picked by `src/lib/image-loader.ts`. Old Framer redirects and cache headers live in `public/_redirects` and `public/_headers`.
- **DNS:** `bonstudiohk.com` and `www` are Worker custom domains (managed by Cloudflare). The Google site-verification TXT record is kept. The old Framer records were A 31.43.160.6, A 31.43.161.6 and CNAME www → sites.framer.app; add them back to roll back.
- **Framer:** still paid. Cancel after a few days once Search Console shows the new pages being crawled.
- **Code:** GitHub `bonyuiux/bonstudiohk`, branch `main`. Content in `src/content/`.
- **Language:** English only for now. Traditional Chinese may come later (`/zh-hk/...`).

## Decisions

- **Current direction (2026-11-26):** the original Framer structure, with a simplified type and spacing system and a carousel hero (see `docs/DESIGN.md`). The exact replica is on branch `archive/og-replica`.
- **Enquiries go to WhatsApp** (owner's choice). The form writes a message from the answers and opens WhatsApp, then shows `/thankyou`. There is no server, database or email service to maintain.
- **Facebook link:** the Framer contact page said "Facebook" but had no URL, so it is left out. Add it to `site.ts` if there is a page.
- Location captions from the Framer gallery ("Croatia, 2025"…) were not attached to specific photos in Framer, so they are not shown, to avoid labelling photos wrongly.

## After go-live (owner)

1. ~~Submit the sitemap~~ (done 2026-12-02). URL-inspect the home page and request indexing in Search Console.
2. ~~GA4: mark `generate_lead` as a key event~~ (done 2026-12-02). Link Search Console in GA4 (Admin > Product links).
3. Cancel Framer after a few days.
4. Delete the unused Vercel project `bonstudiohk` (created by mistake on 2026-11-30; nothing is served from it).
5. Then the marketing plan: Google Business Profile, reviews, answer-shaped content (see `docs/MARKETING.md`).

## Log (newest first)

### 2026-12-03: AdCopilot set up (GA4, Search Console, morning check)
- AdCopilot is connected and signed in as the owner's Google login. It reaches Search Console (`sc-domain:bonstudiohk.com`), GA4 (property `properties/527233051`, the one `G-QFZT5G20BF` reports to), Tag Manager (no containers; the site uses gtag directly) and Google Sheets. Google Ads is connected, but this login has no Ads account yet.
- The cloud environment `bonstudiohk` now allows `mcp.adcopilot.cloud`, so cloud sessions can use the connector too.
- GA4: `generate_lead` is a key event (set 2026-12-02). Last 7 days: 3 `generate_lead`, 3 `whatsapp_click`, 3 `instagram_click`, 4 `form_start`, 150 page views. `track()` in `src/lib/analytics.ts` sends `generate_lead` for every lead event.
- Search Console: `https://bonstudiohk.com/sitemap.xml` submitted on 2026-12-02. Google read it at once (11 URLs, 0 errors, 0 warnings). None indexed yet, which is normal in the first days.
- The AdCopilot morning check is saved as a Claude scheduled task on the owner's computer, weekdays at 08:07 HKT. AdCopilot saw its first run on 2026-12-03. It is a desktop task, so it runs only while the computer is on.
- Still open: link Search Console to GA4 (GA4 Admin > Product links; no API for it). Open a Google Ads account when ready to advertise.

### 2026-12-01: Live on Cloudflare
- Moved from "Vercel later" to Cloudflare, where the owner's domain already lives. The site is a static export served by a Worker with static assets (`wrangler.jsonc`, `worker/index.js`).
- Cloudflare Workers Builds is connected to GitHub: each push to `main` deploys. The deploy runs the build itself (`build.command`), because the dashboard build command had been left empty.
- Switch: Framer DNS records deleted by the owner; a watcher script attached `bonstudiohk.com` and `www` as Worker custom domains within seconds (14:10 UTC). The test domain `new.bonstudiohk.com` was removed.
- Checked live at 1440 and 390: all 10 pages and every photo load, www → apex 301, `/home` → `/` 301, sitemap and robots OK. The only failed request seen from the session's sandbox was googletagmanager.com, which its network blocks.
- Cloudflare API token "bonstudiohk deploy" (Workers + zone DNS write, bonstudiohk.com only) is saved as a network secret on the `bonstudiohk` cloud environment.

### 2026-11-27: Hero line, home structure
- Hero slogan: "Framing memories in the making." The hand line is now a tapered ink stroke (thin start, swell, fine upward flick), revealed by a moving mask so it draws like a pen. The old line with its end loop looked unfinished.
- Home is now hero → gallery (with sidebar) → full-width statement (no sidebar): "I capture quiet moments as they unfold…" / "A Hong Kong-based photographer…" → "Have something in mind?" + form → footer. The Services section was removed from home (it stays on /service).

### 2026-11-26 (late): Owner's gallery + polish picks applied
- Picks (`docs/choices/bon-gallery-choices.html`): layout **C, photo first, text as caption**; area **C, soft panel**; polish **1, handwritten line on the hero**.
- Category, Hong Kong and /work pages now open on the photo browser; title → paragraph → (sessions) → button follow it.
- **Cue that there's text underneath** (owner asked): the photo screen is a little shorter than the window, so the page title always shows in the first view (desktop: title at 813px in a 900px window; tablet: 641/1000; phone: 603/844). Tablet and phone use a square panel so landscape photos aren't lost in a tall one.
- Soft panel: `--surface` behind the photo, a 32px mount (16px on phones). The viewfinder corners around the stage were removed (the panel marks the area now). Thumbnails keep the frame corners.
- Hand line: a pen-stroke swash under the hero line (`.hero__line` + `.hand`), drawn after the words arrive and again on hover. Added to the line language as "Hand line" (one per site).
- Verified at 1440/900/390: 4 text styles each, no odd values, no console errors.

### 2026-11-26 (night): Owner's copy, line language, Kengo Hino-style gallery
- **Copy:** the owner's final copy applied everywhere, SEO titles and descriptions included (each /work page now has its own). The menu now says "Services". All copy is read from `src/content/` (new: `homeSections`, `serviceItemsLong`, `categoryButton`, `thankYou`, `notFound`, `site.footer`). Unused `services`, `nav` and `enquiryTypes` were removed from `site.ts`. Conventions are in `docs/COPY.md`.
- **Line language** is now a rule (`docs/DESIGN.md`, CLAUDE.md/AGENTS.md): progress line, frame corners, drawn underline, hairline. The thumbnail frame now has 4 corners and "focuses in"; keyboard focus uses the corners instead of a brown box.
- **Gallery (default = layout A + viewfinder corners, pending the owner's pick):** the gallery is one window-tall screen marked by 16px viewfinder corners. Photos are centred (they used to be left-aligned, which left gaps). Thumbnails are an even 3:2 (96×64) column that slides so the current one stays in the middle. Phones get a 4:5 stage and a 60×40 strip.
- Choice page for the owner: `docs/choices/bon-gallery-choices.html` (4 layouts, 3 ways to mark the area, 7 line-drawn polish ideas).

### 2026-11-26 (evening): Owner said no to the last round. Rollback + fixes
- Home below the hero is back to the previous version: two-column gallery, "Service", "Contact us". WorksIndex removed. `serviceItems` copy reverted (also shows on /service).
- Hero: no progressive blur, no slow zoom, no pill button. There's now one text + arrow link (`.textlink`).
- **Bug fixed:** the window-light rule `.has-light > :not(.light)` overrode `.side`'s `position: sticky`. The sidebar was pushed 48px down and stopped sticking. The rule now uses `:where()` (zero specificity).
- Page titles are one step smaller (28/32/40) and trimmed to cap height with `text-box`, so the capital lines up with the sidebar logo.
- Photo browser cursor follows the pointer exactly, with no spring lag (`cursor.tsx` patched).
- Footer: compact, page colour, thin top line, no light patch, no second logo.
- Owner's picks (`docs/choices/bon-studio-choices.html`): titles **C, quiet** (24/28/32, which applies to the hero line too); hero link **B**: no line at rest, the line draws in on hover and the → nudges (footer link matches); texture **A**, light + grain on pages; footer not picked, so the compact line version stays.

### 2026-11-26 (later): Copy rewrite, hero B+C, photo browser, works index, Motion Primitives, window light
- Copy rewritten after Dan Taylor Watt's "How to AI-proof your writing" and the humanizer skill (see `docs/COPY.md`; ⚑ lines need the owner's check). No em dashes left in page copy.
- Hero: versions B + C combined (big line + per-slide label + category button); version switcher removed.
- Category and /work pages: Kengo Hino-style `PhotoBrowser`. Home: `WorksIndex` (row per category, sideways strip).
- Installed 8 Motion Primitives components (patched AnimatedGroup and Magnetic for React 19 lint rules). Added clsx, tailwind-merge, react-use-measure.
- Window-light texture (`Light`) on every page + footer; faint grain overlay.
- Verified at 1440/900/390: still exactly 4 text styles per screen size, no odd values, no console errors.

### 2026-11-26: New type + spacing system, Rinko-style nav, carousel hero (owner's pain points)
- Pain points: too many type sizes and styles (labels above titles, descriptions, tags); inconsistent spacing (5–6 values in one block on the Hong Kong page); the sticky sidebar touched the top; the hero text was too big and too loose; the "I capture quiet moments" section was unnecessary.
- References: rinkokawauchi.com/publications (minimal left text menu, clear spacing), mikiyatakimoto.com (full-bleed image, name top-left).
- Now: 2 families (Italiana = logo face, Jost), 4 roles, 2 weights; spacing scale 8/16/24/48/section; text-only sidebar with a dot for the current page, sticky at 48px; phone Menu; hero = auto carousel (film + 4 photos) with a line indicator and **3 text versions (A image only / B tagline / C captions) in a temporary switcher**. About-statement section removed. /work pages now use the shell instead of a second hero. Inter dropped; form fields use Jost 16 (no iOS zoom).
- Verified at 1440/900/390px: exactly 4 text styles per screen size, no odd pixel values, no console errors.
- Installed design-system-ops (36 skills) at `.claude/skills/design-system-ops`; guide in `docs/DESIGN-SYSTEM-OPS.md`.
- The previous exact Framer replica is kept on branch `archive/og-replica`.

### 2026-11-25: 1:1 replica of the original Framer site (owner decision: "back to OG, 100%")
- All redesign work (paper/dark versions, new type system) is replaced by an exact rebuild of the live Framer site. Measured every text element, photo and section on all 12 pages at 1440, 810 and 390px, rebuilt to those numbers, then diffed: text and photos land within 3px of the original everywhere checked.
- Kept from the migration: WhatsApp enquiry flow (the original form's fields), GA4/GTM/Ads/Meta/TikTok tags and lead events, UTM attribution, SEO (original titles/descriptions, sitemap, JSON-LD, alt text).
- Original quirks kept on purpose: copy as written ("I captures…", "alive.With", "2025 Own by Bon Studio."), phone has no menu (only the logo bar and the Works tabs on home), unlabelled "Facebook" text, blue phone number.
- Original quirks NOT copied: the 200px blank strip under the footer; the Event page's duplicate Wedding title; the tablet Event sidebar highlighting Wedding; a tablet-only crop of one /work photo.

### 2026-11-25: Back to the original layout, with a clean type and spacing system (owner decision)
- Owner rejected the dark Izanami direction overall. Kept from it: the type hierarchy of the service blocks (number → title → ink summary → grey detail → line link).
- Restored the original Framer structure: sticky sidebar nav on the left of every page, content on the right; home keeps the full-width hero above. Light warm-paper palette restored.
- New `TextBlock` component is the only way text is laid out; new named spacing scale (tight/stack/block/row/section/gallery) used by every component.
- Checked on 8 pages: at 1440px all headings and paragraphs start at x=48 (sidebar) or x=320 (content); at 390px all at x=20. No odd pixel values.
- Removed: dark palette, section rail, parallax drift, clock, full-screen desktop menu.

### 2026-11-25: Izanami-style layout, dark palette, motion (owner feedback)
- Feedback: "multiple alignments within the same site look messy"; reference https://izanami-official.com/ for layout, transitions and vibe. Owner chose a **dark** palette.
- Palette: warm night (`#110d09` background, `#ede6dc` text, `#a39788` muted at 6.9:1). Semantic role names unchanged, so components did not need new class names.
- Layout: two alignment lines (`grid-site`, `axis-*` utilities in globals.css). Checked on 8 pages at 1440px: headings and paragraphs start only at x=112 (margin) or x=422 (content line); the footer clock aligns to the right margin.
- Services are now full-width sections (words left, photo right) instead of four equal cards. Navigation moved into a full-screen menu; the WhatsApp pill stays in the header.
- Motion: CSS reveals driven by one IntersectionObserver (`RevealObserver`), `Drift` parallax (desktop only), page crossfade (`app/template.tsx`), menu clip-path wipe. Reduced motion removes movement.
- Removed `ServiceList`, `ButtonLink`, `PageIntro`, `Reveal`; added `Band`, `PageHead`, `LineLink`, `Figure`, `Drift`, `HKClock`, `ServiceSections`.

### 2026-11-25: Type system simplified (owner feedback)
- Feedback: "the font system is too complex; there are multiple styles within the same area" (home intro, About "approach" block).
- 8 roles → 5 (`t-display`, `t-title`, `t-heading`, `t-body`, `t-small`); 5 weights → 3 (Cormorant 300/400, Jost 400). Lead and body merged into one 18px reading size. All 23 eyebrow labels removed. Inline links are now body text with an underline.
- Owner rule: every size, line height and spacing value is an even number of pixels. Fluid `clamp()` sizes replaced with steps at 768px and 1024px. Checked by scanning computed styles on 9 pages at 390, 820 and 1440px: no odd values except the browser's own `<option>` padding.

### 2026-11-25: Migration from Framer
- Scraped all 12 Framer pages (text, 66 photos, hero video, logos, favicon, social image).
- Built in Next.js 16 with the new design system, all pages kept at the same URLs, plus `/styleguide`.
- Marketing layer: `src/lib/analytics.ts`, `src/components/Analytics.tsx`, `src/lib/attribution.ts`. Tested with dummy IDs; all tags received the expected events.
- SEO: per-page metadata, sitemap, robots, JSON-LD, alt text written for every photo.

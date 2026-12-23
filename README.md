# Koffiea Origin — Indonesian Coffee Encyclopedia & Atlas

A bilingual (**Indonesian & English**) public educational platform, digital coffee encyclopedia, and interactive Indonesian coffee atlas built with a **Rp0 static data-driven architecture**.

> **Author:** Zidane Rosyidi ([GitHub](https://github.com/noneedhere) · [LinkedIn](https://www.linkedin.com/in/zidane-rosyidi-6b438333b/))  
> **Scope:** Non-commercial public educational platform (not an e-commerce store or coffee shop).

---

## Core Features

- **5 Main Pages + 2 Reusable Detail Templates (ID & EN):**
  - `Home` (`/[locale]/`) — 9-section editorial landing experience driven by live datasets (Featured Origins, *From Seed to Cup* timeline, balanced *Coffee & Science* preview, Featured Articles, Source Transparency).
  - `Origins` (`/[locale]/origins/` & `/[locale]/origins/[slug]/`) — Interactive **Indonesian Coffee Atlas** powered by Leaflet + local simplified Indonesian GeoJSON (`155.9 KB`, ODbL 1.0, zero paid map APIs), synchronized search & region/province/species filters, keyboard-accessible quick-jump fallback, and 8 officially documented Indonesian coffee origin profiles (*Gayo*, *Sumatera Mandailing*, *Java Preanger*, *Java Ijen-Raung*, *Kintamani Bali*, *Toraja*, *Flores Bajawa*, *Baliem Wamena*).
  - `Learn` (`/[locale]/learn/` & `/[locale]/learn/[slug]/`) — Knowledge Hub with search, 5 core category filters, reading-time estimation, sticky/collapsible Table of Contents, inline citations (`<Cite />`), balanced health evidence notes (`<EvidenceNote />`), and 12 verified MDX articles (6 Indonesian + 6 English).
  - `About` (`/[locale]/about/`) — Project story, Mission & Vision, developer profile, editorial principles, keyboard-accessible `FAQAccordion` (`#faq`), transparent feedback & correction channels (`#feedback`), and contact (`#contact`).
  - `References` (`/[locale]/references/`) — Searchable, categorized directory of 34 official/scientific references + 17 verified visual/map asset credits with stable anchor IDs (`#SRC-DJKI`, `#HEALTH-01`, `#GEO-02`, etc.).
- **Data Integrity & Automated Validation:** Zod schemas + `npm run validate:data` cross-check every `sourceId`, `regionId`, `coverAssetId`, Indonesia coordinate bounds, GeoJSON budget (`< 300 KB`), MDX frontmatter, and 100% `id.json` ↔ `en.json` translation key parity.
- **Technical SEO & Accessibility:** Unique localized `<title>` & `<meta name="description">`, `canonical`, `hreflang` (`id`, `en`, `x-default`), OpenGraph, static `sitemap.xml`, `robots.txt`, skip-to-content link, keyboard navigation, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, `output: "export"`, `trailingSlash: true`) + React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4 with custom *Editorial Atlas* design tokens (`Fraunces` display serif + `DM Sans` body sans)
- **Content & Validation:** Local JSON datasets + MDX (`next-mdx-remote/rsc`, `gray-matter`, `remark-gfm`) + Zod + `tsx`
- **Mapping:** Leaflet (client-only dynamic import) + local simplified Indonesia provinces GeoJSON (`geoBoundaries` / OSM ODbL 1.0)
- **Hosting Target:** Cloudflare Pages (Static Export, Rp0 free tier)

---

## Local Development

### Prerequisites
- Node.js `>= 20` (tested on Node `24.x`)
- npm `>= 10`

### Commands

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm run dev

# Validate JSON schemas, source cross-references, GeoJSON, MDX frontmatter, and i18n key parity
npm run validate:data

# Run TypeScript type check
npm run type-check

# Run ESLint
npm run lint

# Build static production bundle into ./out
npm run build
```

---

## How to Extend Content (No New Page Code Required)

### 1. Add a New Indonesian Coffee Origin
1. Verify official Geographical Indication / agricultural records and add new references to `src/data/references.json`.
2. Add a license-verified landscape image to `public/images/origins/<slug>.jpg` and register its attribution in `src/data/assets.json` (`clearanceStatus: "CLEARED"`).
3. Append the new origin object to `src/data/origins.json` with bilingual `id` / `en` fields and valid representative coordinates within Indonesia (`lon: 94.5..141.5`, `lat: -11.5..6.5`).
4. Run `npm run validate:data` and `npm run build` — both `/id/origins/<slug>/` and `/en/origins/<slug>/` plus `sitemap.xml` are generated automatically.

### 2. Add a New Bilingual Article
1. Create matching `.mdx` files in `src/content/articles/id/<slug>.mdx` and `src/content/articles/en/<slug>.mdx` using the frontmatter schema in `src/lib/content/schemas.ts`.
2. Ensure all `sourceIds`, `relatedOriginSlugs`, and `coverAssetId` exist in `src/data/`.
3. Use `<Cite id="REF-ID" />` for inline citations and `<EvidenceNote title="...">...</EvidenceNote>` for scientific caveats.
4. Run `npm run validate:data` and `npm run build`.

### 3. Add or Update UI Translations
- Edit both `src/messages/id.json` and `src/messages/en.json` symmetrically. `npm run validate:data` automatically fails if any key is missing in either language.

---

## Deploying to Cloudflare Pages (Rp0 Free Tier)

1. Push your repository to GitHub (`main` branch).
2. Open the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the `Koffiea-Origin` repository and configure:
   - **Framework preset:** `Next.js (Static HTML Export)` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variables (recommended):**
     - `NODE_VERSION` = `20` (or `22`)
     - `NEXT_PUBLIC_SITE_URL` = `https://<your-project>.pages.dev` (or your custom domain later; also update `public/robots.txt` if using a custom domain)
4. Click **Save and Deploy**. Every future push to `main` automatically rebuilds and publishes the updated static site.

### Free-Tier Notes
- Cloudflare Pages Free plan includes unlimited static requests and unlimited bandwidth, with 500 builds/month and a 25 MiB per-file limit (all assets in this project are `< 1 MiB`).
- `public/_redirects` handles the edge redirect from `/` to `/id/` (`302`), backed by a client/meta-refresh fallback in `src/app/page.tsx`.

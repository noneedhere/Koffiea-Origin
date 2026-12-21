# DESIGN_REFERENCE.md
## Indonesian Coffee Encyclopedia & Discovery Platform

> **Document type:** Visual design reference and UI/UX direction  
> **Audience:** Google Antigravity / AI coding agents  
> **Purpose:** Provide visual references and design principles for adapting the website UI.  
> **Authority:** This document guides *how the website should look and feel*. It does not redefine product scope, routes, content requirements, factual claims, data models, or implementation architecture.

---

## 1. How to Use This Document

Before designing or changing the UI, read these project documents together:

1. `Coffee_Platform_Project_Structure.md` — source of truth for project goals, page structure, routes, sections, features, architecture constraints, priorities, and acceptance criteria.
2. `Indonesian_Coffee_Official_Sources.md` — source of truth for factual content research, scientific references, origin documentation, datasets, image-source leads, and licensing cautions.
3. `DESIGN_REFERENCE.md` — visual direction and external design references.
4. Inspect the actual repository and all user-provided image assets. The real project files and assets take precedence over assumptions in this document.

### Authority and conflict rules

- Treat the project structure/feature specification as authoritative for **what to build**.
- Treat the official sources document as authoritative for **which factual sources and evidence to use**.
- Treat this document as guidance for **visual language, layout inspiration, and interaction quality**.
- Do not add, remove, or rename routes, pages, features, or sections just because a design reference contains them.
- Do not copy another website's branding, text, content, photos, product details, or business model.
- Adapt patterns to the educational encyclopedia and Indonesian coffee discovery use case.
- If a visual idea conflicts with accessibility, performance, factual credibility, bilingual content, or the Rp0 operating target, prioritize the project requirements.
- If the repository's existing stack differs from a reference stack, do not migrate frameworks merely to imitate the reference. Follow the actual project architecture and the main project brief.

---

## 2. Product and Audience Context

The product is a bilingual (Indonesian and English) public educational platform and digital encyclopedia about coffee, with a strong focus on Indonesian coffee origins and heritage.

It is **not** a coffee shop, roastery storefront, e-commerce site, product catalogue for purchasing, or booking platform.

Primary audiences:
- People who are new to coffee and need clear, approachable explanations.
- Coffee enthusiasts who want deeper information about origins, species, processing, and brewing.
- Baristas and people interested in coffee production and quality.
- Indonesian and international visitors exploring Indonesia's coffee heritage.

The design should communicate:
- Knowledge and editorial credibility.
- Indonesian geographical and cultural richness.
- Curiosity and discovery.
- Warmth and approachability for beginners.
- Enough refinement and detail to appeal to experienced coffee enthusiasts.
- International readability without losing Indonesian identity.

### Desired first impression

A visitor should feel that they have entered a carefully curated coffee journal / digital atlas: visually rich, calm, educational, and trustworthy.

Avoid the visual impression of:
- A generic coffee shop landing page.
- A shopping or subscription storefront.
- A restaurant menu.
- A corporate dashboard.
- A dense academic paper or government portal.
- A generic AI-generated template with repetitive cards and decorative coffee icons.

---

## 3. External Design References

The following references are inspiration sources, not templates to clone. Inspect both the live experience and source code where practical. If a URL is inaccessible, report that fact rather than inventing observations.

### Reference A — Roastline

- GitHub: https://github.com/Abubakr-Alsheikh/roastline
- Live demo: https://roastline-app.netlify.app

**Why it is relevant**
- Coffee-origin presentation with region profiles.
- Editorial hero and large-scale typography.
- Structured information about altitude, processing, varieties, and tasting notes.
- Brew Lab experience and step-based brewing instructions.
- Thoughtful use of motion and photo credits.
- A modern specialty-coffee visual language.

**Study these aspects**
- Hero composition and image/text balance.
- Origin cards and origin detail presentation.
- How factual attributes are grouped into readable information blocks.
- How a step-by-step brewing experience is made understandable.
- Motion timing, transitions, and reduced-motion handling.
- Responsive behavior and image treatment.

**Adaptation for this project**
- Reinterpret origin profiles as educational regional profiles, not commercial coffee listings.
- Use the information hierarchy as inspiration for Indonesian origin detail pages.
- Adapt the brewing guide only if it fits the existing Learn content plan.
- Do not add menu prices, opening hours, café availability, reservation forms, or commercial CTAs.

**Important caution**
The repository describes Roastline as a fictional roastery concept. Its café address, phone number, reviewers, and some business information are invented. Do not reuse those facts. Its flavor radar and tasting attributes are design examples only; this project must not invent sensory scores or origin facts. Verify every data field against `Indonesian_Coffee_Official_Sources.md` and the underlying evidence.

### Reference B — Little Drum Coffee Roaster Website Template

- GitHub: https://github.com/8bsite/coffee-roaster-website-template
- Template / live preview page: https://8b.com/templates/little-drum/

**Why it is relevant**
- Distinctive editorial identity rather than a generic café template.
- Cream/paper background, indigo ink, rust accents, and stamp-like graphic details.
- Strong serif typography and carefully composed section headings.
- A memorable visual system with recurring shapes and details.
- Lightweight CSS-based scroll motion.

**Study these aspects**
- Typography hierarchy and expressive headings.
- Use of rules, labels, small captions, and editorial annotations.
- How color accents create identity without overwhelming content.
- Section rhythm and alternating visual compositions.
- How photographs are framed and integrated into the layout.
- Lightweight motion patterns.

**Adaptation for this project**
- Borrow the editorial discipline and visual rhythm, not the roastery ticket / shopping concept.
- Translate the paper-and-ink aesthetic into an Indonesian coffee journal / atlas.
- Use stamp-like details sparingly for region labels, article categories, or archival metadata only when they improve clarity.
- Avoid product prices, cart icons, shopping CTAs, fake farm partnerships, and invented commercial claims.

**License note**
The repository identifies its HTML template as MIT-licensed. This does not automatically grant rights to every photograph, font, or third-party asset included with a template. Check the repository's `LICENSE`, `CREDITS.md`, and individual asset terms before copying any asset or code.

### Reference C — Caffeine: Coffee & Tea House

- GitHub: https://github.com/DabaDigital/caffeine
- Live demo (repository project): https://caffeine-mauve.vercel.app

**Why it is relevant**
- High-quality photography-led visual presentation.
- Strong typography and polished composition.
- Scroll reveals, masked text entrances, parallax, and carefully controlled animation.
- Responsive navigation and menu browsing patterns.
- Attention to reduced-motion behavior and fallbacks.

**Study these aspects**
- Hero typography and image composition.
- Scroll-based transitions and animation restraint.
- Responsive navigation patterns.
- Image framing, cropping, and visual pacing.
- How visual effects are disabled or simplified for reduced-motion preferences.

**Adaptation for this project**
- Use its visual polish and animation quality as inspiration, not its café/menu/dashboard functionality.
- Prefer subtle editorial transitions over floating product showcases or decorative 3D beans.
- Do not add ordering, menu management, reviews, promotions, business hours, or account/dashboard features.
- Avoid introducing Supabase, authentication, or backend dependencies from the reference. The main project brief defines the MVP architecture.

---

## 4. Recommended Visual Direction

### Working direction: Indonesian Coffee Heritage — Editorial Atlas

Combine three complementary qualities:

1. **Editorial coffee journal** — strong typography, clear reading rhythm, thoughtful captions, article layouts, and restrained graphic details.
2. **Indonesian origin atlas** — regional photography, map-led exploration, geographic labels, and visual storytelling about place and heritage.
3. **Modern specialty coffee publication** — high-quality imagery, tactile natural textures, refined spacing, and subtle motion.

The result should feel contemporary and internationally legible while remaining rooted in Indonesian landscapes, coffee-growing communities, and regional diversity.

### Visual keywords

- Editorial
- Heritage
- Geographic
- Natural
- Tactile
- Warm
- Refined
- Informative
- Photographic
- Calm
- Contemporary

### Visual storytelling

Use the imagery and layout to tell a progression:

**Landscape → Place → Coffee plant / cherry → Harvest → Processing → Roasting → Brewing → Knowledge**

This is a visual narrative, not a requirement to add extra pages or sections. Map each visual story to the sections already specified in the project structure document.

---

## 5. Color Direction

Use an earthy palette inspired by coffee, volcanic soil, parchment, wood, and Indonesian landscapes. The values below are starting points only. Inspect the supplied logo and photographs before finalizing the palette; adjust for contrast and brand consistency.

| Token | Suggested value | Intended use |
|---|---:|---|
| Espresso | `#241810` | Main text, dark surfaces, strong headings |
| Deep Coffee | `#493324` | Secondary dark tone, navigation details |
| Coffee Brown | `#68452F` | Links, selected states, secondary accents |
| Terracotta | `#A66B43` | Accent, highlights, small UI details |
| Warm Sand | `#D9C5A3` | Soft panels, dividers, subtle surfaces |
| Parchment | `#F6F1E8` | Main light background |
| Soft White | `#FCFAF6` | Cards and reading surfaces |
| Muted Olive | `#69715A` | Optional natural accent, only when supported by photography |

### Color usage rules

- Keep the primary reading surface light and calm unless the supplied brand assets strongly suggest another direction.
- Use dark espresso for readable text, not low-contrast decorative text.
- Terracotta and olive are accents, not large competing background colors.
- Maintain accessible contrast for text, controls, active states, and focus indicators.
- Do not apply every palette color to every component.
- Define reusable design tokens instead of scattering hex values throughout components.
- Check the final palette in both Indonesian and English, including long labels and navigation states.

---

## 6. Typography Direction

Use a restrained editorial pairing:

- **Display / editorial headings:** a high-quality serif such as `Fraunces`, `Playfair Display`, or `Cormorant Garamond`.
- **Body / UI / navigation:** a highly readable sans-serif such as `DM Sans`, `Inter`, or `Instrument Sans`.

These are candidates, not mandatory dependencies. Inspect the existing project, available font assets, licensing, performance, and fallback behavior before choosing.

### Typography principles

- Use expressive serif typography for major headlines and editorial section titles.
- Use a neutral sans-serif for paragraphs, metadata, navigation, filters, and controls.
- Body text must remain comfortable for long-form reading.
- Use a consistent scale for display, heading, subheading, body, caption, and metadata.
- Avoid excessive all-caps text, very thin font weights, and long paragraphs with overly wide line lengths.
- Use italic serif selectively for quotes, short editorial phrases, or emphasis—not for whole paragraphs.
- Ensure Indonesian diacritics and English text render correctly.

---

## 7. Layout, Grid, and Spacing

### Overall layout

- Use a clear centered content container with a consistent maximum width.
- Let selected hero and photographic sections use wider or full-bleed compositions where appropriate.
- Use generous whitespace to support the editorial feel.
- Establish a consistent spacing scale and grid system.
- Keep the reading column narrower than the full page container for article detail pages.
- Use asymmetrical compositions selectively; do not make every section asymmetrical.
- Avoid a page made entirely of identical rounded cards.

### Content composition

Use a mixture of:
- Large editorial hero compositions.
- Split image-and-text sections.
- Asymmetrical image grids.
- Region / origin cards.
- Article cards with clear hierarchy.
- Data and fact panels.
- Timeline / process layouts.
- Map and directory combinations.
- Long-form article layouts with a table of contents.
- Small metadata labels and captions.

### Cards and surfaces

- Prefer editorial image cards with clear titles and concise summaries.
- Use borders, rules, background shifts, and image crops to create separation.
- Use shadows sparingly; avoid excessive floating-card effects.
- Use consistent corner radii. Do not make every image, card, button, and section pill-shaped.
- Ensure card heights and text density remain balanced across languages.

### Responsive behavior

Design mobile-first and verify at narrow, medium, and wide viewports:
- Navigation should remain usable and uncluttered.
- Editorial split sections should stack in a deliberate reading order.
- Card grids should reduce columns naturally.
- Maps must retain a usable list-based fallback.
- Do not hide essential origin information or citations on mobile.
- Prevent horizontal overflow from tables, maps, filters, and long source URLs.

---

## 8. Photography and Asset Direction

The user has prepared image assets for the project. Antigravity must inspect the actual asset folders before choosing or sourcing additional images.

### Asset-first workflow

1. Inventory all existing image files and inspect them visually.
2. Record each asset's filename, dimensions, format, and likely subject.
3. Identify which images are suitable for hero, Indonesian regions, coffee plants/cherries, processing, brewing, editorial article covers, and supporting details.
4. Prefer the user's prepared assets when their subject, quality, and usage rights fit the section.
5. Preserve original files. Create optimized derivatives only when needed and keep the mapping to the original asset.
6. Do not replace a relevant supplied photograph with a generic placeholder or newly sourced image without a clear reason.
7. Do not assume an image's location, origin, photographer, or license from its visual appearance or filename.
8. If attribution or license information is missing, flag it for review. Do not claim that an asset is cleared for public use.
9. If an image is illustrative rather than documentary, label or use it in a way that does not imply it depicts a specific Indonesian origin.

### Preferred image subjects

- Indonesian coffee-growing landscapes and highlands.
- Coffee farms and coffee plants.
- Coffee cherries at different ripeness stages.
- Harvest and post-harvest processing.
- Green coffee beans and roasted beans.
- Roasting and brewing processes.
- Regional culture and coffee traditions, where accurately documented.
- Coffee tools and preparation details.

### Image treatment

- Prefer authentic, high-resolution photography over generic stock imagery.
- Use natural light, earthy tones, and realistic colors.
- Use a consistent crop and aspect-ratio system for repeated components.
- Apply overlays only when necessary to preserve text contrast.
- Avoid heavy filters, excessive sepia, fake film damage, or artificial grain on every image.
- Use meaningful alt text. Decorative images should have appropriate empty alt text.
- Use responsive image sizing, explicit dimensions/aspect ratios, and lazy loading where appropriate.

### Asset and licensing safeguards

The source research document lists possible image repositories, but a repository or image-search result is only a discovery starting point. Verify the license and attribution for each individual asset before publication. Do not hotlink random image URLs or copy images from search results without checking rights.

For every published external image, keep available metadata such as:
- Asset title / description.
- Creator / photographer.
- Original asset page URL.
- License name and license URL.
- Required attribution text.
- Modifications made.
- Date accessed.

---

## 9. Page-Specific Design Guidance

The page list and section order below are governed by `Coffee_Platform_Project_Structure.md`. This section only explains visual treatment; it does not create new requirements.

### 9.1 Home

**Design goal:** make the platform's purpose immediately clear and invite visitors to explore coffee knowledge and Indonesian origins.

Visual approach:
- Create a distinctive editorial hero using one strong supplied photograph or a carefully composed image treatment.
- Make the headline concise, readable, and clearly connected to Indonesian coffee discovery.
- Provide visually clear pathways to Learn and Origins.
- Use the Introduction to Coffee section as an approachable editorial explainer.
- Make Indonesian Coffee Heritage a strong visual identity section using relevant regional imagery.
- Present featured origins with varied but consistent image cards.
- Present From Seed to Cup as a clear process / journey visualization.
- Make Coffee & Science feel evidence-led and calm, not like a health-product advertisement.
- Present featured articles with publication-style cards.
- Treat source transparency as a trust signal, not a large promotional banner.

Avoid:
- E-commerce product grids.
- Fake testimonials or invented coffee statistics.
- Repeating the same hero layout in every section.
- Excessive animations that delay access to the content.

### 9.2 Learn

**Design goal:** make a broad knowledge library easy to browse and comfortable to read.

Visual approach:
- Use a clear page title, short introduction, and optional editorial cover image.
- Make category navigation and search easy to find.
- Give a featured article a stronger editorial treatment than ordinary article cards.
- Use category labels and concise excerpts to help readers choose.
- Detail pages should prioritize reading comfort: title, summary, cover, metadata, table of contents, article body, citations, bibliography, and related content.
- Use diagrams, tables, and process illustrations only when they clarify the subject.
- Health articles should look neutral and evidence-oriented. Avoid medical-looking badges that imply diagnosis or treatment.

Avoid:
- Dense card grids without category hierarchy.
- Tiny body text.
- Decorative charts that have no real data.
- Hiding citations in a hard-to-find footer.

### 9.3 Origins

**Design goal:** make Indonesian coffee geography the signature visual experience.

Visual approach:
- Give the Coffee Atlas a prominent, intentional layout.
- Use a map style that is clean, legible, and visually consistent with the editorial palette.
- Make markers, popups, filters, and origin cards feel like one connected exploration system.
- Pair the map with a directory/list fallback so exploration is not map-only.
- Use region and province labels with clear typographic hierarchy.
- Origin detail pages should feel like a geographic editorial profile: strong cover image, location context, factual snapshot, geography, history/culture, documented characteristics, cultivation/processing, and sources.
- Use maps, diagrams, and geographic context to help users understand where an origin belongs.

Avoid:
- Treating the map as a decorative background.
- Using unverified coordinates or invented farm locations.
- Using a photo from another country or region as if it documents a named Indonesian origin.
- Radar charts, scores, or rankings without valid comparable data.
- Commercial purchase buttons or product pricing.

### 9.4 About

**Design goal:** communicate the platform's mission, editorial principles, and ways to contribute.

Visual approach:
- Use a quieter editorial layout than the Home page.
- Keep the project story and mission prominent.
- Present developer information only using details and links actually supplied by the user.
- Use clear section anchors for FAQ, feedback, and contact.
- Make the FAQ accordion accessible and visually restrained.
- Use a clear feedback CTA. Do not imply a form submission succeeded unless the configured service actually handles it.

Avoid:
- Invented team members, partners, testimonials, or contact details.
- Unnecessary profile-card grids.

### 9.5 References

**Design goal:** make source transparency feel accessible, organized, and trustworthy.

Visual approach:
- Use an editorial / research-library layout.
- Group sources by the categories defined in the project specification.
- Make institution, author, publication year, source type, and original link easy to scan.
- Use subtle labels and dividers rather than decorative cards for every reference.
- Keep the research methodology and corrections policy readable.
- Search and filters should remain compact and functional if the source list becomes large.

Avoid:
- Presenting sources as decorative logos without context.
- Making a citation look like an endorsement.
- Hiding licensing or source limitations.

---

## 10. Interaction and Motion Direction

Motion should support orientation, hierarchy, and feedback—not compete with reading.

### Appropriate patterns

- Subtle fade / translate transitions when sections enter view.
- Short image reveal or mask transitions.
- Small hover and focus responses on cards and links.
- Smooth but restrained navigation state changes.
- Clear marker selection and popup transitions on the Coffee Atlas.
- Expand/collapse transitions for FAQ and table-of-contents controls.
- Subtle timeline progression for From Seed to Cup, if it remains usable without animation.

### Motion rules

- Respect `prefers-reduced-motion`.
- Essential information must be visible without animation.
- Do not use scroll hijacking or forced smooth scrolling.
- Avoid continuous decorative motion, excessive parallax, large 3D scenes, and animations that increase CPU/GPU load without meaningful value.
- Avoid delaying the first meaningful content while animations complete.
- Keep keyboard focus visible and interactions usable without a mouse.
- Ensure map interactions do not trap page scrolling.
- Prefer CSS or the animation library already present in the project. Do not add heavy dependencies solely to reproduce a reference effect.

---

## 11. Component and Design-System Guidance

Create or adapt reusable design tokens and components according to the real repository and project architecture.

Potential token groups:
- Colors: background, surface, text, muted text, border, accent, interactive states.
- Typography: font families, font sizes, line heights, weights, letter spacing.
- Spacing: consistent scale for section gaps, card padding, content gutters.
- Layout: container widths, reading width, grid gaps, breakpoints.
- Radius: small, medium, large, image-specific.
- Motion: duration, easing, reduced-motion behavior.
- Shadows and borders: subtle, consistent, used only when needed.

Potential reusable visual patterns:
- Editorial hero.
- Page header.
- Section heading with eyebrow / kicker.
- Image-text split section.
- Article card.
- Origin card.
- Factual snapshot / metadata panel.
- Source citation and asset credit.
- Timeline step.
- Map marker popup.
- Filter and search controls.
- Empty state.
- Breadcrumb and table of contents.

Do not create a component solely because it appears in a reference website. Reuse the component system specified in the project brief where suitable.

---

## 12. Accessibility, Performance, and Content Integrity

These are design constraints, not optional polish.

- Use semantic HTML and accessible names for interactive controls.
- Ensure keyboard navigation, visible focus states, and adequate contrast.
- Ensure buttons, links, filters, accordions, language switching, and map interactions are usable on touch devices.
- Respect reduced motion.
- Provide meaningful alt text and image credits.
- Avoid text embedded in images for essential content.
- Keep long-form text readable and scannable.
- Use real content lengths when testing both Indonesian and English layouts.
- Do not let translation expansion break buttons, cards, headings, or navigation.
- Avoid layout shifts by reserving image dimensions and stable component space.
- Optimize large photography and lazy-load below-the-fold images where appropriate.
- Do not sacrifice performance for ornamental effects.
- Do not create fake facts, flavor scores, testimonials, production statistics, geographic markers, source citations, or health claims for visual completeness.
- If verified content is unavailable, use a clearly identified editorial placeholder during development and do not publish it as factual content.

---

## 13. Antigravity Workflow

Follow this workflow before and during implementation.

### Stage 1 — Inspect

1. Read all project documents listed in Section 1.
2. Inspect the actual repository, package files, dependencies, existing design tokens, routes, and components.
3. Inventory all user-provided image assets. Preview the files rather than relying only on filenames.
4. Open the reference live websites and GitHub repositories where accessible.
5. Note any inaccessible links, missing assets, licensing uncertainties, or conflicts.

### Stage 2 — Analyze

Prepare a concise design analysis containing:
- What each reference contributes.
- Which elements are appropriate for this educational platform.
- Which elements must be excluded because they belong to a shop / roastery / commercial site.
- Which user-provided assets should be used in which sections.
- Proposed color and typography tokens after reviewing the actual assets.
- Proposed layout and interaction patterns for the five pages.
- Accessibility, performance, and responsive considerations.

### Stage 3 — Propose

Before broad visual implementation, summarize the intended visual system and explain how it maps to the existing project specification. Do not change the project architecture or introduce paid services.

### Stage 4 — Implement

After the design direction is approved or when implementation is explicitly requested:
- Adapt the design to the existing repository.
- Reuse user-provided assets where appropriate.
- Preserve the routes, content requirements, and MVP priorities in the project specification.
- Build shared components and tokens.
- Keep all interactions functional and accessible.
- Do not copy reference-site content, branding, or unsupported facts.

### Stage 5 — Validate

Review:
- Home, Learn, Origins, About, and References.
- Article and origin detail templates.
- Desktop, tablet, and mobile layouts.
- Indonesian and English text lengths.
- Search, filters, map, popups, navigation, and language switcher.
- Keyboard navigation, focus, contrast, and reduced motion.
- Image loading, image credits, and responsive crops.
- Empty states and missing-data behavior.
- Lint, type-check, and production build using the repository's actual scripts.

Report what was inspected, what was implemented, what could not be accessed, and any remaining asset/license/content gaps. Never claim a test passed unless it was actually run.

---

## 14. Final Design Acceptance Checklist

- [ ] The result looks like an educational coffee encyclopedia / editorial atlas, not a coffee shop or e-commerce website.
- [ ] Indonesian coffee heritage is visually recognizable and central to the experience.
- [ ] The design supports both beginners and experienced coffee enthusiasts.
- [ ] All five main pages follow the project structure specification.
- [ ] Detail pages use reusable templates.
- [ ] Existing user-provided photographs are inspected and used where suitable.
- [ ] No image is falsely presented as a specific Indonesian origin.
- [ ] Image rights and attribution are recorded or flagged for review.
- [ ] The palette and typography are consistent and accessible.
- [ ] Layouts are responsive and bilingual-ready.
- [ ] Animations are subtle, useful, and reduced-motion aware.
- [ ] Map, search, filters, citations, and navigation remain functional.
- [ ] No unsupported facts, invented statistics, flavor scores, reviews, or testimonials are added.
- [ ] No unapproved paid service, backend, or architecture migration is introduced.
- [ ] The UI is original and does not copy any reference website.

---

## 15. Reference Links

For convenience, the primary reference links are listed again:

| Reference | Repository | Live / preview |
|---|---|---|
| Roastline | https://github.com/Abubakr-Alsheikh/roastline | https://roastline-app.netlify.app |
| Little Drum | https://github.com/8bsite/coffee-roaster-website-template | https://8b.com/templates/little-drum/ |
| Caffeine | https://github.com/DabaDigital/caffeine | https://caffeine-mauve.vercel.app |

**End of design reference.**

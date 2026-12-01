# DESIGN.md — PT Sugih Sadaya International (PT SSI) Landing Page

## Identity
**Brand Name:** PT Sugih Sadaya International (PT SSI)
**Tagline:** Mulai dari satu modul. Tumbuh tanpa bongkar ulang.
**Sector:** B2B Enterprise SaaS / Microservice Solutions
**Audience:** CTO, CIO, IT Directors, Operations Directors, Business Owners (Indonesia enterprise market)
**Personality:** Trusted, technically credible, Indonesian-first, direct, no fluff

## Visual Language
**Style:** Modern Enterprise — refined restraint with purposeful motion
**Reference Anchors:** Linear (clarity), Stripe (technical craft), Vercel (developer trust) — but warmer, more Indonesian-contextual
**Mood:** "Ruang rapat yang bersih, terang, dan siap kerja" — not a marketing brochure

## Color Palette (Core 4 + Derived Neutrals)
| Role | Hex | Usage |
|------|-----|-------|
| Ocean | #086288 | Headlines, primary actions, dark surfaces, nav background |
| Steel | #4D8DBA | Large accents, icons, borders on light (3.6:1) |
| Sky | #97D7FF | Graphics, large text on dark (4.3:1 on Ocean) |
| Cream | #FFEFC4 | Warm badges on dark (5.9:1 on Ocean) |
| Paper | #FFFFFF | Cards, modals, form backgrounds |
| Wash | #F4F8FB | Light section backgrounds |
| Line | #DCE9F2 | Borders, dividers, input borders |
| Ink | #0A2B42 | Body text (14.5:1) |
| Muted | #4C6B80 | Secondary text (5.6:1) |
| Faint | #5F7A8E | Placeholders (4.5:1) |

**No gradients as primary brand expression.** Gradients allowed only for: hero/contact atmospheric glow (subtle Ocean/Sky/Cream), 3D WebGL materials, loading states.

## Typography
| Role | Font | Weights | Reason |
|------|------|---------|--------|
| Heading | **Plus Jakarta Sans** | 400, 500, 600, 700, 800 | Geometric humanist — technical precision with warmth, excellent Indonesian glyph support |
| Body | **Inter** | 300, 400, 500, 600, 700 | Proven readability at scale, variable font for performance |
| Mono | **JetBrains Mono** | 400, 500 | Code snippets, technical specs, CLI output |

**Scale:** Fluid clamp() — no fixed breakpoints for type. Base 16px. Heading scale: 1.25 (mobile) → 1.5 (desktop).

## Spacing & Rhythm
**Base unit:** 4px (0.25rem)
**Scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128
**Section padding:** clamp(48px, 8vw, 96px) vertical
**Container:** max-width 1280px, px-4 sm:px-6 lg:px-8
**Rhythm Dial:** 2 (Balanced) — consistent section structure with intentional variation for hero and simulator

## Motion (Dial: 2 — Balanced)
- **Hover/tap:** 150ms ease-out (buttons, cards, links)
- **Scroll reveal:** 400ms ease-out, stagger 80ms, threshold 0.1
- **Page transitions:** none (static site)
- **3D hero:** auto-rotate 0.05°/frame, mouse parallax ±15°, respects `prefers-reduced-motion`
- **No:** bounce, pulse, float, shimmer on UI elements (reserved for 3D canvas only)

## Energy Dial: 2 (Balanced)
- Hero makes a statement (3D visualization + clear headline)
- Sections are clean, scannable, content-first
- No "wow" animations for their own sake

## Identity Motif
**"Modular Connection"** — thin Steel line connecting elements, representing microservice integration. Appears as:
- Nav scroll indicator
- Section divider accent
- Card hover border-top
- Simulator flow path
- 3D connection lines

## Component Principles
1. **Cards:** Elevated surfaces (shadow, not glassmorphism), consistent radius (12px), no 3D tilt on mobile
2. **Buttons:** Primary = Ocean fill, Secondary = Ocean outline, Ghost = text only. Min 44×44px tap target.
3. **Forms:** Floating labels, inline validation, clear error states, WhatsApp deep-link on submit
4. **Navigation:** Sticky, shrinks on scroll, mobile drawer with focus trap
5. **3D Hero:** Canvas-first, CSS fallback for no-WebGL, lazy-loaded Three.js (ESM), < 100KB gzipped
6. **Modals:** Portal-rendered, focus trap, ESC to close, backdrop click to close

## SEO & Schema.org Requirements
**JSON-LD Types:**
- `Organization` (homepage)
- `WebSite` with `SearchAction`
- `Service` ×6 (each module)
- `Product` (each module as product)
- `FAQPage` (if FAQ section exists)
- `BreadcrumbList` (on all pages)
- `LocalBusiness` (Indonesia entity)

**Technical SEO:**
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`)
- Proper heading hierarchy (h1 → h2 → h3)
- `lang="id"`, hreflang ready
- Canonical URLs, Open Graph, Twitter Cards
- `sitemap.xml`, `robots.txt` generated at build
- Preconnect fonts, preload hero image/fallback
- No render-blocking JS in `<head>`

## Lighthouse Targets (All ≥ 90)
| Category | Target | Strategy |
|----------|--------|----------|
| Performance | ≥ 90 | Static HTML, minimal JS, optimized fonts, WebP/AVIF images, lazy-load below fold |
| Accessibility | ≥ 95 | Semantic HTML, ARIA only where needed, 4.5:1 contrast, focus visible, skip link |
| Best Practices | ≥ 90 | HTTPS, no console errors, CSP-ready, no deprecated APIs |
| SEO | ≥ 95 | Meta tags, schema.org, semantic structure, mobile-friendly, no blocked resources |

## Browser & Device Support
- **Browsers:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ (ES2020 baseline)
- **Devices:** 320px–1920px+ viewports, touch + mouse + keyboard
- **Fallbacks:** CSS-only hero animation, no-JS form submission (FormSubmit/Netlify), graceful 3D degradation

## Content Architecture
**Sections (in order):**
1. **Hero** — Headline, subhead, dual CTA, 3D visualization, trust badges
2. **Value Props** — 3 pillars (Bayar per modul, Sudah terhubung, Aman sejak hari pertama) with feature lists
3. **Services Catalog** — 6 modules, category tabs, card grid, detail modal
4. **Ecosystem Simulator** — Interactive 4-step flow visualization
5. **Workflow** — 4-phase engagement process (Audit → Rancang → Bangun → Jalankan)
6. **Portfolio** — 3 case studies with client metrics
7. **Contact / Footer** — Form with WhatsApp integration, company info, nav, legal

## Anti-Patterns to Avoid
- No em dashes (—) in copy
- No generic "AI Powered" badges without context
- No Lucide icons as default — use custom SVG or meaningful glyphs
- No glassmorphism on more than 1 element (nav only)
- No pill-radius everything — 12px cards, 8px buttons, 4px inputs
- No fake statistics — only real claims from case studies
- No placeholder testimonials
- No template "How It Works in 3 Steps"
- No bento grid unless content demands it
- No `outline: none` without custom focus ring
- No invented brand colors outside the 4-color palette

## Dial Declaration
**ENERGY 2 / RHYTHM 2 / MOTION 2** — Balanced, purposeful, alive but not loud.
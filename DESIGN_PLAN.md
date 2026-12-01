# PT SSI Landing Page - Design Plan (Final)

## Color Palette (Color Hunt 0862884d8dba97d7ffffefc4)

| Token | Hex | Role | Usage |
|-------|-----|------|-------|
| `ocean` | `#086288` | Primary dark | Headlines, primary buttons, dark surfaces, nav bg |
| `steel` | `#4D8DBA` | Secondary | Large accents, icons, borders (3.6:1 on white) |
| `sky` | `#97D7FF` | Light accent | Graphics, large text on dark (4.3:1 on ocean) |
| `cream` | `#FFEFC4` | Warm accent | Badges on dark, chips (5.9:1 on ocean) |
| `paper` | `#FFFFFF` | Surface | Cards, modals, form backgrounds |
| `wash` | `#F4F8FB` | Page bg | Light section backgrounds |
| `line` | `#DCE9F2` | Borders | Dividers, input borders |
| `ink` | `#0A2B42` | Body text | 14.5:1 on white |
| `muted` | `#4C6B80` | Secondary text | 5.6:1 on white |
| `faint` | `#5F7A8E` | Placeholders | 4.5:1 on white |

**No other brand colors.** Every neutral is derived from the ocean hue so nothing clashes.

## Typography

- **Headings:** Plus Jakarta Sans (400-800) — geometric humanist, excellent Indonesian glyph support
- **Body:** Inter (300-700) — proven readability
- **Mono:** JetBrains Mono — code/technical labels

**Scale:** Fluid clamp() — no fixed breakpoints for type. Base 16px. Heading scale: 1.25 (mobile) → 1.5 (desktop).

## Layout Principles

- **Alignment:** Left-aligned for content, centered only for hero/section headers
- **Container:** Max 1280px with responsive padding
- **Sections:** Generous vertical rhythm (clamp-based padding)
- **Cards:** Subtle borders, elevation on hover, 12px radius, no heavy shadows

## Copywriting Principles

- **Voice:** Senior engineer who tells the truth. Short sentences. Concrete numbers. No filler adjectives.
- **Active verbs:** "Bangun", "Integrasikan", "Otomatiskan", "Percepat"
- **Specific outcomes:** "Closing bulanan 2 hari", "Response <1 dtk"
- **No em dashes, no generic "AI Powered" badges without context**
- **Persona:** Direct, confident, Indonesian enterprise context

## Services

1. **Payment Gateway** — VA, QRIS, kartu, e-wallet lewat satu integrasi
2. **PPOB & Voucher Digital** — Pulsa, tagihan, dan voucher dari satu API
3. **AI Analytics & BI** — Forecast dan dashboard dari data yang sudah Anda punya
4. **LLM AI & Generative AI** — Chatbot dan document AI yang paham data perusahaan Anda
5. **E-Commerce & Omnichannel** — Satu stok untuk web, marketplace, dan toko fisik
6. **Custom Microservices** — Hubungkan sistem lama ke aplikasi modern tanpa ganti semuanya

## Responsive Breakpoints

- Mobile: < 640px (single column, stacked)
- Tablet: 640px - 1023px (2-column grids)
- Desktop: 1024px - 1279px (3-4 column grids)
- Wide: ≥ 1280px (max-width container)

## Motion

- Single page-load reveal (staggered)
- Hover: subtle lift + border color shift
- No parallax, no auto-playing animation
- Respects `prefers-reduced-motion`
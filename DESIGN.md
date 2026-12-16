# Tecnoglance Consulting — Design System (`DESIGN.md`)

> Brand & UI contract for the Tecnoglance Consulting website (`d:\TC website`), structured for OpenDesign (`nexu-io/open-design`).

## 1. Brand Identity & Tone

- **Company:** Tecnoglance Consulting Pvt. Ltd. (Bhubaneswar, Odisha, India — Infocity, Patia 751024; global delivery across India, Australia, and Romania).
- **Domains:** Geospatial AI, LiDAR & Drone/DGPS Surveying, Mapping & GIS Automation, BIM & CAD, Telecommunications, and Custom Software / AI Products.
- **Visual Direction:** Asymmetric editorial engineering (inspired by Hexagon), pairing crisp architectural grid geometry with warm human-crafted tactile depth.

## 2. Color Tokens (`src/index.css`)

| Token | Hex | Role |
|---|---|---|
| `--color-navy-950` | `#1D394B` | Primary headings, high-contrast ink, primary dark surfaces |
| `--color-navy-900` | `#366684` | Steel-blue editorial rails, secondary brand accents, links |
| `--color-navy-800` | `#2B536C` | Mid-tone steel-blue depth |
| `--color-navy-700` | `#457B9D` | Supporting steel-blue highlights |
| `--color-orange-accent` | `#DB8D53` | Primary CTA fill, kicker rules, active indicators, coordinate highlights |
| `--color-orange-hover` | `#C57840` | Hover state for primary solid orange buttons |
| `--color-orange-light` | `#FBF5EF` | Soft warm highlight surface |
| `--color-peach-backdrop` | `#F7ECE1` | Warm editorial section backdrop |
| `--color-slate-surface` | `#F8FAFC` | Default page & alternating section background |
| `--color-border-subtle` | `#E2E8F0` | Hairline dividers and structural borders |
| Body Copy Ink | `#475569` | Standard paragraph copy on light surfaces |
| Muted Meta Ink | `#64748B` | Captions, dates, coordinates, secondary metadata |

## 3. Typography

- **Display (`--font-display`):** `Plus Jakarta Sans`, `Inter`, sans-serif — bold, tight editorial headlines.
- **Body (`--font-sans`):** `Inter`, system-ui, sans-serif — clean technical legibility.
- **Mono (`--font-mono`):** `JetBrains Mono`, monospace — uppercase coordinates, figure labels (`FIG. 01`), region tags (`INDIA`, `ODISHA`), and metadata.

## 4. Layout & Geometry Rules

1. **Asymmetric Grids:** Prefer 12-column editorial splits (`4/8` steel-blue rail + content grid, `7/5` staggered case studies, `8/5` overlapping feature cards using explicit `col-start` / `row-start`).
2. **Hero Proportions:** Inner page heroes occupy ~70% viewport height (`min-h-[70vh]`), paired with crisp rectangular/angled framing (no circular hero masks on inner pages).
3. **No Unnecessary Eyebrows:** Omit decorative eyebrow/kicker labels above every card unless semantically essential (e.g., product category or figure coordinate).
4. **Section Separators:** Use clean 1px `#E2E8F0` borders and `h-1 w-14/16 bg-[#DB8D53]` accent rules—never abrupt floating line cuts.

## 5. Surfaces, Depth & Texture

- **Coordinate Grids:** `.bg-coord-grid` (light), `.bg-coord-grid-dark` (dark rails), and `.bg-dot-grid` provide subtle cartographic/engineering texture.
- **Editorial Rails & Paper:** `.rail-steel-depth` for steel-blue feature rails; `.surface-paper-warm` for warm cotton-paper sections.
- **Tactile Cards:**
  - Use `.card-static` (`6px` radius, `1px solid rgba(203,213,225,0.78)`, inset top highlight + soft layered shadow) for non-clickable informational cards.
  - Use `.card-tactile` **only** when the card itself navigates or triggers an action. Never add hover lift/color shifts to non-interactive containers.

## 6. Buttons & Interactive Controls

- **Solid Flat Fills Only:** Buttons MUST use solid colors (`#DB8D53` with `#C57840` hover, or `#1D394B` / white bordered) — **no gradients** and **no drop shadows** on buttons.
- **Border Radius:** `4px` (`rounded-[4px]`) for buttons and `6px` (`rounded-[6px]`) for cards.

## 7. Imagery & Motion

- **Imagery:** Prefer real photography, AI-generated domain visuals (`/assets/generated/...`), and product UI renders (`/assets/Product/...`) over abstract placeholder animations in content cards. Reflect Tecnoglance's Odisha, India roots and global geospatial/engineering work where relevant.
- **Motion:** Smooth Lenis scrolling, subtle reveal transitions (`Reveal`), and restrained GPU-friendly micro-interactions. No distracting blinking dots or moving orange circles.

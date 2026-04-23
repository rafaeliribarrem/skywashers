---
title: "feat: Nuclear rebuild of Skywashers home page against Figma node 1:3"
type: feat
status: active
date: 2026-04-16
origin: docs/plans/2026-04-16-003-fix-figma-asset-fidelity-plan.md
---

# feat: Nuclear rebuild of Skywashers home page against Figma node 1:3

## Overview

Three prior plans (`001`, `002`, `003`) incrementally tried to shape the home page to match the Figma design at `https://www.figma.com/design/I8KBqDqBJcaeKNstvJQcDr?node-id=1-3`. The result is a tangled codebase: 13 component files with accumulated assumptions, 60+ PNG/SVG files in `public/images/` with duplicate MD5s and semantic-name mismatches, and a stack of plans that all claim "status: active".

The user has asked for a **nuclear rebuild**: delete the component layer, the asset pile, and the stale plans, then build every section again from scratch — one pass, grounded directly in a fresh `get_design_context` call per section, using semantic filenames and a clean token pass.

We keep the Next.js 16 + React 19 + Tailwind v4 + GSAP + Lenis stack. We preserve `app/layout.tsx`, `app/globals.css` (token refresh only), `app/providers/AnimationProvider.tsx`, and `app/lib/**` (GSAP init, Lenis setup, animation modules). Everything inside `app/components/` and `public/images/` is torn down and rebuilt.

Target fidelity: **pixel-faithful at 1920 px** (the Figma canvas width), with fluid scaling down to tablet widths. No mobile breakpoint work beyond what's needed to keep the page from visibly breaking below `~1024 px`.

## Problem Frame

- The current home page does not match Figma: Hero image is the wrong binary, Services cards are near-empty, UseCases is dark, ContactCTA drone is mis-cropped.
- `public/images/` is a graveyard: hash-named PNGs, renamed-but-wrong semantic aliases, `hero-bg.png` byte-identical to `cityscape-light.png`, footer PNGs pointing at the wrong 600 KB placeholder.
- Components carry three passes of improvisation: `Hero.tsx` has clamped hero heights, `ContactCTA.tsx` has inline quote-form markup that diverged from Figma, `VideoSpotlight.tsx` has a hash-named src.
- The plan stack is noisy — `001` through `003` all read as if they are the source of truth. Having three "active" plans makes it hard to know what the current intent is.
- The root defect in every prior plan was **guessing at assets and tokens instead of extracting them from Figma**. This plan bakes in "always derive from Figma, never guess" as a rule.

## Requirements Trace

- **R1.** Every section in `app/components/` is rebuilt from a fresh `plugin-figma-figma:get_design_context` extraction of its Figma node, not from the previous component.
- **R2.** `public/images/` contains only the semantically named PNGs/SVGs actually referenced by JSX on the home page — no hash-named files, no unused binaries.
- **R3.** The page renders at 1920 px with visual parity to the Figma screenshot of node `1:3` (headline legibility, section vertical rhythm, color tokens, card shapes, image positions).
- **R4.** Fluid scaling works down to `~1024 px` without breaking layout, text overflow, or image clipping. No explicit mobile breakpoint is promised; the page degrades gracefully.
- **R5.** Global design tokens (`app/globals.css`) match the Figma palette, typography scale, and spacing rhythm exactly as extracted from the file — no inherited guess values from prior plans.
- **R6.** The existing animation infrastructure (`app/lib/gsap-init.ts`, `app/lib/lenis-setup.ts`, `app/lib/animations/*`) continues to load without errors, and the rebuilt components opt into fade-in / heading animations consistent with the prior animation API.
- **R7.** `next build` succeeds with no broken-image warnings and no TypeScript errors.
- **R8.** The prior plans (`001`, `002`, `003`) are archived with `status: superseded` so there is exactly one active plan.

## Scope Boundaries

- Only the home page (Figma node `1:3`, "Home" frame) is in scope. Any future /about, /pricing, etc. route is out of scope.
- No mobile-specific breakpoint design (Figma does not provide mobile layouts). Fluid desktop scaling only.
- No replacement of `next/image` with raw `<img>`; stay on `next/image fill`.
- No replacement of Tailwind v4 with v3 or any other styling library.
- No CMS, no API routes, no form submission backend — the contact form remains a UI-only element posting nowhere.
- No dark-mode toggle; the palette is fixed per Figma.
- No accessibility audit beyond alt text, semantic HTML, and keyboard-operable accordion/carousel.

### Deferred to Separate Tasks

- Real `<video>` playback for `VideoSpotlight`: Figma gives a still; real-video wiring is a later task.
- Form submission handler for `ContactCTA`: out of scope until a backend is picked.
- Mobile-first responsive pass: when the user provides a mobile Figma frame.
- Testimonial avatar photos: Figma uses placeholder ellipses; real photos come when available.
- SEO/Open Graph metadata beyond the existing `<title>` and `<meta description>`: separate polish pass.
- Lighthouse / performance optimization pass beyond `next/image` defaults: separate task.

## Context & Research

### Figma structure (from `get_metadata` on node `1:3`)

`Home` frame, 1920 × 9147, vertical composition of these regions (top → bottom):

| Y | Height | Figma node | Semantic name | Notes |
|---|---|---|---|---|
| 0 | 1035 | `12:121` + `1:4` | Hero plate (image) | Full-bleed drone-over-building, `-278, 0` offset, 2476 × 1393 image |
| 0 | 80 | `1:5` | Navbar | Overlays hero, 7 nav items + logo + CTA |
| 552 | 483 | `1:17` | Hero copy block | Headline + body + CTA sitting over hero plate |
| 982 | 759 | `1:24–1:61` | OldWay (4 cards) | Dark surface, 1920 × 652 |
| 1935 | 509 | `1:62–1:73` | WhatWeDo | Left text (615 wide) + right composite (sky + drone cut-out) |
| 2644 | 635 | `1:74–1:120` | Services (5 cards + arrows) | Horizontal carousel, 368 × 444 cards |
| 3399 | 808 | `1:309–1:385` | Benefits / Skywashers Difference | 4-up then 3-up icon grid |
| 4196 | 821 | `1:121–1:128` | VideoSpotlight | 1520 × 821 image, 84 × 84 play button centered |
| 5218 | 623 | `1:143–1:160` | UseCases (4 cards) | 368 × 444 photo cards with gradient + caption |
| 6006 | 743 | `1:161–1:204` | Testimonials (3 cards) | Center card 1037 × 612, side cards 854 × 504 |
| 6959 | 610 | `1:205–1:241` | FAQ | Heading left, 6-item accordion right |
| 7838 | 1309 | `1:206 + 1:244–1:308` | ContactCTA / Footer | Dusk cityscape background, drone PNG, right-side quote form, footer links |

Exact node IDs for each section's `get_design_context` call are captured per-unit below.

### Figma tokens to extract (to be pinned by Unit 2)

- **Primary cyan** — header CTA, primary buttons, Services bottom rule (seen in current `--primary: #00abe9`, needs re-verification).
- **Accent orange** — `SectionLabel` eyebrow text ("What We Do", "Our Services", "Benefits", "Customer Reviews") — re-verify hex.
- **Surface backgrounds** — light off-white (`#f9f9f9`-ish) for Hero/Services/FAQ bands; dark near-black for OldWay, UseCases, Testimonials, Footer.
- **Typography** — Helvetica Neue family (already loaded via `public/HelveticaNeue.ttc`); confirm exact font weights used (Figma likely uses 400/500/700).
- **Spacing rhythm** — 1720 px content width with 200 px gutters at 1920; card gutters 16 px; section vertical rhythm ~108–200 px.
- **Radii** — cards are 24 px, buttons are pill (height/2), images in cards are 24 px top radius only.
- **Shadows** — none extracted yet; audit during Unit 2.

### Relevant code kept as-is

- `app/layout.tsx` — root layout with `AnimationProvider`, metadata. Keep.
- `app/globals.css` — Tailwind v4 `@theme inline` token block. Refresh token values in Unit 2; keep file structure.
- `app/providers/AnimationProvider.tsx` — boots GSAP + Lenis + animation registry. Keep.
- `app/lib/gsap-init.ts` — plugin registration. Keep.
- `app/lib/lenis-setup.ts` — Lenis smooth scroll. Keep.
- `app/lib/animations/index.ts`, `fade.ts`, `heading.ts`, `count-up.ts` — animation modules registered by `AnimationProvider`. Keep; individual sections will opt in via data attributes or class selectors defined in these files.
- `public/HelveticaNeue.ttc` — local font. Keep.
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `vercel.json`, `package.json` — stack config. Keep.

### Files and folders to delete

- `app/components/*` — every file. Rebuild from scratch in Phase C.
- `public/images/*` — every PNG and SVG. Rebuild from fresh Figma exports in Unit 3.
- `public/icons/*` — verify during Unit 3; delete if unused after rebuild.
- `docs/plans/2026-04-16-001-feat-figma-images-integration-plan.md` — mark `status: superseded`.
- `docs/plans/2026-04-16-002-feat-figma-full-page-visual-parity-plan.md` — mark `status: superseded`.
- `docs/plans/2026-04-16-003-fix-figma-asset-fidelity-plan.md` — mark `status: superseded`.
- `current-full.png` at repo root — stale screenshot artifact. Delete.
- `.next/` build cache — remove before first fresh build.

### Institutional learnings

- `docs/solutions/` does not yet exist. After Unit 19 (visual parity pass), consider writing a first solution note capturing "always derive tokens from `get_design_context` per section, never guess from a sibling section" to prevent the `001`–`003` failure mode.

### External references

- `plugin-figma-figma:get_design_context` returns React+Tailwind reference code per node, plus signed asset URLs valid ~7 days. Source of truth for binary asset download.
- `plugin-figma-figma:get_screenshot` returns a PNG render of a node — used in Unit 19 for side-by-side parity.
- Tailwind v4 `@theme inline` reference: [tailwindcss.com/docs/v4-beta](https://tailwindcss.com/docs/v4-beta) (already in use at `app/globals.css`).
- GSAP `useGSAP` cleanup pattern: `app/lib/animations/*` already follow the `context` cleanup pattern.

### Stack posture

- `ce-plan` detected the project has no test framework (no jest/vitest/playwright in `package.json`). Behavioral verification for interactive units (carousel, FAQ accordion) is captured as manual scenarios plus a `next build` gate. Adding a test framework is explicitly out of scope for this plan.

## Key Technical Decisions

- **Derive every section from a fresh `get_design_context` call.** Do not port markup from the current component. This is the one discipline that prevents the `001`–`003` regression pattern.
- **Rebuild `public/images/` from scratch.** Every file that lands has a semantic, content-descriptive name (`hero-drone-building.png`, `service-commercial-exterior.png`, etc.) and a known Figma node origin. No hash-named files, no size-guessed aliases.
- **Tailwind v4 tokens first, components second.** Unit 2 pins tokens in `app/globals.css`; every component after that consumes `text-foreground`, `bg-surface-dark`, `text-primary`, etc. — not inline hex.
- **One component per Figma section.** No premature abstraction into a `Card` primitive shared across `Services`, `UseCases`, and `Testimonials`, even though they have similar shapes. Each section owns its own JSX; if duplication becomes painful after parity, refactor in a later plan.
- **Carousel is CSS scroll-snap + JS arrow handlers, not a library.** Keeps bundle small and matches the existing `scrollbar-hide` CSS utility already in `globals.css`.
- **FAQ accordion is a plain details/summary pair with a CSS-animated chevron.** Accessible by default, no library, no ARIA guesswork.
- **Animations opt in via shared classes.** `data-animate="fade"` / `data-animate="heading"` style attributes hook into `app/lib/animations/*`. Sections attach these where Figma implies motion (headline reveals, stagger on cards).
- **Pre-delete before rebuild.** Unit 1 physically deletes the old component and asset trees before Unit 2 onward begins. This forces every later unit to be greenfield and makes it impossible to accidentally leave a stale import.
- **Repo-relative asset paths only.** `next/image` `src="/images/<semantic-name>.png"`. No CDN URLs, no `figma.com` fetches at runtime.
- **Prior plans are preserved but marked superseded.** Historical record stays intact; only `status` frontmatter flips.

## Open Questions

### Resolved During Planning

- _Should we drop GSAP + Lenis during the rebuild?_ → No. User confirmed: keep the current stack.
- _Pixel-faithful at 1920 only, or responsive?_ → Pixel-faithful at 1920 **with fluid scaling down**. No dedicated mobile layout.
- _What happens to existing `docs/plans/00[123]`?_ → Marked `status: superseded`, not deleted; keeps historical reasoning accessible.
- _Can we share a `Card` primitive across Services/UseCases/Testimonials?_ → No; each section builds its own JSX this pass. Optional refactor is deferred.

### Deferred to Implementation

- **Exact token hex values.** The `globals.css` refresh in Unit 2 must pull color hexes from the first `get_design_context` call that surfaces them (likely the Hero or Navbar node). If Figma's returned code uses token names (`--color-primary`) without hexes, fall back to visual sampling of the `get_screenshot` output — document the sampled hex in the commit message.
- **Exact service/use-case/testimonial copy.** The Figma metadata gives placeholder copy for testimonials ("Lorem ipsum…") and FAQ ("Adipiscing at euismod quisque netus…"). Keep the placeholders verbatim rather than inventing copy. Replace later when real copy is provided.
- **Icon inventory for OldWay + Benefits.** Figma references icons by name (`HardHat`, `Timer`, `MoneyWavy`, `Building`, `Broom`, `Leaf`). Either export each as SVG from `get_design_context`, or substitute a matching `phosphor-icons` / `lucide-react` icon if the export is low-fidelity. Decide per-icon at implementation time.
- **GSAP scroll-trigger tuning.** The `app/lib/animations/*` API is known but which sections need which effect (fade, stagger, headline split) is a per-section decision during Phase D.
- **Whether to add a `<video>` to VideoSpotlight in this plan.** Default: keep it a static image. If the Figma asset is actually a video file, upgrade in Unit 13 only.
- **How to archive prior plans cleanly.** Flip `status: active` → `status: superseded` in frontmatter of `001`/`002`/`003` as part of Unit 1. No content deletion.

## Output Structure

```text
app/
  components/
    Navbar.tsx               # new (Unit 6)
    Hero.tsx                 # new (Unit 7)
    OldWay.tsx               # new (Unit 8)
    WhatWeDo.tsx             # new (Unit 9)
    Services.tsx             # new (Unit 10)
    Benefits.tsx             # new (Unit 11)
    VideoSpotlight.tsx       # new (Unit 12)
    UseCases.tsx             # new (Unit 13)
    Testimonials.tsx         # new (Unit 14)
    FAQ.tsx                  # new (Unit 15)
    ContactCTA.tsx           # new (Unit 16)
    primitives/
      Container.tsx          # new (Unit 4)
      SectionLabel.tsx       # new (Unit 4)
      Button.tsx             # new (Unit 5)
  globals.css                # refreshed tokens (Unit 2)
  layout.tsx                 # kept
  page.tsx                   # rewritten composition (Unit 17)
  providers/
    AnimationProvider.tsx    # kept
  lib/
    gsap-init.ts             # kept
    lenis-setup.ts           # kept
    animations/
      index.ts               # kept
      fade.ts                # kept
      heading.ts             # kept
      count-up.ts            # kept
public/
  HelveticaNeue.ttc          # kept
  images/                    # wiped + rebuilt (Unit 3)
    hero-drone-building.png
    whatwedo-sky.png
    whatwedo-drone.png
    service-commercial-exterior.png
    service-residential-hoa.png
    service-drone-window.png
    service-commercial-exterior-2.png
    service-drone-soft-wash.png
    video-spotlight.png
    usecase-residential.png
    usecase-commercial.png
    usecase-industrial.png
    usecase-before-after.png
    contact-cityscape.png
    contact-drone.png
    footer-skyline-art.svg   # if still used after Unit 16
    icons/
      hardhat.svg            # populated per Unit 4/8/11 decisions
      timer.svg
      money-wavy.svg
      building.svg
      broom.svg
      leaf.svg
      (…other icons extracted from Figma)
docs/
  plans/
    2026-04-16-001-…plan.md  # status: superseded
    2026-04-16-002-…plan.md  # status: superseded
    2026-04-16-003-…plan.md  # status: superseded
    2026-04-16-004-feat-nuclear-figma-rebuild-plan.md  # this file
    2026-04-16-004-asset-map.md                        # optional audit log from Unit 3
```

The tree is a scope declaration; an implementing agent may adjust specific filenames (e.g., rename an icon file) without amending the plan.

## High-Level Technical Design

> *This illustrates the intended dependency flow and is directional guidance for review, not implementation specification. The implementing agent should treat it as context, not code to reproduce.*

```mermaid
flowchart TD
    U1[Unit 1: Scorched earth] --> U2[Unit 2: Refresh globals.css tokens]
    U1 --> U3[Unit 3: Re-import public/images from Figma]
    U2 --> U4[Unit 4: Container + SectionLabel primitives]
    U2 --> U5[Unit 5: Button primitive]
    U4 --> S[Sections: Units 6..16]
    U5 --> S
    U3 --> S
    S --> U17[Unit 17: page.tsx composition]
    U17 --> U18[Unit 18: GSAP + Lenis wiring]
    U18 --> U19[Unit 19: Visual parity pass]
    U19 --> U20[Unit 20: next build + deploy gate]
```

Sections (Units 6–16) are independently implementable once tokens, primitives, and assets are in place. They read top-to-bottom in the rendered page and can be parallelized by implementer skill (a second contributor can take `UseCases` while the first owns `Services`), but sequencing them top-to-bottom is simpler and gives continuous visual progress.

## Implementation Units

- [ ] **Unit 1: Scorched earth — delete components, assets, and stale plans**

  **Goal:** The repo is back to a known-clean state: no stale components, no hash-named assets, no ambiguous active plans. Keep layout, providers, lib, and config.

  **Requirements:** R8 (plus prerequisites for R1, R2)

  **Dependencies:** None

  **Files:**
  - Delete: `app/components/` (entire directory and contents)
  - Delete: `public/images/` (entire directory and contents)
  - Delete: `public/icons/` (entire directory and contents)
  - Delete: `current-full.png` at repo root
  - Delete: `.next/` build cache
  - Modify: `docs/plans/2026-04-16-001-feat-figma-images-integration-plan.md` — flip frontmatter `status: active` → `status: superseded`, add `superseded_by: docs/plans/2026-04-16-004-feat-nuclear-figma-rebuild-plan.md`
  - Modify: `docs/plans/2026-04-16-002-feat-figma-full-page-visual-parity-plan.md` — same frontmatter flip
  - Modify: `docs/plans/2026-04-16-003-fix-figma-asset-fidelity-plan.md` — same frontmatter flip
  - Modify: `app/page.tsx` — reduce to a temporary placeholder that renders a single `<main>` with "Rebuilding…" text, so the app compiles between Unit 1 and Unit 17 (nothing imports deleted components)

  **Approach:**
  - Physically remove the directories above. On Windows/PowerShell, this is `Remove-Item -Recurse -Force <path>`. The implementing agent decides on the exact command.
  - Flip plan frontmatter with a careful StrReplace that only touches the top YAML block — do not mutate the body of the old plans.
  - Replace `app/page.tsx`'s imports with a temporary empty page so `npm run dev` still starts. Example shape: a `<main>` with one `<h1>Rebuilding Skywashers…</h1>` inside.

  **Patterns to follow:**
  - None — this is pure cleanup.

  **Test scenarios:**
  - _Happy path — compile_: `npm run dev` starts without import errors; hitting `http://localhost:3000/` shows the "Rebuilding…" placeholder.
  - _Happy path — filesystem_: `ls app/components` returns a "not found" error or empty listing; `ls public/images` returns empty; only one plan under `docs/plans/` has `status: active` (the current one).
  - _Edge case — cache_: `.next/` removal is non-destructive (Next regenerates on next build). If dev server is still holding file locks, shut it down first.

  **Verification:**
  - `Get-ChildItem app\components -Recurse -ErrorAction SilentlyContinue | Measure-Object | % Count` equals 0.
  - `Get-ChildItem public\images -Recurse -ErrorAction SilentlyContinue | Measure-Object | % Count` equals 0.
  - `rg "status: active" docs/plans/` returns exactly one match — the filename of this plan.
  - `npm run dev` starts cleanly.

- [ ] **Unit 2: Refresh design tokens in `app/globals.css`**

  **Goal:** `app/globals.css` carries exact Figma-derived tokens so every downstream component consumes them by name instead of inline hex.

  **Requirements:** R5 (plus foundation for R3)

  **Dependencies:** Unit 1

  **Files:**
  - Modify: `app/globals.css`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:3` (full Home frame) once. Extract every distinct color, font-size, font-weight, line-height, letter-spacing, border-radius, and spacing value that the returned code references.
  2. Confirm the primary cyan, accent orange, dark surface, light surface, and on-dark-muted tokens match what's already in the file. Where they differ, **trust Figma**, not the existing CSS.
  3. Add any missing tokens (e.g., if Figma uses a third accent for Testimonials stars, add `--accent-stars`).
  4. Keep the `@theme inline` mapping pattern so Tailwind v4 auto-generates `text-primary`, `bg-surface-dark`, etc.
  5. Leave the `@font-face` Helvetica Neue block untouched.
  6. Leave `.scrollbar-hide` untouched (needed by Services carousel later).

  **Patterns to follow:**
  - Existing `:root { --token: value } @theme inline { --color-token: var(--token) }` pattern already in `app/globals.css`.

  **Test scenarios:**
  - _Happy path — tokens_: Every color value in `:root` has a corresponding `@theme inline` alias; `rg "#[0-9a-fA-F]{6}" app/components/` returns zero hits once sections are built (i.e., components consume tokens by name).
  - _Edge case — token collision_: If two Figma sections use subtly different grays, capture both (`--surface-dark` and `--surface-footer`) rather than coercing to one.
  - Test expectation: none additional — verification is visual and grep-based.

  **Verification:**
  - `app/globals.css` passes Tailwind v4 build without warnings (i.e., `next build` does not complain about unknown `@theme` directives).
  - Manual side-by-side of `get_screenshot` of `1:3` against a blank page rendered with only `body { background: var(--background); color: var(--foreground); }` shows correct base colors.

- [ ] **Unit 3: Re-import `public/images/` from Figma**

  **Goal:** `public/images/` contains exactly the semantic PNGs needed by the home page, freshly downloaded from `get_design_context` signed URLs, named by content.

  **Requirements:** R2 (plus prerequisites for R1, R3)

  **Dependencies:** Unit 1

  **Files:**
  - Create: `public/images/hero-drone-building.png` (source node `1:4`)
  - Create: `public/images/whatwedo-sky.png` (source node `1:72`)
  - Create: `public/images/whatwedo-drone.png` (source node `1:73`)
  - Create: `public/images/service-commercial-exterior.png` (source node `1:88`)
  - Create: `public/images/service-residential-hoa.png` (source node `1:95`)
  - Create: `public/images/service-drone-window.png` (source node `1:102`)
  - Create: `public/images/service-commercial-exterior-2.png` (source node `1:109`)
  - Create: `public/images/service-drone-soft-wash.png` (source node `1:116`)
  - Create: `public/images/video-spotlight.png` (source node `1:125`)
  - Create: `public/images/usecase-residential.png` (source node `1:145`)
  - Create: `public/images/usecase-commercial.png` (source node `1:149`)
  - Create: `public/images/usecase-industrial.png` (source node `1:153`)
  - Create: `public/images/usecase-before-after.png` (source node `1:157`)
  - Create: `public/images/contact-cityscape.png` (source node `1:257`)
  - Create: `public/images/contact-drone.png` (source node `1:245`)
  - Create (optional): `public/images/icons/*.svg` — only for icons that `get_design_context` returns as SVG. If Figma returns inline path fills, defer the SVG export and use `lucide-react` equivalents decided in Unit 4.
  - Create (optional log): `docs/plans/2026-04-16-004-asset-map.md` — Figma-node → filename + signed-URL capture log for future forensics.

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on each of the section-level node IDs listed in the Figma-structure table under _Context & Research_. Each call returns a document containing `<img src="https://www.figma.com/api/mcp/asset/<uuid>" />`-style references.
  2. For each asset URL, download via HTTP to the target filename. Use PowerShell `Invoke-WebRequest` or the implementing agent's preferred HTTP method.
  3. Open each downloaded PNG with the `Read` tool as an image and visually confirm it matches the Figma content before moving on. If any mismatch, re-call `get_design_context` on that node to refresh the signed URL, then re-download.
  4. Do not keep hash-named copies on disk. Each logical image has exactly one filename.
  5. If `get_design_context` returns a PNG at a lower resolution than Figma's source (e.g., 800 px wide for a full-bleed hero), accept it — `next/image` `fill` handles upscaling gracefully at 1920 px.

  **Patterns to follow:**
  - Semantic naming already established in prior plan `003`.
  - `next/image` expects files under `public/`.

  **Test scenarios:**
  - _Happy path — file count_: `Get-ChildItem public/images -Filter *.png | Measure-Object | % Count` equals 15.
  - _Happy path — content_: Opening each PNG visually shows content matching its semantic name (hero has drone+building, `whatwedo-drone.png` has transparent background with a front-facing drone, etc.).
  - _Edge case — identical images_: `service-commercial-exterior.png` and `service-commercial-exterior-2.png` may be visually identical (Figma duplicates card 1's image on card 4). Keep both files anyway; JSX addresses them independently.
  - _Error path — signed URL expired_: If a download 403s, re-call `get_design_context` on the node to mint a fresh URL and retry.
  - _Error path — wrong asset_: If a download is a placeholder light cityscape, mark it as wrong, re-call `get_design_context`, and re-download. This guard is the single most important check that distinguishes Unit 3 from plan `003`'s failed attempt.

  **Verification:**
  - Every semantic filename exists.
  - No hash-named `.png` remains in `public/images/`.
  - MD5 of `hero-drone-building.png` is **not** `A51A0F88…` (the known-wrong light-cityscape placeholder).

- [ ] **Unit 4: Layout primitives — `Container` and `SectionLabel`**

  **Goal:** Two shared primitives carry the 1720 / 200 / 200 grid and the orange eyebrow label. Every section below consumes them.

  **Requirements:** R3, R4, R5

  **Dependencies:** Unit 2

  **Files:**
  - Create: `app/components/primitives/Container.tsx`
  - Create: `app/components/primitives/SectionLabel.tsx`

  **Approach:**
  - `Container`: a wrapper with `w-full max-w-[1720px] mx-auto px-6 md:px-12 xl:px-[200px]`. Accept `as?: "div" | "section"` and `className?: string`. Purpose: every section slot for horizontal rhythm.
  - `SectionLabel`: small uppercase-ish orange label with letter-spacing, used as eyebrow above headings like "Our Services", "Benefits", "Customer Reviews", "What We Do". Figma text size is 12–14 px. Consumes `--color-accent`. Accepts `children: ReactNode`.
  - Neither primitive needs state; both are server components (no `"use client"`).

  **Patterns to follow:**
  - Tailwind v4 token consumption (`text-accent`, `bg-surface-dark`).

  **Test scenarios:**
  - _Happy path — layout_: Wrapping an arbitrary `<div>Hello</div>` in `<Container>` produces a max-width-1720 centered column at 1920 px viewport.
  - _Happy path — label_: `<SectionLabel>What We Do</SectionLabel>` renders orange text in the eyebrow style from Figma.
  - _Edge case — narrow viewport_: At 1100 px, `Container` falls back to `px-12`; at 640 px, to `px-6`.
  - Test expectation: none additional — purely styling primitives, manually verified when first used in Unit 9.

  **Verification:**
  - Section implementations in Units 6–16 import and use both without re-declaring the max-width / label styles inline.

- [ ] **Unit 5: Button primitive**

  **Goal:** A single `Button` component handles primary (cyan fill) and ghost/outline variants used across Navbar, Hero, ContactCTA.

  **Requirements:** R3, R5

  **Dependencies:** Unit 2

  **Files:**
  - Create: `app/components/primitives/Button.tsx`

  **Approach:**
  - Props: `variant?: "primary" | "ghost"`, `href?: string`, `onClick?: () => void`, `children: ReactNode`, `className?: string`.
  - Render as `<a>` when `href` is present, otherwise `<button type="button">`.
  - Primary variant: Figma pill (137 × 40), `bg-primary text-white text-[14px] font-medium`, hover darkens by ~8%.
  - Ghost variant: transparent background, `text-foreground`, subtle border or underline on hover (verify with `get_design_context` on node `1:22` / `1:14` if unclear).
  - Focus-visible ring using `--color-primary-light`.

  **Patterns to follow:**
  - TypeScript exhaustive switch guidance for the `variant` union — use a `switch` expression returning class strings so adding a new variant later forces a compile error if unhandled.

  **Test scenarios:**
  - _Happy path — primary link_: `<Button variant="primary" href="#contact">Get Started</Button>` renders a 137 × 40 pill with cyan fill at 1920 px.
  - _Happy path — ghost click_: `<Button variant="ghost" onClick={…}>…</Button>` renders as a `<button>` and fires the handler.
  - _Edge case — variant default_: Omitting `variant` defaults to `primary`.
  - _Edge case — keyboard_: Tabbing lands on the button; `Enter` activates `onClick` or follows `href`.

  **Verification:**
  - Three later units (Navbar, Hero, ContactCTA) consume `Button` with no JSX duplication.
  - `next build` passes with no type errors on the `variant` union.

- [ ] **Unit 6: `Navbar`**

  **Goal:** Fixed 80 px header, left "Skywashers" wordmark, center 6-item nav, right "Get Started" CTA — matches Figma node `1:5`.

  **Requirements:** R1, R3, R4

  **Dependencies:** Unit 4, Unit 5

  **Files:**
  - Create: `app/components/Navbar.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:5` (Frame 2147236654). Use the returned markup as a reference for spacing, font sizes, and the underlined active-item indicator (Figma shows a 40-px orange/cyan underline under "Home" in node `1:16`).
  2. Implement as a sticky (`position: fixed`) bar that overlays the Hero. `bg-transparent` at the top of the page, switch to `bg-background/80 backdrop-blur` after scrolling past the hero (opt-in, optional polish).
  3. Nav items: Home, About, Solutions, Pricing, FAQ, Contact — each as `<a href="#<id>">` anchors to same-page sections.
  4. Right CTA uses `<Button variant="primary" href="#contact">Get Started</Button>`.
  5. Wordmark is plain text at 16-px Helvetica Neue medium for now; a logo mark can be swapped in a later polish pass.

  **Patterns to follow:**
  - `Container` for horizontal rhythm at 200 px gutters.
  - `Button` primitive.

  **Test scenarios:**
  - _Happy path — render_: Navbar appears at top with 7 text elements (logo + 6 nav items) and a CTA.
  - _Happy path — navigation_: Clicking "FAQ" scrolls the page to `#faq` (smooth thanks to Lenis).
  - _Edge case — narrow viewport_: At 1024 px, the 6 nav items wrap gracefully or compress; the CTA does not collide with the logo.
  - _Edge case — z-index_: The navbar stays above the hero image at z-50 or higher.
  - _Integration — Lenis_: Hash-anchor clicks interact correctly with Lenis smooth scroll (this is the reason we keep the existing `lenis-setup.ts`).

  **Verification:**
  - Visual match to Figma node `1:5` at 1920 px.
  - Clicking each nav item scrolls to the correct section with Lenis smoothing.

- [ ] **Unit 7: `Hero`**

  **Goal:** Full-bleed drone-over-building photo, gradient overlay, headline + body + CTA — matches Figma nodes `1:4` (image) and `1:17` (copy block).

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 3, Unit 4, Unit 5

  **Files:**
  - Create: `app/components/Hero.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `12:121` (the parent frame wrapping hero image + overlay). Note the image is anchored at `-278, 0` with `object-cover`.
  2. Section: `relative h-[1035px]` (the exact Figma height), `overflow-hidden`.
  3. Background: `next/image fill priority sizes="100vw" src="/images/hero-drone-building.png"` + a vertical `bg-gradient-to-b from-black/20 via-transparent to-black/70` overlay to keep the white headline legible.
  4. Content block positioned via `Container` at the bottom-left, 133 px from the bottom of its 483 px copy block (Figma numbers).
  5. Headline: "Clean Smarter. Safer. Higher." at Figma's `62 px / 1.0 line-height / -0.02em tracking / font-medium / white`.
  6. Body: Figma's 737-px paragraph, `text-[20px] leading-[1.2] text-white/60`.
  7. CTA: `<Button variant="primary" href="#contact">Get Started</Button>` pinned at 178 px from the block top.
  8. Opt into heading animation via `data-animate="heading"` on `<h1>` (Unit 18 wires it).

  **Execution note:** Because this is the LCP element, keep `priority` on the image and don't nest it inside a client component that might delay hydration.

  **Patterns to follow:**
  - `next/image fill + priority + sizes` for the LCP image.

  **Test scenarios:**
  - _Happy path — render_: At 1920 px the hero shows the drone plate with white headline readable at the bottom-left.
  - _Happy path — LCP_: Chrome DevTools Performance tab shows `hero-drone-building.png` as the LCP asset; no layout shift.
  - _Edge case — narrow viewport_: At 1200 px the image remains `object-cover` without letterboxing; headline shrinks via `clamp()` if used.
  - _Edge case — slow network_: While the PNG loads, the dark fallback `bg-[#151515]` on the section keeps the page from flashing white.

  **Verification:**
  - Hero section matches Figma screenshot of node `1:3` top 1035 px within visual tolerance.
  - LCP in Chrome DevTools is the hero image.

- [ ] **Unit 8: `OldWay` — "Old Way of Doing Things"**

  **Goal:** Dark 1920 × 759 band with centered heading + 4 icon cards at 368 × 444. Matches Figma node `1:24` and children.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 2, Unit 3 (icons), Unit 4

  **Files:**
  - Create: `app/components/OldWay.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:24`. Capture the exact copy: "Old Way of Doing Things" heading, "Traditional pressure washing and window cleaning is slow, dangerous, and expensive." subheading, 4 cards (Dangerous for Workers and Property / Slow and Inefficient / Expensive in the Long Run / Harsh on Surfaces and the Environment) with their 60-ish-character descriptions.
  2. Decide icons per Figma — each card's icon is a 32 × 32 `Group 19` vector. If `get_design_context` returns usable SVG paths, inline them as React components or save to `public/images/icons/*.svg`. If not, use named `lucide-react` equivalents (e.g., `HardHat`, `Clock`, `Banknote`, `Leaf`) — note exact picks in a comment.
  3. Layout: dark surface (`bg-surface-dark`), centered heading block at 1065 wide, 4-column card grid with 16 px gutter, cards `bg-surface-dark`-variant with subtle border or dark-card surface.
  4. Each card: 24 px inner padding, icon top-left, title + body anchored to bottom 128 px region.
  5. Opt into fade-in animation: `data-animate="fade"` on the outer section, which Unit 18 wires up as a ScrollTrigger fade.

  **Patterns to follow:**
  - `Container` for gutters.
  - 4-up grid with `grid grid-cols-4 gap-4 xl:gap-[16px]`.

  **Test scenarios:**
  - _Happy path — content_: All 4 cards render with the exact copy from Figma.
  - _Happy path — icons_: Each card has its icon in the top-left at 32 × 32.
  - _Edge case — viewport_: Below 1280 px the grid collapses to 2 columns without overflow; below 720 px it stacks to 1 column.
  - _Integration — animation_: Scrolling past the section triggers the `fade` animation exactly once.

  **Verification:**
  - Visual match to Figma `1:24` subtree at 1920 px.

- [ ] **Unit 9: `WhatWeDo`**

  **Goal:** Two-column split: left text (SectionLabel + headline + body, 615 wide) + right composite (sky background with drone cut-out on top, inside a 24 px radius card, 1093 wide). Matches Figma node `1:62`.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 3, Unit 4

  **Files:**
  - Create: `app/components/WhatWeDo.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:62`. Capture:
     - Eyebrow "What We Do" (node `1:64`)
     - Headline "We revolutionize exterior cleaning with the Lucidbots Sherpa drone." (node `1:66`, 615 wide, ~52 px type)
     - Body paragraph (node `1:67`, 603 wide)
     - Right composite: `whatwedo-sky.png` at 959 × 639 behind, `whatwedo-drone.png` at 877 × 509 in front, both clipped to a 24 px-radius card.
  2. Layout: `grid grid-cols-12` inside `Container`, left text occupying columns 1–6, right composite columns 7–12.
  3. Right composite: `relative aspect-[1093/509]` wrapper, two `next/image fill` layers — sky behind (`object-cover`), drone in front (`object-contain object-center`).
  4. Opt in to heading animation on the h2.

  **Patterns to follow:**
  - `SectionLabel` for the "What We Do" eyebrow.
  - Double-`next/image` layering inside a `rounded-[24px] overflow-hidden` parent.

  **Test scenarios:**
  - _Happy path — layout_: Left text ends well before the right composite begins; there's a visible sky with a front-facing drone centered on top.
  - _Happy path — radius_: The 24 px corner radius is visible and clips both image layers cleanly.
  - _Edge case — drone transparent bg_: The drone PNG has transparent edges; the sky shows through around it (no gray mask).
  - _Edge case — narrow viewport_: Below 1100 px the grid stacks vertically (text first, composite second); the composite maintains its aspect ratio.

  **Verification:**
  - Visual match to Figma `1:62` at 1920 px.

- [ ] **Unit 10: `Services` — carousel of 5 cards**

  **Goal:** "Our Services" heading row with left/right arrow nav, horizontal scroll-snap carousel with 5 cards at 368 × 444 each. Card: image top 298 px with a 5-px bottom cyan rule, text region 80–100 px at bottom (title + 2-line body). Matches Figma node `1:74` + children.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 3, Unit 4

  **Files:**
  - Create: `app/components/Services.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:75` (arrows) and `1:86` (first card) to capture exact styles for the arrow buttons and the card.
  2. Data: a local `services` array of `{ title, body, image }` with 5 entries mapping to the 5 semantic filenames.
  3. Carousel: native scroll-snap — `scrollbar-hide overflow-x-auto snap-x snap-mandatory flex gap-4`. Each card is `snap-start`.
  4. Arrow handlers: two buttons compute the next visible card index from `scrollLeft / cardWidth`, then `scrollTo({ left, behavior: "smooth" })`. Disable state when at start/end. Mark this component as `"use client"`.
  5. Card JSX: `relative overflow-hidden rounded-[24px] bg-[off-white token]`, image in a `h-[298px] relative` wrapper (`next/image fill object-cover`), cyan 5-px rule via `absolute bottom-[calc(100%-298px-5px)] inset-x-0 h-[5px] bg-primary`, text block `p-6 pt-8`.
  6. Opt into staggered fade-in on cards via `data-animate="fade" data-fade-stagger="0.06"` if the current `fade.ts` animation module supports it; otherwise use a plain fade.

  **Patterns to follow:**
  - `scrollbar-hide` utility already in `app/globals.css`.
  - TypeScript exhaustive switch when computing arrow disabled state if the implementation uses a union for "position".

  **Test scenarios:**
  - _Happy path — render_: 5 distinct cards visible, first 3–4 in viewport at 1920 px.
  - _Happy path — arrow_: Clicking the right arrow shifts the carousel by one card (368 + 16 px gap).
  - _Happy path — bottom rule_: The 5-px cyan rule is visible between the image and the title region on every card.
  - _Edge case — no overflow snap_: At viewports wide enough to fit all 5 cards, arrows are disabled or hidden.
  - _Edge case — keyboard_: `Tab` lands on each arrow; `Enter` advances. Arrow-key horizontal scroll works on the carousel region if the native behavior is good enough.
  - _Error path — scroll overshoot_: Clicking the right arrow at the end does nothing (button disabled).

  **Verification:**
  - Visual match to Figma `1:74` row at 1920 px.
  - Carousel arrow interactions smooth via native smooth-scroll.

- [ ] **Unit 11: `Benefits` — "The Skywashers Difference"**

  **Goal:** Centered `Benefits` eyebrow + H2 headline + body, then 4-up row (368 × 195 tiles) and 3-up row (496 × 195 tiles) of icon + title + one-liner. Matches Figma node `1:309`.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 3 (icons), Unit 4

  **Files:**
  - Create: `app/components/Benefits.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:309`. Capture heading "The Skywashers Difference", subheading body, and 7 items: Safer, Faster, More Affordable, Better Access, Gentler on Surfaces, Eco-Friendly, Tampa-Tough.
  2. Same icon decision pattern as Unit 8: prefer Figma-exported SVGs under `public/images/icons/`; fall back to `lucide-react` equivalents noted inline.
  3. Layout: centered heading block at 603 wide, then a `grid grid-cols-4 gap-4` first row, then `grid grid-cols-3 gap-4` second row. Each tile has a subtle surface (`bg-background` or a card surface token), 28 px padding, icon top-left, title + one-liner at bottom.
  4. Use `Container`; section is on the light surface (`bg-background text-foreground`) per Figma.

  **Patterns to follow:**
  - Same tile shape used in OldWay but on a light surface.

  **Test scenarios:**
  - _Happy path — content_: All 7 benefit tiles render with correct copy and icons.
  - _Happy path — grid_: Row 1 has 4 equal tiles, row 2 has 3 tiles at 496 px each.
  - _Edge case — viewport_: Below 1280 px, both rows collapse to 2 cols; below 720 px, to 1 col.

  **Verification:**
  - Visual match to Figma `1:309` at 1920 px.

- [ ] **Unit 12: `VideoSpotlight`**

  **Goal:** 1520 × 821 full-width image (minus 200 px gutters) of the Sherpa drone cleaning office glass with an 84 × 84 cyan circular play button centered. Matches Figma node `1:121`.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 3, Unit 4

  **Files:**
  - Create: `app/components/VideoSpotlight.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:121`. Capture the 1520 × 821 aspect ratio and the play button shape (cyan circle with a white triangle).
  2. Container: `Container` with a `relative aspect-[1520/821] overflow-hidden rounded-[24px]`.
  3. `next/image fill src="/images/video-spotlight.png"` `object-cover`.
  4. Play button: absolute-centered, `w-[84px] h-[84px] rounded-full bg-primary flex items-center justify-center`, inner `▶` icon as inline SVG or `lucide-react Play`.
  5. Clicking the play button is a no-op for now (hook is in place for a future `<video>` swap). Mark the button as `aria-label="Play video"` `type="button"`.
  6. Add a light dim overlay (`bg-black/20`) behind the play button for legibility.

  **Patterns to follow:**
  - `next/image fill + aspect-ratio` pattern already used in WhatWeDo.

  **Test scenarios:**
  - _Happy path — render_: A wide still of drone + glass fills the 1520-wide container; cyan play button sits exactly centered.
  - _Happy path — a11y_: Play button is a real `<button>` with `aria-label`.
  - _Edge case — narrow viewport_: Below 1024 px the aspect ratio preserves; play button stays centered.
  - _Edge case — click_: Clicking the play button does not navigate or throw; in dev console there should be no uncaught errors.

  **Verification:**
  - Visual match to Figma `1:121` at 1920 px.

- [ ] **Unit 13: `UseCases` — 4 photo cards**

  **Goal:** Section with "Use Cases" H2 + long description on the right, then 4 full-card photo tiles (368 × 444) with a bottom dark gradient carrying title + body. Matches Figma nodes `1:142` through `1:160`.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 3, Unit 4

  **Files:**
  - Create: `app/components/UseCases.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on nodes `1:142` (headline) and `1:144` (cards row). Capture:
     - Heading "Use Cases" (757 wide)
     - Right-aligned description "Reach Higher. Clean Smarter. Transform Properties Faster — Drone-Powered Exterior Cleaning That Leaves the Competition Grounded." (560 wide, smaller type)
     - 4 card frames at 368 × 444 with titles Residential / Commercial / Industrial / Before & After.
  2. Layout: heading row uses a `grid grid-cols-12` with H2 spanning left 7 cols and description spanning right 5 cols. Cards row is `grid grid-cols-4 gap-4`.
  3. Card JSX: `relative overflow-hidden rounded-[24px]`, `next/image fill object-cover src="/images/usecase-…png"`, bottom gradient `absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#171717]`, text block `absolute bottom-6 left-6 right-6 text-on-dark`.
  4. Section surface: light (`bg-background`) per Figma; the dark comes from the gradient inside each card.

  **Patterns to follow:**
  - Full-card `next/image fill` + gradient + absolute-positioned caption (same template used in Services, inverted colors).

  **Test scenarios:**
  - _Happy path — render_: 4 distinct photo tiles, each with a dark gradient at the bottom and legible white title + body.
  - _Edge case — subject framing_: If any card has its subject clipped by the gradient, add a per-card `object-[center_30%]` override rather than changing the image.
  - _Edge case — narrow viewport_: Below 1280 px, cards collapse to 2-up; below 720 px, to 1-up.

  **Verification:**
  - Visual match to Figma `1:144` row.

- [ ] **Unit 14: `Testimonials` — 3-card row**

  **Goal:** "Customer Reviews" eyebrow + "Don't Take Our Word For It" headline, then 3 testimonial cards in a row — center card larger (1037 × 612) than side cards (854 × 504). Matches Figma nodes `1:161`–`1:204`.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 2, Unit 4

  **Files:**
  - Create: `app/components/Testimonials.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:163` (center card) and `1:177` (side card). Capture the 5-star vector row, quote, 48-px avatar ellipse, name, role.
  2. Data: 3 testimonial objects with placeholder copy and "Christian C. — Founder, Odyssey" name/role (Figma uses the same placeholder across all 3).
  3. Layout: centered eyebrow + H2, then `grid grid-cols-12 gap-4 items-center` with side cards spanning columns 1–3 and 10–12 (smaller, vertically centered), center card spanning 4–9 (larger).
  4. Card JSX: light card surface, 5-star vector at top, quote mid, footer row with avatar ellipse (gray placeholder) + name + role.
  5. Star vectors: inline SVG with 5 repetitions of the Figma vector from `1:166` onward, or a `lucide-react Star` fill.

  **Patterns to follow:**
  - `grid grid-cols-12` two-row layout (heading row + cards row).

  **Test scenarios:**
  - _Happy path — render_: 3 cards visible, center one larger; each shows 5 stars, a quote, and an avatar + name + role.
  - _Edge case — narrow viewport_: Below 1280 px, cards stack vertically with the center card first.
  - _Edge case — placeholder copy_: Quote copy is clearly placeholder Lorem Ipsum; this is intentional.

  **Verification:**
  - Visual match to Figma `1:163`/`1:177`/`1:191`.

- [ ] **Unit 15: `FAQ`**

  **Goal:** Left heading "Frequently Asked Questions" (477 × 294 — stacked three lines), right 848-wide accordion with 6 collapsible Q&A rows separated by hairline rules. Matches Figma nodes `1:205` + `1:207`.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 2, Unit 4

  **Files:**
  - Create: `app/components/FAQ.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on node `1:207`. Capture the 6 question strings, the shared answer body copy (Figma uses the same paragraph on row 1 only; rows 2–6 are question-only in Figma), the 14-px chevron toggle on the right of each row, and the hairline divider.
  2. Data: an array of 6 `{ question, answer? }` objects. Use Figma's question text verbatim. For rows without a visible answer in Figma, use the same Lorem paragraph from row 1 as the answer body.
  3. Layout: `grid grid-cols-12` with heading on cols 1–4 (`text-[56px] leading-[1.05] tracking-[-0.02em]`) and accordion on cols 5–12.
  4. Accordion: native `<details>` + `<summary>` per row. Summary has `flex items-center justify-between` with question text + chevron. Body (`<details>` content) has the 80-px-tall answer region from Figma.
  5. Chevron animation: CSS-only rotation on `details[open] summary svg`.

  **Patterns to follow:**
  - Native `<details>`/`<summary>` for a11y (no ARIA guesswork, keyboard-operable by default).

  **Test scenarios:**
  - _Happy path — render_: 6 question rows visible, first one open by default with a visible answer paragraph; rows 2–6 closed.
  - _Happy path — toggle_: Clicking row 2's summary opens it and rotates the chevron; clicking again closes it.
  - _Happy path — keyboard_: `Tab` moves focus across summaries; `Enter` toggles the row.
  - _Edge case — multi-open_: Multiple rows can be open at once (Figma doesn't imply single-open exclusivity).

  **Verification:**
  - Visual match to Figma `1:205`/`1:207`.

- [ ] **Unit 16: `ContactCTA` — footer band with quote form**

  **Goal:** 1920 × 940 dark dusk-cityscape band: left-side headline "The next-gen of power washing" + footer nav columns + a big transparent drone illustration; right-side 560-wide quote form in a surface card. Matches Figma nodes `1:206`, `1:244`, `1:255`, `1:283`.

  **Requirements:** R1, R3, R4, R6

  **Dependencies:** Unit 3, Unit 4, Unit 5

  **Files:**
  - Create: `app/components/ContactCTA.tsx`

  **Approach:**
  1. Call `plugin-figma-figma:get_design_context` on nodes `1:255` (container), `1:244` (drone layer), `1:283` (form).
  2. Section: `relative h-[940px] overflow-hidden`. Background: `next/image fill src="/images/contact-cityscape.png" object-cover` with a gradient overlay for left-side legibility (`bg-gradient-to-r from-[#00000099] via-transparent to-transparent`).
  3. Left block (absolute-positioned or grid): headline H2 at 200 px from left, 818 × 185, `text-white`; under it, the Skywashers wordmark + subtitle + two footer nav columns (Terms/Privacy/About/Team and Features/Pricing/Comparison).
  4. Foreground drone: `next/image fill object-contain object-left` inside `absolute bottom-0 left-0 w-[min(810px,50vw)] h-[457px] hidden lg:block`.
  5. Right form: `absolute right-0 bottom-0 w-[632px] h-[669px] bg-background text-foreground rounded-tl-[24px] p-11` with a heading "Sign up for ittis et cras integer.", intro paragraph, 5 form fields (Name, Company, Email + Phone row, "Services you would like" select, "Sign up for news and offers" checkbox), and a primary `<Button>Contact Us</Button>` at the bottom.
  6. All inputs are plain `<input>`/`<select>`/`<label>` with no submission handler; wrap in a `<form onSubmit={(e) => e.preventDefault()}>`.
  7. Section id `#contact` so the Navbar anchor works.

  **Patterns to follow:**
  - `Button` primitive for the submit CTA.
  - Tailwind `peer` / `focus-within` for input focus ring if time permits.

  **Test scenarios:**
  - _Happy path — render_: Dark-blue dusk cityscape fills the band, drone sits at the bottom-left, quote form sits at the bottom-right with a readable white background.
  - _Happy path — form submit_: Clicking "Contact Us" does not navigate or throw; prevents default.
  - _Edge case — narrow viewport_: Below 1024 px, the drone hides (`hidden lg:block`), the form expands to full width, and the headline block wraps to above the form.
  - _Edge case — a11y_: Every `<input>` has an associated `<label>` (visible or `sr-only`); tab order runs name → company → email → phone → services → checkbox → submit.
  - _Integration — anchor_: Clicking "Contact" in Navbar scrolls smoothly to this section.

  **Verification:**
  - Visual match to Figma `1:255` at 1920 px.

- [ ] **Unit 17: Compose `app/page.tsx`**

  **Goal:** Home page imports and renders every section in the correct order. Replaces the temporary "Rebuilding…" placeholder from Unit 1.

  **Requirements:** R3, R7

  **Dependencies:** Units 6–16

  **Files:**
  - Modify: `app/page.tsx`

  **Approach:**
  - Top-to-bottom composition: `<Navbar />` (fixed), then `<main>` containing `<Hero />`, `<OldWay />`, `<WhatWeDo />`, `<Services />`, `<Benefits />`, `<VideoSpotlight />`, `<UseCases />`, `<Testimonials />`, `<FAQ />`, `<ContactCTA />`.
  - No wrapping divs beyond what's needed for section IDs and `main` semantics.
  - No `"use client"` — let each interactive section (Services, FAQ, ContactCTA) mark itself as needed.

  **Patterns to follow:**
  - No-inline-imports rule: keep all imports at the top of the file.

  **Test scenarios:**
  - _Happy path_: Navigating to `/` renders the full page top-to-bottom with every section present.
  - _Edge case — missing import_: If Unit 16 is not yet merged, `page.tsx` must still compile; catch this by keeping imports in alpha order with matching component filenames.

  **Verification:**
  - `next build` succeeds.

- [ ] **Unit 18: GSAP + Lenis animation wiring**

  **Goal:** The existing `app/lib/animations/*` modules reliably animate headings and fade-ins across the rebuilt sections. Lenis smooth scroll is on globally.

  **Requirements:** R6

  **Dependencies:** Unit 17

  **Files:**
  - Modify (if needed): `app/lib/animations/fade.ts` — verify selectors like `[data-animate="fade"]` still match the new markup.
  - Modify (if needed): `app/lib/animations/heading.ts` — same.
  - Modify (if needed): `app/lib/animations/index.ts` — ensure all animations are registered.

  **Approach:**
  1. Review each existing animation module to understand the selectors and data-attributes it expects.
  2. Update section markup (Units 6–16) if needed to expose the right attributes (`data-animate="fade"`, `data-animate="heading"`, etc.) — in practice this is scoped edits to the already-implemented sections.
  3. Confirm Lenis is initialized exactly once by `AnimationProvider`; hash-anchor clicks go through Lenis.
  4. Add a `prefers-reduced-motion: reduce` guard at the top of each animation module (if not already there) so motion-sensitive users see no animation.
  5. Do not introduce new animation libraries. Do not pin specific scroll positions; rely on ScrollTrigger defaults.

  **Execution note:** Because `app/lib/animations/*` is preserved from the original codebase, this unit is primarily verification + minimal wiring, not new animation authoring.

  **Patterns to follow:**
  - GSAP `context` cleanup pattern already in place.
  - `prefers-reduced-motion` handling via `gsap.matchMedia()`.

  **Test scenarios:**
  - _Happy path — fade_: Scrolling past each section with `data-animate="fade"` triggers a visible opacity fade once.
  - _Happy path — headline_: The Hero headline animates in on mount.
  - _Edge case — reduced motion_: With `prefers-reduced-motion: reduce` set, all elements are visible immediately with no animation.
  - _Edge case — cleanup_: Navigating away from `/` does not leave GSAP timelines leaking (check with React StrictMode double-invocation in dev).

  **Verification:**
  - No console errors related to GSAP or Lenis.
  - `prefers-reduced-motion` honored.

- [ ] **Unit 19: Visual parity pass**

  **Goal:** Side-by-side screenshot diff against Figma proves every section matches within tolerance. Patch any drift in-place.

  **Requirements:** R3, R4

  **Dependencies:** Unit 18

  **Files:**
  - No new files. Small patches to whichever section shows drift.

  **Approach:**
  1. Run `npm run dev` on port 3000.
  2. Use `cursor-ide-browser:browser_navigate` to `http://localhost:3000`.
  3. Use `cursor-ide-browser:browser_take_screenshot` with `fullPage: true` to capture a 1920-wide full-page shot.
  4. Call `plugin-figma-figma:get_screenshot` on node `1:3` to capture the Figma reference.
  5. Compare section-by-section. For each gap (spacing, color, missing overlay, font weight), patch the responsible component. Aim for obvious-visual-parity, not pixel-perfect.
  6. Repeat 3–5 until the pass is visually clean.

  **Patterns to follow:**
  - `browser_take_screenshot` + `get_screenshot` compare loop.

  **Test scenarios:**
  - _Happy path — sections_: Every section on the live page is recognizable as its Figma counterpart.
  - _Edge case — drift_: If one section is 5–10 px off vertically, patch the `h-` or `py-` value directly in the component; re-screenshot.
  - _Edge case — font weight_: If body copy looks thin in one section, re-verify the Figma-extracted font-weight and update the component class.

  **Verification:**
  - A single annotated screenshot pair (local vs. Figma) shows no screaming-obvious gap.

- [ ] **Unit 20: Build + deploy gate**

  **Goal:** `next build` passes with no warnings, the production bundle is served by `next start`, and the rebuilt home page renders identically to the dev server.

  **Requirements:** R3, R7

  **Dependencies:** Unit 19

  **Files:**
  - No code changes expected. Fix regressions if any surface.

  **Approach:**
  1. Stop any dev server. Remove `.next/` cache.
  2. Run `npm run build`. Fix any TypeScript or image-resolution errors.
  3. Run `npm run start` and open `http://localhost:3000` to confirm prod parity.
  4. Verify no console errors in the browser.
  5. Check `next/image` output: the Hero has `priority`, others do not; `sizes` prop is set on every `<Image fill>`.
  6. Verify bundle size is sane (no single chunk > 300 KB unexpectedly).

  **Test scenarios:**
  - _Happy path — build_: `npm run build` exits 0 with no errors or warnings related to the home page.
  - _Happy path — prod_: `npm run start` serves the page with the same visual result as dev.
  - _Edge case — missing asset_: If a `<Image>` references a missing PNG, the build fails; fix the path and re-run.
  - _Edge case — type error_: If any `Button` `variant` usage drifted from the exhaustive union, TypeScript catches it.

  **Verification:**
  - `npm run build` exit code 0.
  - Prod page renders with full visual parity.
  - Lighthouse LCP under 2.5 s on a local run (advisory, not blocking).

## System-Wide Impact

- **Interaction graph:** `app/page.tsx` is the only entry point. `AnimationProvider` globally wires GSAP + Lenis. Sections are independent children; no cross-section state.
- **Error propagation:** `next/image` throws at build when `src` points to a missing file — caught by Unit 20. GSAP / Lenis initialization wraps in `useEffect` cleanup — any failure is console-visible, not fatal.
- **State lifecycle risks:** The only stateful components are `Services` (carousel scroll index) and `ContactCTA` (form inputs, uncontrolled). No global state.
- **API surface parity:** The old `Button` component had a certain variant set; the new `Button` keeps at least `primary` and `ghost` so Hero and Navbar don't break. Exhaustive switch on the variant union means an unexpected variant causes a compile error rather than a visual bug.
- **Integration coverage:** Navbar ↔ section IDs must stay in sync (href `#home`, `#about`, `#solutions`, `#pricing`, `#faq`, `#contact`). Each section sets its `id` attribute accordingly.
- **Unchanged invariants:**
  - `app/layout.tsx` and `app/providers/AnimationProvider.tsx` are untouched beyond token-consumer edits.
  - GSAP + Lenis boot exactly once.
  - Root `html { overflow-y: scroll }` rule in `globals.css` stays — it prevents the Lenis-caused layout jumps.
  - Helvetica Neue `.ttc` at `public/HelveticaNeue.ttc` remains the single font source.
- **Affected parties:** End users (visual change), developers on this repo (tree rebuilt), and any live deployment (Vercel/Netlify preview must repull binaries).

## Risks & Dependencies

| Risk | Mitigation |
|---|---|
| Figma signed asset URLs expire mid-rebuild, blocking Unit 3. | Re-call `get_design_context` on the affected node to regenerate the URL; retry the download. |
| An asset downloads as the wrong image (plan `003`'s failure mode). | Visual-verify every download in Unit 3 before moving on; delete and re-download on any mismatch. |
| Icons returned by `get_design_context` are low-fidelity or pathless. | Fall back to named `lucide-react` icons, documented inline; add `lucide-react` as a devDependency in Unit 4 if the decision is taken. |
| `next/image` warnings for PNG weight (Hero, Footer, Services cards are multi-MB). | Accept for this pass; add a compression step in a later polish task. `next/image` transcodes to WebP/AVIF at request time anyway. |
| The old GSAP/Lenis animation modules silently rely on deleted markup. | Unit 18 explicitly re-verifies selectors; any unmatched selector is a harmless no-op, not an error. |
| Pixel-drift between 1920 px layout and actual screens. | Unit 19 is the screenshot-diff gate; patch drift in-place. Keep the `pixel-faithful at 1920` scope and don't over-engineer mobile. |
| Carousel arrow behavior is subtle to get right. | Use native scroll-snap with `scrollTo({ behavior: "smooth" })` and delegate to the browser; avoid re-implementing inertia. |
| Removing `.next/` cache confuses dev server if it's running during Unit 1. | Stop the dev server before the delete; restart it after. |
| Deleting `docs/plans/00[123]` metadata accidentally orphans the frontmatter. | Flip `status: active` → `status: superseded` instead of deleting; `StrReplace` targets the YAML block only. |
| Test-framework gap: no jest/vitest/playwright is installed, so interactive units (Services, FAQ, ContactCTA) have no automated coverage. | Manual scenario checklists per unit plus `next build` as the structural gate. Adding a test framework is deferred. |

## Documentation Plan

- **`docs/plans/2026-04-16-004-asset-map.md`** (optional, produced in Unit 3) — Figma node → filename + signed URL log; useful forensic record if a future asset re-import is needed.
- **`docs/plans/2026-04-16-001-…-plan.md`**, **`…-002-…-plan.md`**, **`…-003-…-plan.md`** — frontmatter flipped to `status: superseded` in Unit 1.
- No new README content needed; the project's current `README.md` is sparse and will be updated in a separate polish pass once sections settle.
- **`docs/solutions/always-extract-tokens-from-figma.md`** (optional, post-Unit 19) — a first solution note capturing the lesson from the `001`–`003` regression: never guess tokens from a sibling section; always call `get_design_context` on the node being implemented.

## Operational / Rollout Notes

- No feature flags — this is a full replacement of the home route.
- Vercel/Netlify previews: on merge, the first preview must repull all PNGs since the filenames changed. Budget ~60 seconds for first-time CDN warmup.
- No DB migrations, no background jobs, no cron touched.
- Rollback plan: if Unit 20 fails, the git history before Unit 1 is the rollback point. Each unit should land as its own commit so mid-plan rollback is possible.

## Sources & References

- **Figma file:** `https://www.figma.com/design/I8KBqDqBJcaeKNstvJQcDr/Untitled?node-id=1-3&m=dev`
- **Figma frame:** node `1:3` "Home", 1920 × 9147
- **Superseded origin plan:** [docs/plans/2026-04-16-003-fix-figma-asset-fidelity-plan.md](./2026-04-16-003-fix-figma-asset-fidelity-plan.md)
- **Upstream plans:** [`…-001-plan.md`](./2026-04-16-001-feat-figma-images-integration-plan.md), [`…-002-plan.md`](./2026-04-16-002-feat-figma-full-page-visual-parity-plan.md)
- **Stack:** Next.js 16.1.4, React 19.2.3, Tailwind CSS v4, GSAP 3.14.2, Lenis 1.3.21 (from `package.json`).
- **Kept infrastructure:** `app/layout.tsx`, `app/globals.css` (tokens refreshed), `app/providers/AnimationProvider.tsx`, `app/lib/gsap-init.ts`, `app/lib/lenis-setup.ts`, `app/lib/animations/{index,fade,heading,count-up}.ts`, `public/HelveticaNeue.ttc`.
- **MCP tools used during planning:** `plugin-figma-figma:get_metadata` (node `1:3`), `plugin-figma-figma:get_variable_defs` (returned `{}`, no Figma variables defined).
- **MCP tools used during implementation:** `plugin-figma-figma:get_design_context` (per section), `plugin-figma-figma:get_screenshot` (Unit 19), `cursor-ide-browser:browser_navigate` + `browser_take_screenshot` (Unit 19).

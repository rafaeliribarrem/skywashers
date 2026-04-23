---
title: "refactor: Fluid, truly-responsive site with viewport-anchored scaling"
type: refactor
status: active
date: 2026-04-21
---

# refactor: Fluid, truly-responsive site with viewport-anchored scaling

## Overview

Refactor the Skywashers marketing site so **every element scales fluidly** with viewport width — typography, container padding, card sizes, gaps, section heights, images, buttons — using a single viewport-anchored design scale. At large screens the current desktop composition is preserved and proportionally enlarged (no hard cap). Between breakpoints the layout smoothly interpolates instead of jumping. At small viewports, multi-column grids collapse to a single stacked column at one consistent stacking breakpoint.

The outcome: one design that looks identical in shape on a 360px phone (stacked) and on a 4K monitor (scaled up), with no abrupt jumps in between.

## Problem Frame

The current implementation mixes three different responsive strategies inconsistently:

- **Fixed Tailwind breakpoints with pixel jumps** — `px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[200px]` (`app/components/primitives/Container.tsx`), `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4` (`app/components/OldWay.tsx`), etc. produce noticeable layout "clicks" at each breakpoint.
- **Hard-coded pixel dimensions** — `h-[444px]` cards (OldWay, Services, UseCases), `CARD_W = 368` const in Swiper (`app/components/Services.tsx`), `h-[509px]` grid row, fixed `width: 854px / height: 504px` and a large `@media (max-width: 1279px)` override in `app/globals.css` for testimonials. None of this scales with viewport.
- **Scattered `clamp()` headings** — some headings (Hero, OldWay, Services, UseCases, Benefits, FAQ) use `clamp()` but with different min/max and different preferred-value formulas, so the scale is inconsistent across sections. Body text is almost always fixed at `16px` / `20px`.
- **Two parallel headlines for the same block** in `app/components/FaqFooterFigma.tsx` — one for `lg:block`, one for `lg:hidden` — because there was no way to express "stack only at the stacking breakpoint" in the current system.
- **Container has a hard cap** at `max-w-[120rem]` (1920px), so on 4K or ultra-wide monitors the site is letterboxed with huge side margins instead of growing with the screen as the user wants.

Result: the site already *works* at most viewports, but it does not feel like a single cohesive design that scales. The user wants a site where a 320px phone and a 3840px monitor both show the "same" design, with the only difference between them being size (and a single 1-column collapse for narrow screens).

## Requirements Trace

- **R1.** Every visual quantity — font size, line height, spacing, padding, container width, card dimensions, image aspect boxes, button heights, icon sizes — scales fluidly with viewport width instead of snapping at breakpoints.
- **R2.** Above the stacking breakpoint, the desktop layout composition (grid column counts, element positions) is preserved identically at any larger viewport, scaled up (no artificial cap on how large a 4K monitor can be).
- **R3.** Below the stacking breakpoint, every multi-column grid collapses to a single stacked column and content reflows naturally.
- **R4.** The refactor touches only layout/styling; all current copy, component behavior (Swiper, Embla, Lenis scroll, GSAP animations, accordion, form), assets, and section ordering remain unchanged.
- **R5.** All sections use one shared, documented set of fluid tokens (typography scale, spacing scale, container padding) rather than one-off `clamp()` expressions per component.

## Scope Boundaries

- Plan only covers visual / responsive scaling. No content rewrites, no new sections, no new imagery, no new components, no new dependencies.
- Plan does not modify GSAP animations, Lenis scroll behavior, Swiper or Embla carousel configuration (behavior, autoplay, event handlers), or any form submission logic.
- Plan does not change color tokens, brand colors, typography family (Helvetica Neue), or dark-band composition.
- Plan does not rewrite the unused `app/components/FAQ.tsx` (superseded by `app/components/FaqFooterFigma.tsx`) beyond bringing it to fluid parity for consistency — or may optionally delete it (see Key Technical Decisions).
- Plan does not introduce new testing infrastructure; verification is viewport-width screenshot review at the dev server.

### Deferred to Separate Tasks

- Design system documentation site / Storybook for the fluid tokens: future iteration.
- Container-query refactor (making individual components intrinsically responsive regardless of where they are placed): future iteration. This plan uses viewport-anchored fluid values, not container queries.
- Accessibility / reduced-motion audit beyond the one existing `@media (prefers-reduced-motion)` block in `app/globals.css`: separate plan.

## Context & Research

### Relevant Code and Patterns

- `app/globals.css` — Tailwind v4 CSS-only config via `@import "tailwindcss"` and `@theme inline { ... }`. All design tokens already live here as `:root` custom properties mapped into Tailwind via `--color-*` aliases. This is the correct place to add the new fluid tokens.
- `app/components/primitives/Container.tsx` — single container primitive used by every section. Refactoring this file alone fixes container scaling across the whole site.
- `app/components/primitives/Button.tsx` — `variantClasses()` uses a `switch` with an exhaustive `never` default, matching the project's TypeScript convention (see `.cursor/rules/typescript-exhaustive-switch.mdc`). Keep this shape.
- `app/components/primitives/SectionLabel.tsx` — small label primitive with a `tone` discriminated union.
- `app/page.tsx` — section ordering and outer wrappers. Note the `-mt-[53px]` overlap on the rounded light panel after Hero; that offset must also become fluid or it will misalign at wide viewports.
- `app/components/FaqFooterFigma.tsx` — by far the most complex section: stacked 12-col grid, a `2xl`-only sub-grid where a form card overlaps the footer band, duplicated "next-gen" headline for `lg:block` vs `lg:hidden`, and a `-mt-24 md:-mt-32 lg:max-2xl:-mt-72 2xl:-mt-[428px]` stair-step overlap. This is the section most sensitive to the refactor and gets its own unit.
- `app/components/Testimonials.tsx` + the testimonials block in `app/globals.css` (lines ~109–303) — uses fixed card widths and a `@media (max-width: 1279px)` branch to re-layout the card. That branch needs to disappear in favor of fluid defaults.
- `app/components/Services.tsx` — uses a JS constant `CARD_W = 368` passed as inline `style={{ width }}` on each `SwiperSlide`. This value must become a CSS variable so it scales fluidly without a re-render.

### Institutional Learnings

- No directly matching entries in `docs/solutions/`; closest prior work is the Figma-parity plans (`docs/plans/2026-04-16-003-fix-figma-asset-fidelity-plan.md`, `docs/plans/2026-04-16-004-feat-nuclear-figma-rebuild-plan.md`), which established the current fixed-pixel composition anchored at the 1920px Figma artboard. That 1920 anchor is preserved here — we keep the Figma composition, we just stop freezing it in place.

### External References

- Utopia fluid type/space calculators (utopia.fyi) — the canonical modern technique for `clamp()`-based fluid typography and spacing anchored to two viewport endpoints.
- MDN `clamp()` and CSS `svh` / `svw` unit references.
- CSS WG and caniuse — `clamp()` and viewport units are supported everywhere the site already targets.

## Key Technical Decisions

- **Viewport anchor: 360px (min) and 1920px (design anchor).** All fluid formulas linearly interpolate between these two viewports. At ≤360px the min value is held; between 360 and 1920 the value scales with `vw`; above 1920 the preferred (vw-proportional) value continues unless explicitly capped. Rationale: 1920 is the existing Figma design width and 360 covers modern small phones.
- **Upper clamp cap: none by default for typography and spacing; soft cap at 2× design anchor for a few specific values.** Rationale: user explicitly wants larger screens to show the same layout scaled up, so most values have no hard upper bound. A few items (e.g., form card inner padding, fixed-aspect icons) get a 2× cap to avoid silly inflation on 4K+.
- **Stacking breakpoint: 768px (`md` in Tailwind).** Single consistent breakpoint where every multi-column grid collapses to 1 column. Rationale: using one breakpoint across the whole site (instead of the current mix of `sm`, `md`, `lg`, `xl`, `2xl`) makes "stacks below X, otherwise scales fluidly" a rule the user and future maintainers can rely on. Chosen `md` over `sm` because several grids (OldWay, Benefits, UseCases) use 2-column layouts that still read well on tablet and would feel too narrow at 2 columns below 768.
- **Token format: CSS custom properties with `clamp()`** declared in `:root` in `app/globals.css`, then surfaced to Tailwind via `@theme inline` and used in components as either Tailwind utilities (where a mapping is clean) or `var(--token)` in arbitrary values. Rationale: matches the project's existing Tailwind v4 CSS-first pattern.
- **Clamp formula shape:** `clamp(MINrem, calc(Apx + Bvw), MAXrem)` where `A` and `B` are derived from the (min-value, min-vw) → (max-value, max-vw) pair. Formula: `B = (maxPx - minPx) / (maxVw - minVw) * 100`, `A = minPx - B * minVw / 100`. This is the Utopia formula and is documented with a comment at the top of the token block so future edits don't require rediscovery.
- **Container max-width: remove the hard cap.** `max-w-[120rem]` (1920px) is replaced with `max-w-none` (or simply removed) so the site keeps growing on larger monitors. Container horizontal padding becomes fluid via a `--container-pad` token so the proportional "200px at 1920px" side inset stays proportional at any width.
- **Keep the 1920px Figma composition as the reference.** Every existing pixel value at the Figma anchor becomes the `maxPx` end of a clamp (or the vw-preferred value), while small-screen fallback values become the `minPx` end.
- **Do not introduce a JS resize listener or JS-driven scaling.** All scaling is pure CSS. Rationale: the site already uses Lenis and GSAP; adding another resize observer for sizing would be a regression and risks hydration mismatches. In particular, `app/components/Services.tsx` moves from a JS `CARD_W` constant to a CSS variable.
- **Unused `app/components/FAQ.tsx`: delete it.** It is not imported anywhere in `app/page.tsx`. Keeping it around causes drift between two parallel implementations. Removing it now avoids having to do a parallel fluid refactor on dead code. (If the user prefers to keep it, it can be brought to parity in Unit 7; this plan assumes deletion.)

## Open Questions

### Resolved During Planning

- **Should clamp values have an upper bound?** → No upper bound by default (user wants big screens to scale up). A small number of values (form card inner padding, icon container sizes) get soft 2× caps to prevent visual absurdity.
- **Which responsive strategy: fluid root font (scale `html` font-size), Utopia-style token set, or container queries?** → Utopia-style token set. Simplest mental model, works with existing Tailwind v4 `@theme inline` pattern, no hydration risk, no dependence on element width.
- **One stacking breakpoint or several?** → One (`md` / 768px). Consistency across all sections is the point.
- **Remove the 1920px container cap entirely, or cap at some higher value like 3840px?** → Remove entirely. Easier to reason about; the fluid padding already gives proportional side gutters at any width.

### Deferred to Implementation

- Exact min values for each typography step — will be finalized while implementing Unit 1 by visually checking the smallest steps at 360px width. The plan fixes the token *shape* and the max (design-anchor) values; the mins are tuned during implementation.
- Whether `.testimonial-card` should use a native `aspect-ratio` or keep an explicit height — depends on how Embla measures slide heights at the chosen formula. Will be settled by trying aspect-ratio first and falling back to explicit fluid height only if Embla misbehaves.
- Whether the `-mt-[53px]` rounded-panel overlap after Hero in `app/page.tsx` needs to become a fluid clamp or can stay fixed — probably fine as a fixed negative margin, but will be verified at 2560px and above during Unit 7.
- Whether to keep the `max-w-[120rem]` on `Container` as a very high soft cap (e.g., 160rem) for safety — decided while implementing Unit 2 once the uncapped behavior is visually tested.

## High-Level Technical Design

> *This illustrates the intended approach and is directional guidance for review, not implementation specification. The implementing agent should treat it as context, not code to reproduce.*

### Fluid token formula (Utopia-style)

For each token with a small value `minPx` at viewport `minVw` (360) and a design value `maxPx` at viewport `maxVw` (1920):

```text
slope   = (maxPx - minPx) / (maxVw - minVw)       // px per px of viewport
vwTerm  = slope * 100                              // in vw units
pxTerm  = minPx - slope * minVw                    // constant offset in px

CSS:    clamp( {minPx/16}rem , calc({pxTerm}px + {vwTerm}vw) , {maxPx/16}rem )
        // upper bound omitted (or set very high) when the value should keep scaling past 1920
```

### Token shape expected in `:root`

```text
--fs-xs        // 12 → 13
--fs-sm        // 13 → 14
--fs-base      // 14 → 16
--fs-lg        // 16 → 20
--fs-xl        // 18 → 24
--fs-2xl       // 22 → 32
--fs-3xl       // 28 → 48
--fs-4xl       // 36 → 72
--fs-display   // 44 → 96       (hero / FAQ heading)
--fs-giant     // 48 → 166      (Services "Our Services")

--lh-tight, --lh-snug, --lh-normal   // unitless line-heights

--space-3xs .. --space-4xl            // spacing scale, same formula

--container-pad        // 20 → 200   (Container horizontal padding)
--card-radius          // 8 → 8      (non-scaling, constant token — documented as intentionally static)
--card-h-short         // 320 → 444  (OldWay/Benefits/Services/UseCases card heights)

--bp-stack: 768px     // single stacking breakpoint, referenced in @media and in Tailwind arbitrary values if needed
```

### Stacking rule (one rule applied everywhere)

```text
At width >= --bp-stack   →   multi-column grid as in 1920px Figma, all values scale via clamp()
At width  < --bp-stack   →   grid-template-columns: 1fr (single column), all values still scale via clamp()
```

### Per-component transformation pattern

```text
BEFORE (example from OldWay):
  className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
  card: className="h-[444px] p-6"

AFTER:
  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[var(--space-sm)]"
  style={{ marginTop: "var(--space-xl)" }}
  card: style={{ height: "var(--card-h-short)", padding: "var(--space-md)" }}
        + fluid heading/body using var(--fs-xl), var(--fs-base)
```

This pattern is applied section by section in Units 3–8. No component logic changes — only className values and a few inline style props that reference CSS variables.

### Container strategy

```text
BEFORE: mx-auto w-full max-w-[120rem] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[200px]
AFTER:  mx-auto w-full px-[var(--container-pad)]    (no max-width cap)
```

## Implementation Units

- [ ] **Unit 1: Establish fluid design token foundation in `globals.css`**

**Goal:** Add the complete fluid typography and spacing token scale, container padding token, stacking breakpoint convention, and document the clamp formula so every subsequent unit has one source of truth.

**Requirements:** R1, R5

**Dependencies:** None. This is the root of the refactor; every other unit consumes its output.

**Files:**
- Modify: `app/globals.css`

**Approach:**
- Inside the existing `:root { ... }` block, add a dedicated fluid-tokens subsection with a comment header documenting the formula (`min @ 360vw → max @ 1920vw`, uncapped by default).
- Add typography tokens: `--fs-xs`, `--fs-sm`, `--fs-base`, `--fs-lg`, `--fs-xl`, `--fs-2xl`, `--fs-3xl`, `--fs-4xl`, `--fs-display`, `--fs-giant`. Each is a `clamp(minrem, calc(Apx + Bvw), maxrem)` with the upper bound deliberately set generously high (3× design max) rather than hard-capped, so 4K screens continue to scale.
- Add matching line-height tokens `--lh-tight` (1.0), `--lh-snug` (1.1), `--lh-normal` (1.3), `--lh-body` (1.5) as unitless numbers.
- Add spacing tokens: `--space-3xs` (2→4), `--space-2xs` (4→8), `--space-xs` (8→12), `--space-sm` (12→16), `--space-md` (16→24), `--space-lg` (24→40), `--space-xl` (40→64), `--space-2xl` (64→96), `--space-3xl` (96→160), `--space-4xl` (128→240).
- Add layout tokens: `--container-pad` (20 → 200), `--card-h-short` (320 → 444), `--card-h-tall` (360 → 612), `--bp-stack: 768px` as a constant (not a clamp).
- Extend `@theme inline { ... }` with the spacing and font-size tokens that are useful as Tailwind utilities (e.g., map `--text-fluid-base` to `--fs-base`) so Tailwind arbitrary values can reference them via shorthands where helpful.
- Keep the existing brand/color tokens and `--font-helvetica` untouched.
- Do not modify the body rule, the `html { overflow-y: scroll }` rule, or any testimonials CSS in this unit (Unit 7 owns the testimonials CSS).

**Patterns to follow:**
- Existing `:root` structure in `app/globals.css` with grouped comments per token family.
- Tailwind v4 `@theme inline` aliasing pattern already used for colors and `--font-sans`.

**Test scenarios:** Test expectation: none — this unit adds CSS variables and does not change any visible output on its own. Verification is that the build still compiles and no existing component regresses (since no component yet consumes the new tokens). A manual visual diff of the home page at 1440px before vs after this unit should show no change.

**Verification:**
- `npm run build` succeeds with no Tailwind / PostCSS errors.
- Inspecting `:root` in DevTools at 360px, 768px, 1280px, 1920px, and 3000px widths shows each new token computing to a sensible value (e.g., `--fs-base` ≈ 14px at 360px, ≈16px at 1920px, ≈21px at 3000px).
- `npm run lint` passes.

---

- [ ] **Unit 2: Refactor shared primitives (`Container`, `Button`, `SectionLabel`)**

**Goal:** Rework the three shared primitives so every page-level section automatically inherits fluid container padding, fluid button heights/padding, and fluid section-label typography. This is the highest-leverage change: most section-level size issues will resolve once these three components are fluid.

**Requirements:** R1, R5

**Dependencies:** Unit 1 (tokens must exist).

**Files:**
- Modify: `app/components/primitives/Container.tsx`
- Modify: `app/components/primitives/Button.tsx`
- Modify: `app/components/primitives/SectionLabel.tsx`

**Approach:**
- `Container.tsx`: replace `max-w-[120rem] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[200px]` with `mx-auto w-full px-[var(--container-pad)]`. Drop the `max-w` so the container scales with the viewport. Keep the `className` merge behavior and the `...rest` props spread exactly as they are.
- `Button.tsx`: change `variantClasses()` so each variant uses fluid tokens for height, min-width, horizontal padding, and font size. For example, `primary`: `h-[var(--btn-h)] min-w-[var(--btn-min-w)] px-[var(--btn-px)] text-[var(--fs-base)]` (these are new tokens added to Unit 1; if additional button-specific tokens are needed, add them here and update Unit 1's token set). Keep the exhaustive `switch` with the `never` default — the project's `.cursor/rules/typescript-exhaustive-switch.mdc` rule requires it.
- `SectionLabel.tsx`: replace the hard-coded `text-[20px] font-medium leading-[1.55]` with `text-[var(--fs-lg)] font-medium leading-[var(--lh-normal)]`.
- Audit `Navbar.tsx` for button-specific overrides that would collide with the new fluid button (the navbar sets `sm:px-[23px] sm:text-[14px]` on its Get Started button — those overrides remain but will be reconciled in Unit 3).

**Patterns to follow:**
- Keep all existing prop names and the `ComponentPropsWithoutRef` pattern on `Container`.
- Preserve the `as="a" | "button"` polymorphism in `Button`.

**Test scenarios:** Test expectation: none — visual refactor. Verification is visual parity at 1440px (should look unchanged) and fluid scaling above/below.

**Verification:**
- At 360px, 768px, 1280px, 1920px, 2560px, 3840px: container padding looks proportional (tiny margin on phone, generous margin on 4K), never zero, never overwhelming.
- Primary button on Hero scales in height and font size but remains legible.
- Section labels ("Benefits", "Customer Reviews", etc.) remain visually consistent with the rest of the body text scale.
- `npm run build` and `npm run lint` both pass.

---

- [ ] **Unit 3: Fluid refactor — `Hero` and `Navbar`**

**Goal:** Make the top-of-page (fixed navbar + full-viewport hero) fluid: nav link spacing, nav link font size, nav height, hero heading and body, hero CTA button, hero section height, and the bottom gradient band.

**Requirements:** R1, R2, R3

**Dependencies:** Units 1, 2.

**Files:**
- Modify: `app/components/Hero.tsx`
- Modify: `app/components/Navbar.tsx`

**Approach:**
- `Navbar.tsx`:
  - Replace fixed `h-20` with `h-[var(--nav-h)]` (new token in Unit 1: clamp 56→80).
  - Replace `text-sm lg:text-base xl:gap-10 lg:gap-8 gap-6` on the nav list with a fluid `gap-[var(--space-md)]` and `text-[var(--fs-base)]`.
  - Keep the `lg:flex` visibility toggle for the desktop nav and the mobile hamburger drawer — showing/hiding the whole nav is a legitimate layout switch, not a fluid-scale concern.
  - Replace `top-20` on the mobile drawer with `top-[var(--nav-h)]` so the drawer aligns with the navbar at any height.
  - Shrink the brand wordmark breakpoint jump (`text-lg md:text-2xl`) to a single fluid `text-[var(--fs-xl)]`.
  - Adjust Lenis `scrollTo` offset from `-80` to a value computed from the same `--nav-h` token. Since `scrollTo` is JS, read the computed pixel value with `getComputedStyle(document.documentElement).getPropertyValue("--nav-h")` in the callback. If parsing complexity is not worth it, keep `-80` as a visual approximation and note the trade-off inline.
- `Hero.tsx`:
  - Replace `h-[min(1035px,100svh)] min-h-[720px]` with `h-[min(var(--hero-h),100svh)] min-h-[var(--hero-min-h)]` (new tokens in Unit 1: `--hero-h` clamp 680→1035, `--hero-min-h` clamp 560→720).
  - Replace the heading's inline `text-[clamp(2.5rem,5vw,5rem)]` with `text-[var(--fs-display)]` — tuned in Unit 1 so its minimum matches "2.5rem at 360px" and maximum "5rem at 1920px".
  - Replace `mt-6 max-w-[738px] text-[20px] leading-[1.2]` on the lead paragraph with `mt-[var(--space-md)] max-w-[var(--hero-lead-w)] text-[var(--fs-lg)] leading-[var(--lh-snug)]`.
  - Replace `mt-8` on the button wrapper with `mt-[var(--space-lg)]`.
  - Replace the bottom gradient band's `h-[483px]` with `h-[var(--hero-gradient-h)]` (clamp 280→483).
  - Replace section padding `pb-16 pt-32 md:pb-24 lg:pb-[120px]` with `pt-[var(--hero-pt)] pb-[var(--hero-pb)]` (fluid tokens). Keep `justify-end` on the flex column.

**Patterns to follow:**
- Preserve the `<Image priority fill sizes="100vw" />` configuration (already responsive by Next.js Image rules).
- Preserve all ARIA attributes, `aria-label`s, and the mobile hamburger's `aria-expanded` behavior.

**Test scenarios:** Test expectation: none — visual refactor. Verification is viewport width screenshot review.

**Verification:**
- At 360px: single-column hero, heading fits within the viewport without horizontal scroll, navbar collapses to hamburger, drawer aligns under the navbar.
- At 768px: navbar still shows hamburger (lg breakpoint). Hero heading ~3.2rem.
- At 1440px: hero matches current design within a few pixels.
- At 1920px: hero matches current Figma design exactly.
- At 3840px: hero is proportionally ~2× larger; heading, paragraph, button all scale up; no letterboxing.
- `npm run build` and `npm run lint` pass.

---

- [ ] **Unit 4: Fluid refactor — `OldWay` and `WhatWeDo`**

**Goal:** Fluidize the two sections inside the rounded-light-panel wrapper: the 4-card "Old Way" grid and the split-column "What We Do" layout.

**Requirements:** R1, R2, R3

**Dependencies:** Units 1, 2.

**Files:**
- Modify: `app/components/OldWay.tsx`
- Modify: `app/components/WhatWeDo.tsx`

**Approach:**
- `OldWay.tsx`:
  - Replace the heading's `text-[clamp(2rem,4vw,3rem)] leading-[1.2]` with `text-[var(--fs-3xl)] leading-[var(--lh-snug)]` (tuned 28→48 in Unit 1).
  - Replace section padding `pb-16 pt-24 md:pb-24 md:pt-28` with fluid tokens.
  - Replace `mx-auto flex max-w-[1065px] flex-col items-center gap-4 text-center` — keep the flex+center+max-w behavior but use `gap-[var(--space-sm)]` and either keep the max-width or make it fluid (lean: keep `max-w-[1065px]` since it's there to limit *text line length*, which is a readability constraint independent of viewport).
  - Replace grid `grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4` with the standardized stacking pattern: `grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[var(--space-sm)]`.
  - Replace card `h-[444px] p-6` with `h-[var(--card-h-short)] p-[var(--space-md)]`.
  - Replace card title `text-2xl leading-7` with `text-[var(--fs-xl)] leading-[var(--lh-snug)]` and card body `text-base leading-5` with `text-[var(--fs-base)] leading-[var(--lh-body)]`.
  - Keep the inline SVG "x" icon as-is (it's already a vector).
- `WhatWeDo.tsx`:
  - Simplify the current `xl:pl-[200px]` + `xl:grid-cols-[615px_12px_minmax(0,1fr)]` custom grid. The intent (text on left, image on right, flush to the container's right edge at 1920) can be expressed fluidly with a two-column grid that stacks below the stacking breakpoint: `grid-cols-1 md:grid-cols-[minmax(0,var(--ww-text-w))_minmax(0,1fr)] gap-[var(--space-xl)]` where `--ww-text-w` is a clamp 360→615.
  - Drop the `max-w-[2000px]` wrapper and the `xl:pl-[200px]` — replace with a plain `<Container>` (primitive already has fluid padding).
  - Replace heading `text-[32px] sm:text-[40px] lg:text-[48px] lg:leading-[52px]` with `text-[var(--fs-3xl)] leading-[var(--lh-snug)]`.
  - Replace body `text-[16px] leading-5` with `text-[var(--fs-base)] leading-[var(--lh-body)]`.
  - Replace the right-column `aspect-[1093/509] max-w-[1093px]` wrapper with `aspect-[1093/509] w-full` (no cap) — the image will naturally fit the grid column.
  - Replace `gap-4 xl:h-[509px]` with fluid gap; remove the fixed `h-[509px]` (let the image's aspect-ratio drive height at any width).

**Patterns to follow:**
- Keep Next/Image `fill` + `sizes` exactly as-is; only the wrapper changes.
- Keep `data-animate="heading"` and `data-animate="fade"` attributes for the GSAP animation provider.

**Test scenarios:** Test expectation: none — visual refactor.

**Verification:**
- At 360px: OldWay cards stack 1-column; WhatWeDo text above image, both full width.
- At 768px: OldWay cards in 2-column; WhatWeDo text/image side by side.
- At 1920px: OldWay in 4 cols with cards matching current Figma height; WhatWeDo layout matches current Figma (text left, Sherpa drone image right-aligned to container).
- At 3840px: everything proportionally larger, image remains flush-right of the container, nothing letterboxed.

---

- [ ] **Unit 5: Fluid refactor — `Services`, `Benefits`, `VideoSpotlight`**

**Goal:** Fluidize the three light-band sections that sit between `WhatWeDo` and `UseCases`: the Swiper-driven services carousel, the two-row benefits grid, and the video spotlight.

**Requirements:** R1, R2, R3

**Dependencies:** Units 1, 2.

**Files:**
- Modify: `app/components/Services.tsx`
- Modify: `app/components/Benefits.tsx`
- Modify: `app/components/VideoSpotlight.tsx`

**Approach:**
- `Services.tsx`:
  - Move the JS constant `CARD_W = 368` out. Add a CSS variable `--svc-card-w` in Unit 1's token set (clamp 260→368). In the component, use `style={{ width: "var(--svc-card-w)" }}` on the `SwiperSlide` and `w-[var(--svc-card-w)]` on the inner `<article>`. Swiper reads slide widths from the DOM, so a CSS-driven width works and resizes automatically.
  - Replace `GAP = 16` with a CSS variable `--svc-gap` (clamp 8→16) and pass it via `spaceBetween={"var(--svc-gap)" as unknown as number}` — but since Swiper's `spaceBetween` accepts only numbers, either read the computed pixel value in a small `useEffect` after mount and call `swiperRef.current.update()`, OR keep `spaceBetween={16}` and accept that gap doesn't scale. Chosen: use a tiny `useEffect` that reads the computed value from `getComputedStyle(document.documentElement)` once, passes it to Swiper, and re-applies on window resize with a resize observer. This is the smallest viable amount of JS; alternative (pure-CSS) is recorded as a deferred implementation question.
  - Replace the outer wrapper `max-w-[2000px] px-6 md:px-12 xl:px-[200px]` with a plain `<Container>`.
  - Replace heading `text-[clamp(2.5rem,10vw,10.375rem)] xl:text-[166px]` with `text-[var(--fs-giant)]` (tuned 40→166 in Unit 1).
  - Replace card `h-[444px] w-[368px] grid-rows-[298px_minmax(0,1fr)_5px]` with `h-[var(--card-h-short)] w-[var(--svc-card-w)] grid-rows-[var(--svc-card-img-h)_minmax(0,1fr)_var(--space-3xs)]` — add tokens `--svc-card-img-h` (clamp 220→298) in Unit 1.
  - Chevron buttons: replace `size-10` with `size-[var(--icon-btn)]` (clamp 32→40) and keep the SVG as-is.
  - Replace `pb-24 pt-8 md:pb-32` with fluid padding tokens.
- `Benefits.tsx`:
  - Replace heading `text-[clamp(2rem,3.5vw,3rem)]` with `text-[var(--fs-3xl)]`.
  - Replace intro paragraph `text-base leading-5` with fluid tokens.
  - Row 1 grid: `grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4` → `grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[var(--space-sm)]` (standardize stacking to `md`; widen to `xl` for the 4-col version to match Figma).
  - Row 2 grid: `grid-cols-1 gap-4 lg:grid-cols-12` → `grid-cols-1 md:grid-cols-3 xl:grid-cols-12 gap-[var(--space-sm)]` with `lg:col-span-4` kept on each wide tile.
  - `BenefitTile`: replace `min-h-[195px] p-7 mb-16` with fluid tokens; replace heading and body with fluid font tokens.
  - Replace section padding `py-16 md:py-24` with `py-[var(--section-py)]` (a single fluid token for section vertical rhythm defined in Unit 1; `--section-py` clamp 48→96).
- `VideoSpotlight.tsx`:
  - Keep the `aspect-[1520/821]` — it's already fluid.
  - Replace `size-[84px]` on the play button with `size-[var(--video-play-btn)]` (clamp 56→84).
  - Replace section padding with `--section-py`.
  - Play-icon SVG stays unchanged.

**Patterns to follow:**
- Preserve the `services-swiper` class and the existing `app/globals.css` `.services-swiper { overflow: visible }` rules unchanged.
- Preserve Swiper config (`slidesPerView="auto"`, `grabCursor`, `speed`, `resistanceRatio`).

**Test scenarios:** Test expectation: none — visual refactor. The one piece of new JS (resize observer for Swiper gap) is simple enough to manually verify.

**Verification:**
- At 360px: Services cards narrower but still scrollable in Swiper; Benefits stacks to 1 column; VideoSpotlight fills width.
- At 768px: Services cards wider, Benefits in 2-col for row 1 and stacked-to-3 or 1 for row 2 depending on chosen stacking tier.
- At 1920px: identical to current Figma design.
- At 3840px: Services giant heading and cards scale up proportionally; Swiper gap visibly larger.

---

- [ ] **Unit 6: Fluid refactor — `UseCases` and `Testimonials` (component + CSS)**

**Goal:** Fluidize the dark-band "Use Cases" grid and the testimonials carousel, including a full rewrite of the testimonials CSS block in `app/globals.css` to eliminate the fixed pixel widths and the `@media (max-width: 1279px)` override.

**Requirements:** R1, R2, R3, R5

**Dependencies:** Units 1, 2.

**Files:**
- Modify: `app/components/UseCases.tsx`
- Modify: `app/components/Testimonials.tsx`
- Modify: `app/globals.css` (testimonials block, lines ~100–303)

**Approach:**
- `UseCases.tsx`:
  - Replace heading `text-[clamp(2.5rem,6vw,6.5rem)]` with `text-[var(--fs-4xl)]` (tuned 36→104).
  - Replace description `text-base leading-5` with fluid tokens.
  - Grid `grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4` → `grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[var(--space-sm)]` (standardize stacking).
  - Card `h-[444px]` → `h-[var(--card-h-short)]`.
  - Card title/body font tokens.
  - Section padding → `--section-py`.
- `Testimonials.tsx`:
  - Replace heading `text-[clamp(1.875rem,4.2vw,3rem)] lg:text-[48px] lg:leading-[56px]` with `text-[var(--fs-3xl)] leading-[var(--lh-snug)]`.
  - Remove the `SectionLabel`'s inline override of `text-[20px]` — the primitive now handles sizing fluidly (Unit 2).
  - The carousel container `mt-12 py-6 md:py-8` → fluid tokens.
- `app/globals.css` testimonials block (core of this unit):
  - Remove `.testimonials-embla__slide { flex: 0 0 min(92vw, 1037px); }` and replace with `flex: 0 0 var(--testimonial-slide-w);` where `--testimonial-slide-w` is `clamp(320px, 92vw, 1100px)` (note: above 1920, `92vw` naturally grows, satisfying R2 — leave the upper cap high or omit it).
  - Remove the fixed `width: min(100%, 854px); height: 504px;` on `.testimonial-card`. Replace with `width: 100%; max-width: var(--testimonial-card-max-w); min-height: var(--testimonial-card-min-h);` (tokens: 400→854 width, 360→504 height).
  - Remove the fixed `width: min(100%, 1037px); height: 612px;` on `[data-active="true"]`. Replace with `max-width: var(--testimonial-card-active-max-w); min-height: var(--testimonial-card-active-min-h);` (500→1037, 440→612).
  - Replace the absolutely-positioned `.testimonial-card-content { left: 25.53px; right: 25.53px; bottom: 26px; gap: 14.82px; }` with fluid tokens — or convert to `position: static; padding: var(--space-md); gap: var(--space-sm);` which is what the media query does anyway. Chosen: use static positioning at all widths and rely on flex layout + padding, collapsing the two branches into one.
  - Replace `.testimonial-quote { font-size: 26.35px; line-height: 29.65px; }` and the `[data-active]` overrides with `.testimonial-quote { font-size: var(--fs-2xl); line-height: var(--lh-snug); }` and a small bump on active: `[data-active="true"] .testimonial-quote { font-size: var(--fs-2xl-active); }` (new token, clamp 26→32).
  - Do the same for `.testimonial-name`, `.testimonial-role`, `.testimonial-avatar`.
  - **Remove the entire `@media (max-width: 1279px) { ... }` block.** All the values it re-declares become the defaults via clamp; the media query is no longer needed.
  - Keep the `@media (prefers-reduced-motion: reduce)` block untouched.

**Patterns to follow:**
- Keep the `cubic-bezier(0.33, 1, 0.68, 1)` transition easing for the active-slide resize animation.
- Keep the Embla `role="group"` / `aria-label` / keyboard nav behavior in the component.

**Test scenarios:** Test expectation: none — visual refactor. The testimonials CSS rewrite is the riskiest change; verify active/inactive card transitions still animate smoothly at 360, 768, 1280, 1920, and 3000px.

**Verification:**
- At 360px: UseCases stacked 1-col; testimonial slides show one card at a time with fluid padding; no horizontal overflow.
- At 768px: UseCases 2-col; testimonial cards wider.
- At 1280px: testimonials look like pre-refactor (active card ~1037px wide). Confirms the removed media-query branch is replaced cleanly.
- At 1920px: matches Figma.
- At 3840px: testimonial active card scales up to ~2× width without breaking.
- Active-slide resize transition still animates (width + height + font-size together).

---

- [ ] **Unit 7: Fluid refactor — `FaqFooterFigma` (FAQ + contact form + footer overlap)**

**Goal:** Rework the most complex section on the site — the FAQ accordion, the overlapping contact form card, the "next-gen" headline + drone image, and the cityscape footer band with its stair-step negative-margin overlap — so every value is fluid and the duplicate headline for `lg:block` vs `lg:hidden` collapses into a single declaration.

**Requirements:** R1, R2, R3

**Dependencies:** Units 1, 2. Should run after Units 3–6 are visually verified so the full site below this section is known good.

**Files:**
- Modify: `app/components/FaqFooterFigma.tsx`

**Approach:**
- Outer FAQ padding `pt-16 pb-24 md:pt-24 md:pb-32 xl:pb-40 xl:pt-[174px]` → fluid tokens `pt-[var(--faq-pt)] pb-[var(--faq-pb)]` with `--faq-pt` clamp 56→174, `--faq-pb` clamp 96→256.
- FAQ grid `grid-cols-1 gap-12 lg:gap-16 xl:grid-cols-12 xl:gap-8` → `grid-cols-1 md:grid-cols-12 gap-[var(--space-lg)]` — standardize stacking to `md`.
- FAQ heading: replace the complex `xl:text-[6.5985rem] xl:leading-[6.837rem] text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95]` with `text-[var(--fs-display)] leading-[var(--lh-tight)]`.
- FAQ item title `text-2xl font-medium leading-[56px]` → `text-[var(--fs-xl)] leading-[var(--lh-snug)]`. Important: the current `leading-[56px]` is too tall at small font sizes; fluid line-height fixes this automatically.
- FAQ answer body → fluid font token.
- Contact form card:
  - Outer card padding `p-9 lg:pt-11` → `p-[var(--form-p)]` (clamp 24→36).
  - Form gaps `mt-9 gap-5` → fluid.
  - Input label `px-4 py-5` → fluid.
  - Button `h-[52px]` → `h-[var(--btn-h-lg)]` (new token, clamp 44→52).
- "next-gen of power washing" headline: **collapse the two duplicate `<h2>` elements into one.** The reason they exist is that the copy breaks differently below vs above `lg`. With a single fluid heading using `text-[var(--fs-display)]`, `[overflow-wrap:anywhere]`, and explicit `<br>` only inside the 2xl layout via a utility class, the duplication is unnecessary. Implementation: use one `<h2>`, put the primary/next-gen span on its own line at all widths, and let flex/grid order handle the small-screen placement (headline above the drone image, which is already the behavior).
- Drone image wrapper `h-[min(72vw,300px)] sm:mx-0 sm:h-[min(68vw,340px)] md:h-[360px] md:mt-3 2xl:z-20 2xl:mt-0 2xl:h-[457px] 2xl:w-[811px] 2xl:-mt-8 2xl:-ml-[70px] 2xl:translate-y-4` — replace with a fluid `h-[var(--drone-h)]` (clamp 240→457) and a `2xl:w-[var(--drone-w-2xl)]` where `--drone-w-2xl` clamp 640→811. The `-ml-[70px]` and `translate-y-4` at 2xl become fluid tokens too (`--drone-offset-x` clamp 0→70, `--drone-offset-y` clamp 0→16).
- Footer panel overlap `-mt-24 md:-mt-32 lg:max-2xl:-mt-72 2xl:-mt-[428px]` — replace with a fluid `mt-[var(--footer-overlap)]` (a negative clamp: clamp(-428px, linear, -96px), anchored so the visual overlap is preserved). This is the single trickiest value in the refactor; a small visual verification at 768, 1024, 1280, 1920, and 3000px is required.
- Footer cityscape image wrapper — unchanged (already uses object-cover + fluid height via parent).
- Footer content grid `grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8` → `grid-cols-1 md:grid-cols-12 gap-[var(--space-lg)]`.
- Footer links grid `mt-[82px] grid-cols-2 gap-x-[28px] gap-y-4 lg:grid-cols-[188px_188px]` → fluid gaps, stack at `md`, column widths fluid.

**Patterns to follow:**
- Preserve every `aria-label`, `aria-hidden`, `aria-expanded`, and the Lenis `scrollToHash` callback wiring.
- Preserve the MCP asset URLs (`FIGMA.iconPlus`, `FIGMA.iconMinus`, `FIGMA.selectChevron`) — the plan explicitly does not change imagery.
- Preserve the `<details>` / `<summary>` accordion behavior including `open={index === 0}`.

**Test scenarios:** Test expectation: none — visual refactor. Extra visual verification required at 768, 1024, 1280 because this section had the most breakpoint-dependent overlap math.

**Verification:**
- At 360px: FAQ heading on top, questions stacked below, contact form card full width, drone headline + image stacked beneath, footer panel overlaps cleanly without exposing a gap band.
- At 768px: form card and text side-by-side or still stacked depending on grid choice (decide during implementation; either is acceptable if visual).
- At 1280px: matches pre-refactor visual.
- At 1920px: matches Figma exactly.
- At 3840px: everything proportionally larger; contact form card does not become absurdly large (the 2× soft cap on form padding prevents it); drone image still aligns to the headline.
- The `-mt` overlap of the footer panel scales smoothly across widths — no sudden jump between breakpoints.

---

- [ ] **Unit 8: Cross-site audit, dead-code removal, and final verification**

**Goal:** Close out the refactor: remove the unused `app/components/FAQ.tsx`, sweep the codebase for any remaining fixed-pixel values that escaped earlier units, and verify the full site at six reference widths.

**Requirements:** R1, R4, R5

**Dependencies:** Units 1–7.

**Files:**
- Delete: `app/components/FAQ.tsx`
- Modify (if audit finds residuals): any of the section files already touched.

**Approach:**
- Delete `app/components/FAQ.tsx` (per Key Technical Decisions — it is not imported by `app/page.tsx` and the live FAQ lives in `app/components/FaqFooterFigma.tsx`). Confirm via grep that no other file imports it before deleting.
- Grep the codebase for residual fixed pixel patterns that should have become fluid:
  - `text-[\[][0-9]+px` (hard pixel font sizes)
  - `h-\[[0-9]{3,}px\]`, `w-\[[0-9]{3,}px\]` (hard pixel dimensions ≥100px)
  - `(gap|mt|mb|p[xy]?|m[xy]?)-\d+` on section-level elements that should use fluid tokens
  - remaining `sm:`, `lg:`, `xl:`, `2xl:` prefixes that encode **sizing** (not layout stacking) — layout prefixes are fine, sizing prefixes should have become fluid tokens.
- For each hit, decide case-by-case whether to leave it (legitimate: borders, icon strokes, SVG intrinsic sizes, border-radius under 12px, aspect-ratio ratios) or fluidize it.
- Run the full verification matrix described in the Verification section of every prior unit combined into one pass.
- Run `npm run build`, `npm run lint`, and a manual `npm run dev` smoke test.

**Patterns to follow:**
- When in doubt between fluidizing and leaving a value fixed, prefer leaving values ≤8px fixed (hairlines, icon strokes, button gaps) and fluidizing everything ≥12px.

**Test scenarios:** Test expectation: none — this unit is an audit + cleanup. Verification is the global visual matrix below.

**Verification:**
- Dev server check at **360px, 600px, 768px, 1024px, 1440px, 1920px, 2560px, 3840px**:
  - At 360/600: every section is a single stacked column, no horizontal scrollbar, legible text, tap targets comfortable.
  - At 768: stacking breakpoint just crossed — grids show their multi-column form, layout has not snapped, typography continues to scale.
  - At 1024/1440: site looks like the current desktop visual, with slightly fluid interpolation between values.
  - At 1920: pixel-identical to the Figma design (within 1–2px tolerance).
  - At 2560/3840: site has grown proportionally with no letterboxing, no container hard cap, typography up-scaled without wrapping awkwardly.
- `npm run build` succeeds.
- `npm run lint` passes.
- No import of the deleted `FAQ.tsx` remains.

## System-Wide Impact

- **Interaction graph:** Lenis `scrollTo` in `Navbar.tsx` and `FaqFooterFigma.tsx` uses a hard-coded `offset: -80`. Unit 3 addresses the Navbar variant; Unit 7 should mirror the same decision so the contact-link offset matches the (now-fluid) navbar height. If the simpler "keep -80 as an approximation" option is taken, the slight misalignment on very small or very large screens is the known trade-off.
- **Error propagation:** None — this is a visual-only refactor. No new throw paths, no new fetch calls, no changes to form submit handler (still `preventDefault`).
- **State lifecycle risks:** Unit 5 introduces a small `useEffect` + resize observer in `Services.tsx` to pass the fluid gap value to Swiper. Must clean up the observer on unmount (standard React pattern). Must not run during SSR (guard on `typeof window !== "undefined"` or rely on the existing `"use client"` directive — which is already set on `Services.tsx`).
- **API surface parity:** No props change. `Container`, `Button`, `SectionLabel` keep identical public signatures — only internal className strings change.
- **Integration coverage:** GSAP animation targets (`data-animate="heading"`, `data-animate="fade"`, `data-animate="fade-stagger"`) are preserved on every element that currently has them. Swiper (`Services`) and Embla (`Testimonials`) are tested after Units 5 and 6 respectively to confirm carousel behavior is unchanged.
- **Unchanged invariants:**
  - All copy (headings, body, form labels, FAQ Q&A, footer links) is preserved verbatim.
  - All images and image paths under `public/images/` are preserved.
  - All section IDs (`#home`, `#about`, `#solutions`, `#pricing`, `#contact`, `#faq-footer-figma`) are preserved so navbar anchors keep working.
  - All `aria-*` attributes, roles, and keyboard handlers are preserved.
  - GSAP animation provider (`app/providers/AnimationProvider.tsx`) and Lenis setup (`app/lib/lenis-setup.ts`) are not modified.
  - Tailwind v4 CSS-only config pattern (`@import "tailwindcss"` + `@theme inline`) is preserved; no Tailwind config file is introduced.

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| Removing `Container`'s `max-w-[120rem]` could cause unintended horizontal stretching of text-heavy sections on 4K monitors. | Per-section headings and paragraphs keep their own `max-w-*` caps (e.g. OldWay `max-w-[1065px]`, WhatWeDo `max-w-[603px]`) which are *content* caps, not container caps. Verify line-lengths stay readable at 3840px during Unit 8. |
| The fluid clamp formula at the extreme top end (viewport > 2×1920) could make headings comically large (Services "Our Services" hits ~166px at 1920; uncapped that becomes ~332px at 3840). | Add a generous but finite upper bound (`max` arg of `clamp`) only on `--fs-giant` and `--fs-display`; other tokens stay uncapped. Decided during Unit 1 tuning. |
| Testimonials CSS rewrite could break the active-slide resize animation (the easing is load-bearing for the section's feel). | Preserve all `transition:` declarations and the `cubic-bezier(0.33, 1, 0.68, 1)` easing. Verify transitions at 1280px (where the old media query kicked in — this is the most regression-prone viewport). |
| `FaqFooterFigma`'s footer overlap negative margin is sensitive; bad fluid math creates a visible gap or a double-overlap. | Unit 7 calls this out explicitly and requires verification at 768/1024/1280/1920/3000px. If a single clamp cannot cover all points smoothly, acceptable fallback is two fluid clamps separated by one media query (still fewer than the current four-tier stair step). |
| Swiper gap (`spaceBetween` prop) does not accept a CSS variable. | Unit 5 introduces a small, client-only `useEffect` + resize observer to read the computed value. Documented in-file. |
| Hydration mismatch from viewport-dependent rendering. | None of the proposed changes introduce a `useEffect` that renders viewport-dependent DOM before hydration; all viewport-dependent values live in CSS. The only new `useEffect` (Services resize observer) only changes a Swiper prop after mount, not the server-rendered markup. |
| GSAP animations may need their triggers re-verified after fluid layout changes. | The animation provider targets `[data-animate]` attributes by selector, not by element size or position. Preserving those attributes on every element that has them (Unit 3–7 all call this out) keeps the animations functional. Final sweep in Unit 8. |
| User may prefer a different stacking breakpoint than `md` (768px). | The stacking breakpoint is a single CSS variable (`--bp-stack`) and a single Tailwind prefix (`md:`) everywhere in the refactored code. Changing it later is a mechanical find-and-replace, not a re-architecture. |

## Documentation / Operational Notes

- Add a short comment block at the top of the new `:root` fluid-tokens section in `app/globals.css` documenting:
  - The viewport anchors (360 min, 1920 design, uncapped max).
  - The clamp formula (`slope = (maxPx - minPx) / (maxVw - minVw)`, `vwTerm = slope * 100`, `pxTerm = minPx - slope * minVw`).
  - The stacking breakpoint convention (`md` / 768px / `--bp-stack`).
- Update `README.md` with a single short paragraph under "Development" noting that the site uses fluid tokens and that new sections should consume them rather than hard-coding pixel values.
- No changes needed to `vercel.json`, `next.config.ts`, or any deploy/hosting file.
- No monitoring or feature-flag considerations — this refactor ships as one cohesive change.

## Sources & References

- Related code (refactor targets):
  - `app/globals.css`
  - `app/components/primitives/Container.tsx`
  - `app/components/primitives/Button.tsx`
  - `app/components/primitives/SectionLabel.tsx`
  - `app/components/Navbar.tsx`
  - `app/components/Hero.tsx`
  - `app/components/OldWay.tsx`
  - `app/components/WhatWeDo.tsx`
  - `app/components/Services.tsx`
  - `app/components/Benefits.tsx`
  - `app/components/VideoSpotlight.tsx`
  - `app/components/UseCases.tsx`
  - `app/components/Testimonials.tsx`
  - `app/components/FaqFooterFigma.tsx`
  - `app/components/FAQ.tsx` (deleted in Unit 8)
- Related prior plans:
  - `docs/plans/2026-04-16-003-fix-figma-asset-fidelity-plan.md`
  - `docs/plans/2026-04-16-004-feat-nuclear-figma-rebuild-plan.md`
- External docs:
  - Utopia fluid type & space calculator — utopia.fyi
  - MDN — `clamp()`, `min()`, `max()` CSS functions
  - Tailwind CSS v4 — `@theme inline` and CSS-first configuration

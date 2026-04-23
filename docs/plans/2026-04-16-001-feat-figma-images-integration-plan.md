---
title: "feat: Integrate Figma design images into Skywashers sections"
type: feat
status: superseded
date: 2026-04-16
superseded_by: docs/plans/2026-04-16-004-feat-nuclear-figma-rebuild-plan.md
---

# feat: Integrate Figma design images into Skywashers sections

## Overview

The Skywashers landing page currently uses CSS gradient placeholders in place of the real imagery defined in the Figma design (https://www.figma.com/design/I8KBqDqBJcaeKNstvJQcDr/Untitled?node-id=1-3). All production image assets have already been downloaded from Figma into `public/images/`. This plan wires those assets into the existing section components so the live page matches the Figma design.

## Problem Frame

The visual design reviewed in Figma shows five photographic image surfaces: a hero drone-cleaning-building background, a What-We-Do sky backdrop with a foreground drone cutout, a Services card photo, a Use Cases background, and a ContactCTA backdrop + foreground drone. Today those are approximated with CSS gradients, which leaves the page off-brand and visually flat compared to the design.

## Requirements Trace

- R1. Replace the Hero gradient placeholder with the Figma hero image (drone cleaning an office building).
- R2. Replace the WhatWeDo right-side gradient with the Figma sky background + drone-cutout foreground composition.
- R3. Replace Services card gradient tints with the Figma service photo (shared card image).
- R4. Replace the UseCases gradient container background with the Figma sherpa drone close-up.
- R5. Replace the ContactCTA gradient backdrop with the Figma cityscape image and add the foreground drone cutout.
- R6. All images must use Next.js `<Image>` for optimized delivery.
- R7. Visual fidelity: image framing, cropping, and overlay opacity should match the Figma reference.

## Scope Boundaries

- Only image integration. No layout/typography changes outside what's needed to host an image.
- No new components created.
- No asset pipeline changes (images live in `public/images/`).
- No changes to copy, buttons, or form fields.

### Deferred to Separate Tasks

- Hero video (Figma uses a video asset — `20240910-vid-sherpa-cleaning-office-test-site_V1`). Using the still hero image `image 17` as a nearby substitute is acceptable for now; a separate task can swap in the video.
- Testimonial avatar images (Figma uses placeholder ellipses).
- Icon assets in Benefits / OldWay sections.

## Context & Research

### Relevant Code and Patterns

- `app/components/Hero.tsx` — current background is a linear gradient on an absolute-positioned div.
- `app/components/WhatWeDo.tsx` — right column is a gradient-filled rounded container.
- `app/components/Services.tsx` — each card renders a 298px-tall div with a `service.tint`-based linear gradient.
- `app/components/UseCases.tsx` — big rounded container with radial-gradient background.
- `app/components/ContactCTA.tsx` — `absolute inset-0` gradient backdrop beneath the form/footer.
- `next.config.ts` — default Next.js config; `next/image` works out of the box for `/public` assets.
- Image assets saved by Figma MCP to `public/images/` (hashed filenames from Figma).

### Figma Asset Mapping (downloaded)

| Figma Node | Purpose | Local file |
|---|---|---|
| 1:73 `20250317-img-sherpa-1.5-transparent 1` | Drone cutout (WhatWeDo foreground, ContactCTA foreground) | `public/images/aa8657e43a9f327750effcfebb21c0ab101bd0ea.png` |
| 1:72 `shutterstock_2623295423 1` | Sky/clouds backdrop (WhatWeDo) | `public/images/dc6c4479b28fe69066f3a4f347eb5c5e28e22f18.png` |
| 1:125 `20230713-img-sherpa1 1` | Sherpa drone close-up (UseCases bg) | `public/images/014ca2dc7a4525cfb7344ee1cc9a4ad4ca81d4d9.png` |
| 1:87 `20250519-img-felix-org-sherpa-demo-site-05720 1` | Service card photo | `public/images/0c4c5712b09587e8f0835bf48ea4b6be92cc81ca.png` |
| 1:88 `image 16` | Service card photo variant (with white gradient) | `public/images/7570d17716e7a611289eef1bb223d5b4f4975b6e.png` |
| 1:257 `image 20` | ContactCTA cityscape backdrop | `public/images/322bbc7e59f46b550930d86855f958bb1cb90b49.png` |
| 1:282 `image 17` | ContactCTA lighter cityscape variant / Hero fallback | `public/images/afd400eff8d75de2ba2be899589465b0618ae6e2.png` |

### Institutional Learnings

- None relevant in `docs/solutions/` (directory does not exist in this project).

## Key Technical Decisions

- **Use `next/image` with `fill` + `object-cover`.** It handles responsive sizing and optimization. Use `priority` for the hero image only.
- **Rename the hashed Figma files to semantic names.** Easier to audit, clearer diffs, and avoids leaking Figma internals into the repo. New names: `hero-bg.png`, `sky-bg.png`, `drone-cutout.png`, `service-card.png`, `service-card-faded.png`, `usecases-bg.png`, `cityscape-bg.png`, `cityscape-light.png`.
- **Keep existing gradient overlays as a tinting layer on top of the image** where the design shows a dark tint (Hero, UseCases, ContactCTA). This preserves text legibility.
- **Preserve existing section layout/sizing.** Only swap the background layer; do not touch spacing or typography.

## Open Questions

### Resolved During Planning

- "Do we have the real images?" — Yes, downloaded to `public/images/`.
- "Hero: video or image?" — Figma uses a video node; using the still hero image for now and deferring video swap.

### Deferred to Implementation

- Exact crop/focal point of each image after rendering — may need a small `object-position` tweak per section.
- Whether the service card image should be shared across all 5 cards or unique per service. Plan uses the single shared image (matches Figma).

## Implementation Units

- [ ] **Unit 1: Rename Figma image hashes to semantic filenames**

**Goal:** Give each image asset a human-readable filename inside `public/images/`.

**Requirements:** R1–R5

**Dependencies:** None

**Files:**
- Rename: `public/images/aa8657e43a9f327750effcfebb21c0ab101bd0ea.png` → `public/images/drone-cutout.png`
- Rename: `public/images/dc6c4479b28fe69066f3a4f347eb5c5e28e22f18.png` → `public/images/sky-bg.png`
- Rename: `public/images/014ca2dc7a4525cfb7344ee1cc9a4ad4ca81d4d9.png` → `public/images/usecases-bg.png`
- Rename: `public/images/0c4c5712b09587e8f0835bf48ea4b6be92cc81ca.png` → `public/images/service-card.png`
- Rename: `public/images/7570d17716e7a611289eef1bb223d5b4f4975b6e.png` → `public/images/service-card-faded.png`
- Rename: `public/images/322bbc7e59f46b550930d86855f958bb1cb90b49.png` → `public/images/cityscape-bg.png`
- Rename: `public/images/afd400eff8d75de2ba2be899589465b0618ae6e2.png` → `public/images/cityscape-light.png`
- Also copy `cityscape-light.png` → `public/images/hero-bg.png` to use as the hero still (or alias via component prop).

**Approach:**
- Use `git mv` or shell `mv` to keep the file contents identical.
- Other unused hashed images can remain untouched (not in scope for this plan).

**Patterns to follow:**
- Kebab-case filenames, lowercase, descriptive.

**Test scenarios:**
- Test expectation: none — file rename is a scaffolding-only change with no runtime behavior.

**Verification:**
- `ls public/images` shows the eight semantic filenames.

- [ ] **Unit 2: Hero background image**

**Goal:** Replace the Hero gradient with the hero background image, preserving the dark overlay + copy legibility.

**Requirements:** R1, R6, R7

**Dependencies:** Unit 1

**Files:**
- Modify: `app/components/Hero.tsx`

**Approach:**
- Replace the gradient `div` with a `next/image` using `fill`, `priority`, `sizes="100vw"`, `alt` describing drone cleaning, and `className="object-cover"`.
- Keep the existing `bg-black/30` overlay for contrast.
- Use `hero-bg.png`.

**Patterns to follow:**
- Existing `absolute inset-0` layering pattern in `Hero.tsx`.
- Next.js `<Image>` docs for `fill` layout.

**Test scenarios:**
- Happy path: `Hero` renders, `<img>` (rendered by next/image) with `src` containing `hero-bg` is present and visible on viewport load.
- Edge case: overlay still renders on top of image (z-order preserved).

**Verification:**
- Screenshot of `/` shows drone/building image behind the "Clean Smarter. Safer. Higher." heading with dark tint.

- [ ] **Unit 3: WhatWeDo sky + drone composition**

**Goal:** Replace the right-column gradient with the sky background + foreground drone cutout.

**Requirements:** R2, R6, R7

**Dependencies:** Unit 1

**Files:**
- Modify: `app/components/WhatWeDo.tsx`

**Approach:**
- Inside the existing 509px rounded container, render two stacked `next/image` elements: `sky-bg.png` with `fill object-cover` underneath, and `drone-cutout.png` with `fill object-contain` on top (matching Figma, drone slightly oversized).
- Remove the gradient/radial backgrounds.

**Patterns to follow:**
- Stacked image pattern mirrors Figma's `shutterstock` + `sherpa-1.5-transparent` layering.

**Test scenarios:**
- Happy path: both images render inside the rounded container; drone sits visually in front of sky.
- Edge case: container retains `rounded-[24px] overflow-hidden`; images clipped to corners.

**Verification:**
- Visual comparison to Figma node 1:68 — sky backdrop visible, drone in foreground.

- [ ] **Unit 4: Services card photo**

**Goal:** Replace each service card's gradient tint with the shared service-card photo.

**Requirements:** R3, R6, R7

**Dependencies:** Unit 1

**Files:**
- Modify: `app/components/Services.tsx`

**Approach:**
- Remove the `tint` field from the `services` array (or ignore it).
- In the card, replace the gradient div with a 298px-tall div containing a `next/image` (fill, object-cover) pointing at `service-card.png`.
- Preserve the rounded top corners via the card's `rounded-2xl overflow-hidden`.

**Patterns to follow:**
- Card structure unchanged; only the top image region is swapped.

**Test scenarios:**
- Happy path: all 5 service cards render the same service image above their text.
- Edge case: card border radius clips the image; horizontal scroll still works.

**Verification:**
- All 5 service cards show a consistent photograph at the top per Figma.

- [ ] **Unit 5: UseCases background image**

**Goal:** Replace the dark radial-gradient container with the Sherpa drone close-up image.

**Requirements:** R4, R6, R7

**Dependencies:** Unit 1

**Files:**
- Modify: `app/components/UseCases.tsx`

**Approach:**
- Replace the container's gradient background with a `next/image` (fill, object-cover) pointing at `usecases-bg.png`, positioned absolutely behind the 4 cards.
- Keep the dark-gradient overlay (or swap to `bg-black/40`) so the four glass cards remain legible on top.
- Preserve existing card layout.

**Patterns to follow:**
- Absolute-positioned image + overlay + content layering, same pattern as Hero.

**Test scenarios:**
- Happy path: 4 Use Case cards render over the Sherpa image background.
- Edge case: image clipped to `rounded-[32px]`; cards remain legible (overlay dark enough).

**Verification:**
- Visual match of node 1:121 — drone image visible behind "Use Cases" cards.

- [ ] **Unit 6: ContactCTA cityscape backdrop + foreground drone**

**Goal:** Replace the ContactCTA gradient backdrop with the cityscape image and overlay the drone cutout, matching Figma's composition.

**Requirements:** R5, R6, R7

**Dependencies:** Unit 1

**Files:**
- Modify: `app/components/ContactCTA.tsx`

**Approach:**
- Replace the radial-gradient backdrop with a `next/image` (fill, object-cover) at `cityscape-bg.png`.
- Layer a subtle top-to-bottom black gradient via a sibling div to match Figma's `from-[rgba(0,0,0,0)] to-[49.558%] to-black` treatment so form/footer remain legible.
- Add a second `next/image` for `drone-cutout.png` positioned left of the form (matches Figma `Group 13964` at left ~200px, size ~810×457), using absolute positioning within the section.

**Patterns to follow:**
- Existing `relative z-10` content wrapper pattern in `ContactCTA.tsx`.

**Test scenarios:**
- Happy path: cityscape visible behind form; drone cutout visible in lower-left area; form/footer text remain high-contrast.
- Edge case: section respects `overflow-hidden` so drone doesn't bleed outside.
- Integration: no regression to form submission disable (`onSubmit={(e) => e.preventDefault()}`).

**Verification:**
- Visual comparison to Figma node 1:255 — cityscape backdrop + drone cutout in the bottom-left.

## System-Wide Impact

- **Interaction graph:** None. Purely presentational.
- **Error propagation:** N/A; no new network calls.
- **State lifecycle risks:** None; all components remain stateless server components (except `ContactCTA` which is already `"use client"`).
- **API surface parity:** N/A.
- **Integration coverage:** N/A.
- **Unchanged invariants:** Component prop signatures, copy, spacing, form behavior — all preserved.

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| Image file sizes may be large, hurting LCP. | Only Hero uses `priority`; others lazy-load by default via `next/image`. Consider `sizes` hints. |
| Rename breaks any other reference to the hashed filenames. | Grep the repo for the hashes before renaming; none currently referenced. |
| `next/image` requires width/height or `fill` — forgetting either throws at runtime. | Use `fill` + a sized parent (already the pattern in each section). |
| Crop/focal point may not match Figma out of the box. | Tweak `object-position` per component during implementation. |

## Documentation / Operational Notes

- No docs or rollout concerns. Static site, next deploy picks up the assets.

## Sources & References

- Figma file: https://www.figma.com/design/I8KBqDqBJcaeKNstvJQcDr/Untitled?node-id=1-3
- Related code: `app/components/Hero.tsx`, `app/components/WhatWeDo.tsx`, `app/components/Services.tsx`, `app/components/UseCases.tsx`, `app/components/ContactCTA.tsx`
- Downloaded assets: `public/images/*.png`

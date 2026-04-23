---
title: "feat: Align Skywashers landing page with Figma Home (node 1-3)"
type: feat
status: superseded
date: 2026-04-16
superseded_by: docs/plans/2026-04-16-004-feat-nuclear-figma-rebuild-plan.md
---

# feat: Align Skywashers landing page with Figma Home (node 1-3)

## Overview

Bring the Next.js marketing site in `app/` into visual and structural alignment with the Figma file [Untitled / Home](https://www.figma.com/design/I8KBqDqBJcaeKNstvJQcDr/Untitled?node-id=1-3&m=dev) (`fileKey` I8KBqDqBJcaeKNstvJQcDr, node `1:3`). Design context was pulled via Figma MCP (`get_design_context`, `get_screenshot`).

## Problem Frame

The implementation drifted from the reference: primary brand cyan differs from Figma `#00abe9`, several sections use inverted light/dark treatments versus the frame (Benefits should be light with `#f9f9f9` tiles; FAQ and testimonials blocks should read as dark-on-brand), the marketing video band is missing between Benefits and Use Cases, navigation and CTAs use pill radii where Figma uses `4px`, and copy/layout for Old Way, Use Cases, and Services chrome should match the frame.

## Requirements Trace

- R1. Global tokens: primary / interactive cyan matches `#00abe9`; supporting neutrals for Figma cards (`#f9f9f9`, `#e5e5e5`, `#171717`, `#282828`, `#151515` where used).
- R2. Navbar: bottom hairline `rgba(255,255,255,0.3)`; link opacity pattern; primary nav CTA as Figma (compact, uppercase optional, 4px radius); active Home affordance.
- R3. Hero: headline scale ~80px at reference width, subcopy ~20px at `rgba(255,255,255,0.6)`, bottom gradient overlay, CTA 4px radius.
- R4. Old Way: label `#ff2a05` 20px; headline 48px with grey lead-in + black emphasis; pain cards `#f9f9f9` / `#e5e5e5` / 8px radius / 24px titles / 16px body; icon color aligned to red accent.
- R5. What We Do: cyan section label; 48px headline; body 16px muted — copy matches Figma (Lucidbots spelling).
- R6. Services: oversized “Our Services” title treatment; carousel controls as filled cyan 40×40 squares with 4px radius; each card image area with bottom fade into card surface; 5px cyan bottom rule on cards; body text 16px.
- R7. Benefits: section on light surface; centered intro; six `#f9f9f9` bordered tiles with cyan icons and Figma-aligned titles/descriptions.
- R8. Add video / hero spotlight band (masked drone still + centered play control) between Benefits and Use Cases per frame.
- R9. Use Cases: dark band; eyebrow copy; four tiles — Residential, Commercial, Industrial, Before/After — with Figma descriptions; card chrome `#171717` / `#282828` / 8px; imagery may use distinct local assets where available.
- R10. Testimonials: dark surface; featured card `#171717` border `#282828`; label above headline order per frame.
- R11. FAQ: dark background, white typography, accordion rhythm matching frame (24px questions, muted answers).
- R12. Contact + footer: headline split “The **next-gen** / of power washing”; form as white elevated card with underline inputs (`border-b` in brand cyan) and 4px-radius primary button; preserve sensible field names vs lorem in Figma.

## Scope Boundaries

- No backend or form submission wiring.
- Do not remove existing `next/image` usage; prefer assets under `public/images/` already present in the repo.
- Do not add new npm dependencies.

### Deferred to Separate Tasks

- Replace static video band with actual embedded video file from Figma (`20240910-vid-sherpa-cleaning-office-test-site_V1`).
- Pixel-perfect responsive breakpoints below ~1280px (this pass targets desktop parity).

## Context & Research

### Relevant Code and Patterns

- `app/page.tsx` — section order.
- `app/globals.css` — design tokens.
- `app/components/*.tsx` — section implementations; `Button.tsx`, `SectionLabel.tsx` shared primitives.

### External References

- Figma: `https://www.figma.com/design/I8KBqDqBJcaeKNstvJQcDr/Untitled?node-id=1-3&m=dev`

## Key Technical Decisions

- Map Figma `#00abe9` to `--primary` / Tailwind `primary` so existing `bg-primary` / `text-primary` pick up the frame color.
- Implement the missing video band as a static client-friendly section (image + play affordance) to match layout without video hosting.
- Light Benefits lives on `bg-background` (near-white) with cards using explicit hex from Figma for fidelity.

## Open Questions

### Resolved During Planning

- Image per use-case card: use distinct large PNGs already in `public/images/` for visual variety aligned to four categories.

### Deferred to Implementation

- Exact which PNG maps to which use-case if multiple look wrong in browser; swap based on visual check.

## Implementation Units

- [x] **Unit 1: Tokens + primitives**

**Goal:** Align global colors and button/label primitives with Figma.

**Requirements:** R1, R3, R2 (partial)

**Dependencies:** None

**Files:**

- Modify: `app/globals.css`
- Modify: `app/components/Button.tsx`
- Modify: `app/components/SectionLabel.tsx`

**Approach:** Set `--primary` to `#00abe9`; keep warm accent only where needed for Old Way red via component-local classes. Add `rounded-sm` (4px) CTA path on `Button`. Section labels on light backgrounds use `text-primary`.

**Test scenarios:**

- Test expectation: none — pure styling tokens and presentational components.

**Verification:** Hero and nav CTAs render cyan `#00abe9`; labels on white sections read cyan not orange.

- [x] **Unit 2: Navbar + Hero**

**Goal:** Nav chrome and hero typography/overlay match frame.

**Requirements:** R2, R3

**Dependencies:** Unit 1

**Files:**

- Modify: `app/components/Navbar.tsx`
- Modify: `app/components/Hero.tsx`

**Approach:** Nav wrapper border, link opacity, active underline on Home; hero min-height closer to frame, `text-[80px]` at xl with clamp downscale, subtext 20px at 85–60% white, gradient overlay.

**Test scenarios:**

- Happy path: viewport ≥1280px shows headline word wrap consistent with design intent.

**Verification:** Visual check against Figma screenshot for nav + hero stack.

- [x] **Unit 3: OldWay + WhatWeDo + Services**

**Goal:** Three upper-page content sections match typography and surfaces.

**Requirements:** R4, R5, R6

**Dependencies:** Unit 1

**Files:**

- Modify: `app/components/OldWay.tsx`
- Modify: `app/components/WhatWeDo.tsx`
- Modify: `app/components/Services.tsx`

**Approach:** OldWay red label without uppercase micro-label pattern; Services arrows cyan squares; card surfaces and bottom accent bar; image gradient overlay; services data trimmed to five items matching Figma titles.

**Test scenarios:**

- Happy path: five service cards render with shared bottom cyan rule.

**Verification:** Card count and titles match Figma list.

- [x] **Unit 4: Benefits + VideoSpotlight + UseCases**

**Goal:** Light benefits grid, new video band, dark use-case quartet.

**Requirements:** R7, R8, R9

**Dependencies:** Unit 3

**Files:**

- Modify: `app/components/Benefits.tsx`
- Create: `app/components/VideoSpotlight.tsx`
- Modify: `app/components/UseCases.tsx`
- Modify: `app/page.tsx`

**Approach:** Insert `<VideoSpotlight />` between Benefits and UseCases. Benefits tiles match Figma light card pattern and copy. UseCases uses per-card `Image` where paths are assigned.

**Test scenarios:**

- Happy path: page scroll order matches Figma vertical stack.

**Verification:** Video section visible between Benefits and Use Cases.

- [x] **Unit 5: Testimonials + FAQ + ContactCTA**

**Goal:** Lower page dark sections and white form card.

**Requirements:** R10, R11, R12

**Dependencies:** Unit 1

**Files:**

- Modify: `app/components/Testimonials.tsx`
- Modify: `app/components/FAQ.tsx`
- Modify: `app/components/ContactCTA.tsx`

**Approach:** Dark section backgrounds; testimonial cards per Figma; FAQ white-on-dark; contact form white card with bottom-border fields.

**Test scenarios:**

- Happy path: FAQ first item opens by default (`open` on first `details`).

**Verification:** Contrast readable on FAQ dark background.

## System-Wide Impact

- Entire landing visual rhythm shifts; marketing stakeholders should re-review screenshots.

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| Large PNG paths wrong for use-case mood | Swap asset paths after one visual pass in browser. |

## Sources & References

- **Figma:** https://www.figma.com/design/I8KBqDqBJcaeKNstvJQcDr/Untitled?node-id=1-3&m=dev
- Related plan: `docs/plans/2026-04-16-001-feat-figma-images-integration-plan.md`

---
title: "fix: Restore Figma visual fidelity — re-map and re-import real image assets"
type: fix
status: superseded
date: 2026-04-16
origin: docs/plans/2026-04-16-002-feat-figma-full-page-visual-parity-plan.md
superseded_by: docs/plans/2026-04-16-004-feat-nuclear-figma-rebuild-plan.md
---

# fix: Restore Figma visual fidelity — re-map and re-import real image assets

## Overview

The previous parity pass (plan `002`) updated typography, color tokens, spacing, and component layouts, but the image assets under `public/images/` were renamed from the wrong source PNGs. The result: the Hero uses a light cityscape with no drone, the Services cards show nearly empty gradients, Use Cases cards are dark with no visible imagery, and the Contact CTA drone cut-out is missing/wrong. This plan re-imports the canonical assets from the Figma file (node `1:3`) and re-wires each section to its correct asset, restoring the intended photography and visual weight.

The code structure, tokens, and typography from plan `002` are preserved. This plan only touches assets, file paths, and the minimal image props needed to reference them correctly.

## Problem Frame

Comparing the current deployed page against the Figma screenshot reveals a single systemic defect: **the file `public/images/hero-bg.png` is a byte-identical copy of `public/images/cityscape-light.png` (MD5 `A51A0F88…`), a 586 KB light-gray cityscape with no drone and no sky tones**. The same mis-mapping affects every other section that consumes renamed assets:

| Component | Current src | Size | Actual Figma asset needed |
|---|---|---|---|
| `Hero` | `/images/hero-bg.png` | 586 KB | Full-bleed drone-over-building hero photo (Figma node `1:4`, name `20240910-vid-sherpa-cleaning-office-test-site_V1`) |
| `WhatWeDo` | `/images/sky-bg.png` + `/images/drone-cutout.png` | 2 MB + 4 MB | Sky composite (`shutterstock_2623295423`, node `1:72`) + transparent Sherpa drone cut-out (`20250317-img-sherpa-1.5-transparent`, node `1:73`) |
| `Services` cards ×5 | 5 different hash PNGs | mixed | 5 unique service shots (nodes `1:88`, `1:95`, `1:102`, `1:109`, `1:116` — `image 16`-`image 20`) over a base `20250519-img-felix-org-sherpa-demo-site-05720` |
| `VideoSpotlight` | `/images/9d2cd4…png` | 6.6 MB | Video still `20230713-img-sherpa1` (node `1:125`) — verify this is the correct asset or swap to the real file |
| `UseCases` cards ×4 | mixed hash PNGs | mixed | 4 unique use-case shots (nodes `1:145`, `1:149`, `1:153`, `1:157` — `Frame 2147236691`–`Frame 2147236694`) |
| `ContactCTA` background | `/images/cityscape-bg.png` (15.5 MB) | 15.5 MB | Big cityscape at dusk (node `1:257`, `image 20`) — this one is probably correct; confirm |
| `ContactCTA` drone | `/images/drone-cutout.png` | 4.3 MB | Large transparent drone mockup (node `1:245`, `20250317-img-sherpa-1.5-transparent` reused) — may be right asset but cropped wrong |

There are 11 unreferenced hash PNGs in `public/images/` totalling ~70 MB, plus 25+ SVGs. Several of the unreferenced files — especially the 13 993 KB `56639615…png` and the 11 118 KB `e0a5003f…png` — are strong candidates for the real hero / large scene images that were never wired up.

**Root cause:** plan `002` renamed PNGs by guessing from file size, not by verifying visual content against the Figma canvas. Semantic names (`hero-bg.png`, `sky-bg.png`, `drone-cutout.png`) now point at the wrong binaries.

## Requirements Trace

- **R1.** Every image slot on the home page renders the asset intended by the Figma design (node `1:3`, "Home" frame).
- **R2.** Assets are referenced by stable, semantic filenames that describe what they are (e.g. `hero-drone-building.png`) so future edits don't re-break on a rename.
- **R3.** Unused binary assets are either deleted or clearly marked, so `public/images/` reflects what the site actually uses.
- **R4.** `next/image` continues to work for all imagery (fill, sizes, priority on hero) — no regressions in LCP or layout shift.
- **R5.** Visible regressions from this change are limited to imagery and image-sizing tweaks; typography, tokens, and copy from plan `002` remain intact.

## Scope Boundaries

- No copy changes beyond fixing a11y alt text to describe the newly correct image content.
- No new components or sections.
- No changes to `globals.css` tokens, `Button`, `SectionLabel`, or `Navbar` (already correct per plan `002`).
- No attempt to turn the `VideoSpotlight` still into a real playing `<video>` element — that remains deferred.
- No responsive breakpoint work below `~1024px` beyond what's needed to keep the new images from distorting.

### Deferred to Separate Tasks

- Real `<video>` playback for the VideoSpotlight: deferred per plan `002`; still out of scope here.
- Benefits / OldWay icon PNG assets from Figma (`HardHat`, `Timer`, `MoneyWavy`, etc.): inline SVGs are currently used and look correct; swap is a separate polish task.
- Testimonial avatar photos: Figma uses placeholder ellipses; nothing to import.

## Context & Research

### Current asset inventory (MD5-verified duplicates)

| MD5 | Size | Filenames that share this MD5 | Currently used as |
|---|---|---|---|
| `A51A0F88…` | 586 KB | `hero-bg.png`, `cityscape-light.png`, `afd400ef…png` | Hero background (wrong — light, no drone) |
| `B911E2C2…` | 4 989 KB | `service-card.png`, `0c4c5712…png` | Services card 1, UseCases card 1 |
| `5A9FE58C…` | 4 337 KB | `drone-cutout.png`, `aa8657e4…png` | WhatWeDo overlay, ContactCTA drone |
| `4D46B4DF…` | 15 546 KB | `cityscape-bg.png`, `322bbc7e…png` | ContactCTA bg, Services card 4 (misuse) |
| `6B31FE92…` | 2 123 KB | `sky-bg.png`, `dc6c4479…png` | WhatWeDo sky |
| `02F349CD…` | 12 558 KB | `usecases-bg.png`, `014ca2dc…png` | Unreferenced |
| `27F4C33F…` | 402 KB | `service-card-faded.png`, `7570d177…png` | Services card 5 |

Unreferenced large PNGs that are strong candidates for real Figma assets:

- `56639615ac36dbe4b56167bacd61b6bffc62ed98.png` — 13 993 KB — likely **hero**
- `e0a5003fd9e04b934bb8be76331aeb01f6e28fa4.png` — 11 118 KB — likely large scene asset
- `014ca2dc7a4525cfb7344ee1cc9a4ad4ca81d4d9.png` — 12 558 KB — probably a Use Cases scene
- `4e0e98b4fab9e80e6e8612fb153d034fe14e46d5.png` — 7 310 KB — possibly sky+drone composite
- `6459a054bc3dfd4786a5297f55d0a250182fad5d.png` — 3 766 KB — already used in Services (Drone Window Cleaning) — likely correct
- `9d2cd4d1d4478db12ad8e35c8bce5f887ba50ad8.png` — 6 632 KB — used in VideoSpotlight
- `2374a8f0e9baae5a3eaba6ec1449d00000c20ca7.png` — 2 828 KB — used in UseCases (Industrial)

### Figma node → asset mapping (from `get_metadata` on node `1:3`)

Hero:

- `1:4` `20240910-vid-sherpa-cleaning-office-test-site_V1-0001 1` — 2 476 × 1 393, positioned at `(-278, 0)` — full-bleed hero plate with drone+building.

WhatWeDo:

- `1:72` `shutterstock_2623295423 1` — 959 × 639 — sky / cloud composite base.
- `1:73` `20250317-img-sherpa-1.5-transparent 1` — 877 × 509 — Sherpa drone with transparent BG, front-facing.

Services (all 5 cards share the same base image `20250519-img-felix-org-sherpa-demo-site-05720 1` at 444 × 297, then layer a card-specific `image 16..image 20`):

- `1:86` card 1 → overlay `1:88` `image 16` (Commercial Exterior Cleaning)
- `1:93` card 2 → overlay `1:95` `image 16` (Residential & HOA)
- `1:100` card 3 → overlay `1:102` `image 16` (Drone Window Cleaning)
- `1:107` card 4 → overlay `1:109` `image 16` (Commercial Exterior Cleaning — duplicate by design)
- `1:114` card 5 → overlay `1:116` `image 16` (Drone Soft Washing)

VideoSpotlight:

- `1:125` `20230713-img-sherpa1 1` — 1 520 × 1 013 — wide still with drone cleaning office glass, used as the play-button background.

UseCases (4 cards, 368 × 444 each):

- `1:145` `Frame 2147236691` → Residential
- `1:149` `Frame 2147236692` → Commercial
- `1:153` `Frame 2147236693` → Industrial
- `1:157` `Frame 2147236694` → Before/After

ContactCTA:

- `1:245` `20250317-img-sherpa-1.5-transparent 1` — 810 × 457 — drone cut-out, front of footer.
- `1:257` `image 20` — 2 687 × 1 792 — dusk cityscape spanning the full footer.

### Relevant code and patterns

- `app/components/Hero.tsx` — single `next/image` `fill priority` pattern.
- `app/components/WhatWeDo.tsx` — two `next/image fill` layers (sky + drone cut-out) inside a `rounded-[24px]` mask.
- `app/components/Services.tsx` — `services[]` array with `image` field per card; `next/image fill sizes="368px"`.
- `app/components/UseCases.tsx` — `cases[]` array with `image` field per card; identical pattern.
- `app/components/VideoSpotlight.tsx` — single `next/image fill` over `aspect-[1520/821]`.
- `app/components/ContactCTA.tsx` — background `next/image fill` + absolutely-positioned foreground drone `next/image fill object-contain`.

### Institutional learnings

- `docs/solutions/` does not yet exist for this repo.
- Prior plan `001` established a `public/images/` convention using both Figma hash names and semantic aliases. That convention held; the defect is that semantic aliases were pointed at the wrong hash files.

### External references

- Figma MCP `plugin-figma-figma` provides `get_design_context`, which returns asset URLs hosted at `https://www.figma.com/api/mcp/asset/<uuid>` — valid for ~7 days. We will call it once more to get fresh signed URLs for download, then commit the files to `public/images/`.

## Key Technical Decisions

- **Commit real binaries to `public/images/`, not lazy-fetch at runtime.** Next.js `next/image` optimization works best with local files; signed Figma URLs expire.
- **Rename by semantic content after verification.** We will name files by what they depict (`hero-drone-building.png`, `whatwedo-sky.png`, `whatwedo-drone.png`, `service-commercial-exterior.png`, etc.), not by Figma node ID or original source filename. This matches the convention already in use and keeps JSX readable.
- **Delete the misleading aliases** (`hero-bg.png`, `sky-bg.png`, `cityscape-light.png`, etc.) after verifying no other code references them. Keep hash-named files on disk only if they are still the canonical storage for an image we use — prefer semantic names everywhere in JSX.
- **Use `next/image` `priority` only on Hero**, `loading="lazy"` (default) on the rest.
- **Do not re-introduce `<video>` in VideoSpotlight** — still a static image + play button until deferred task picks it up.
- **Audit visually, not by file size.** Every candidate PNG will be opened (via `Read` as an image) before it's wired to a component, so we never again mis-map by guessing size.

## Open Questions

### Resolved During Planning

- _Should we keep the hash-named PNGs?_ → No. Only keep one canonical semantic-named copy per image. Hash copies that served as `image X` aliases get deleted after rename.
- _Where do signed Figma URLs come from?_ → `plugin-figma-figma` `get_design_context` on node `1:3` returns an HTML-ish payload that includes each image's signed URL alongside its Figma name. We'll parse that payload in Unit 1.
- _Do we need to touch `Navbar`, `OldWay`, `Benefits`, `FAQ`, `Testimonials`?_ → No. These are text+icon-only and already pass plan `002` parity.

### Deferred to Implementation

- **Exact byte content of unreferenced PNGs.** We don't know for certain which hash-named file depicts which Figma scene until we render each. The implementer must open each candidate before wiring it up. If a candidate doesn't match, re-download from the signed URL returned by `get_design_context`.
- **Whether any of the unreferenced PNGs are stale / junk.** Likely at least 2–3 are prior-plan leftovers. Delete only after confirming they're not the right asset.
- **Exact `sizes` values after final rename.** Keep existing `sizes` strings unless a new image has a materially different aspect ratio.

## Implementation Units

- [ ] **Unit 1: Asset audit and re-import**

  **Goal:** Produce a single clean `public/images/` directory where every file has a semantic name and every image used in the Figma `Home` frame has a canonical copy.

  **Requirements:** R1, R2, R3

  **Dependencies:** None

  **Files:**
  - Modify: `public/images/` (rename, delete, add binaries only — no code)
  - Create: `docs/assets/figma-home-asset-map.md` (optional, short log of Figma node → final filename mapping)

  **Approach:**
  1. Call `plugin-figma-figma-get_design_context` with `fileKey=I8KBqDqBJcaeKNstvJQcDr nodeId=1-3`. Extract every asset URL plus its Figma-given name.
  2. For each asset in the Figma → asset table (see _Context & Research_), check whether a byte-identical local file already exists. If yes, rename it to the semantic name below. If no, download from the signed URL into `public/images/`.
  3. Visually verify every renamed/downloaded file by opening it with the `Read` tool as an image. If a file doesn't match its Figma counterpart, re-download.
  4. Delete any `public/images/*.png` that is neither the canonical copy nor referenced anywhere in `app/`.

  **Semantic filenames to produce (final state of `public/images/`):**

  | Filename | Source Figma node | Used by |
  |---|---|---|
  | `hero-drone-building.png` | `1:4` | `Hero` |
  | `whatwedo-sky.png` | `1:72` | `WhatWeDo` |
  | `whatwedo-drone.png` | `1:73` | `WhatWeDo` |
  | `service-commercial-exterior.png` | `1:88` | `Services` card 1 |
  | `service-residential-hoa.png` | `1:95` | `Services` card 2 |
  | `service-drone-window.png` | `1:102` | `Services` card 3 |
  | `service-commercial-exterior-2.png` | `1:109` | `Services` card 4 (Figma's duplicate) |
  | `service-drone-soft-wash.png` | `1:116` | `Services` card 5 |
  | `video-spotlight.png` | `1:125` | `VideoSpotlight` |
  | `usecase-residential.png` | `1:145` | `UseCases` card 1 |
  | `usecase-commercial.png` | `1:149` | `UseCases` card 2 |
  | `usecase-industrial.png` | `1:153` | `UseCases` card 3 |
  | `usecase-before-after.png` | `1:157` | `UseCases` card 4 |
  | `contact-cityscape.png` | `1:257` | `ContactCTA` background |
  | `contact-drone.png` | `1:245` | `ContactCTA` foreground |

  **Patterns to follow:**
  - Existing naming convention (`hero-bg`, `sky-bg`) — upgraded to content-descriptive names.
  - Keep files at source resolution; let `next/image` handle resizing.

  **Test scenarios:**
  - _Happy path — inventory_: `public/images/` contains exactly the 15 semantic PNGs listed above (plus any remaining referenced SVG icons).
  - _Happy path — content_: Opening each file by hand shows content that matches its Figma counterpart (e.g. `hero-drone-building.png` actually shows a drone washing a building).
  - _Edge case — duplicate service image_: `service-commercial-exterior.png` and `service-commercial-exterior-2.png` may or may not be byte-identical; both files exist on disk even if identical, so JSX can reference them independently.
  - _Error path — signed URL expired_: If `get_design_context` returns a broken or expired URL, re-run the tool to refresh the signed URL and retry.

  **Verification:**
  - `Get-ChildItem public\images\*.png | Measure-Object | % Count` equals 15 (± any extra hash files deliberately kept).
  - Every file referenced by JSX in `app/` resolves to a file on disk.
  - No semantic filename is a byte-identical duplicate of a light-cityscape placeholder (`MD5 != A51A0F88…` unless the image is actually supposed to be that).

- [ ] **Unit 2: Rewire Hero + WhatWeDo**

  **Goal:** Hero renders the drone-over-building plate; WhatWeDo renders the sky composite + transparent drone cut-out at the correct layer order.

  **Requirements:** R1, R4, R5

  **Dependencies:** Unit 1

  **Files:**
  - Modify: `app/components/Hero.tsx`
  - Modify: `app/components/WhatWeDo.tsx`

  **Approach:**
  - In `Hero.tsx`, swap `/images/hero-bg.png` → `/images/hero-drone-building.png`. Update `alt` to describe drone+building scene. Tune the existing `bg-gradient-to-b` overlay only if the new image needs more or less darkening for legibility of the white headline; preserve `object-cover`, `priority`, `sizes="100vw"`.
  - In `WhatWeDo.tsx`, swap `/images/sky-bg.png` → `/images/whatwedo-sky.png` and `/images/drone-cutout.png` → `/images/whatwedo-drone.png`. Keep the two-`Image` layering pattern. Update `alt` on the drone image to match plan `002` wording.

  **Patterns to follow:**
  - Existing `next/image fill sizes priority?` pattern in `Hero.tsx`.
  - Existing double-layer mask pattern in `WhatWeDo.tsx`.

  **Test scenarios:**
  - _Happy path — Hero_: Loading `/` shows a dark, saturated hero with a visible drone washing a building; the white "Clean Smarter. Safer. Higher." headline is legible.
  - _Happy path — WhatWeDo_: The right-hand panel shows sky + drone, not two overlapping opaque photos; the drone is centered/contained and not cropped at the edges.
  - _Edge case — headline legibility_: On the new, potentially darker hero image, the white headline still passes contrast. If not, increase the bottom gradient darkness only.
  - _Edge case — WhatWeDo layering_: The transparent drone PNG reads as "on top of the sky", not "next to" it; `object-contain object-center` on the drone layer still centers the drone inside the card.

  **Verification:**
  - Visual screenshot diff against Figma screenshot (`get_screenshot` on `1:3`) shows Hero and WhatWeDo sections within obvious visual parity.
  - No LCP regression: Hero image remains `priority`.

- [ ] **Unit 3: Rewire Services and VideoSpotlight**

  **Goal:** Services cards show 5 distinct product shots; VideoSpotlight shows the wide Sherpa-cleaning still with the cyan play button centered.

  **Requirements:** R1, R4, R5

  **Dependencies:** Unit 1

  **Files:**
  - Modify: `app/components/Services.tsx`
  - Modify: `app/components/VideoSpotlight.tsx`

  **Approach:**
  - In `Services.tsx`, replace the 5 entries of the `services[]` array with the 5 semantic filenames (`service-commercial-exterior.png`, `service-residential-hoa.png`, `service-drone-window.png`, `service-commercial-exterior-2.png`, `service-drone-soft-wash.png`). Keep the `h-[298px]` image wrapper, the bottom fade gradient, and the 5 px cyan bottom rule exactly as-is.
  - Drop the `position: "object-[center_40%]"` override unless a specific image still needs it after the swap; prefer a uniform `object-cover` unless one image clearly frames badly.
  - In `VideoSpotlight.tsx`, swap the hash src → `/images/video-spotlight.png`. Keep the aspect ratio, the dim overlay, and the play button pattern.

  **Patterns to follow:**
  - Existing `services[]` shape with `{ title, body, image, position? }`.
  - Existing absolute-positioned cyan play button.

  **Test scenarios:**
  - _Happy path — Services_: Horizontally scrolling through the Services carousel shows 5 distinct photos (even though cards 1 and 4 share the same "Commercial Exterior Cleaning" title, the photo should still render for both).
  - _Happy path — fade_: The bottom 8% of each card fades into the off-white `#f9f9f9` background and the 5 px cyan rule is visible at the very bottom.
  - _Edge case — tall image_: If any of the service PNGs is unusually tall, `object-cover` crops without stretching. If framing looks wrong, re-apply a per-card `position` override rather than replacing the image.
  - _Edge case — VideoSpotlight aspect_: On narrow viewports, the `aspect-[1520/821]` ratio shrinks gracefully; the play button stays centered.

  **Verification:**
  - Each Services card shows a distinct image that matches the Figma screenshot for its position.
  - VideoSpotlight visibly shows a wide cleaning scene, not a generic cityscape.

- [ ] **Unit 4: Rewire UseCases**

  **Goal:** All 4 UseCases cards render their Figma-intended photo with a dark bottom gradient carrying the title + copy.

  **Requirements:** R1, R4, R5

  **Dependencies:** Unit 1

  **Files:**
  - Modify: `app/components/UseCases.tsx`

  **Approach:**
  - Replace the 4 entries of the `cases[]` array with semantic filenames: `usecase-residential.png`, `usecase-commercial.png`, `usecase-industrial.png`, `usecase-before-after.png`.
  - Keep the existing full-card `<Image fill object-cover>` pattern and the dark bottom fade (`bg-gradient-to-b from-transparent to-[#171717]`).
  - If any image has subjects at the top edge and the bottom fade hides important content, add a `object-[center_30%]` override on that one card only.

  **Patterns to follow:**
  - Existing `cases[]` structure.
  - Existing dark gradient + absolute-positioned text block at bottom.

  **Test scenarios:**
  - _Happy path_: Each of the 4 cards is visually distinct, with the photo filling the card and the title/copy legible against the gradient.
  - _Edge case — subject framing_: If the "Before/After" photo has two halves that don't map into a 368×444 crop, prefer re-downloading a crop-friendly version over letterboxing.

  **Verification:**
  - Visual parity with `1:144` (`Frame 2147236695`) row of the Figma frame.

- [ ] **Unit 5: Rewire ContactCTA background + drone**

  **Goal:** ContactCTA shows a large dusk cityscape background with a big transparent drone illustration anchored to the bottom-left, behind the right-side quote form.

  **Requirements:** R1, R4, R5

  **Dependencies:** Unit 1

  **Files:**
  - Modify: `app/components/ContactCTA.tsx`

  **Approach:**
  - Swap the background `/images/cityscape-bg.png` → `/images/contact-cityscape.png`. If `cityscape-bg.png` is already the right asset (MD5 `4D46B4DF…`, 15.5 MB), this is a pure rename; confirm in Unit 1.
  - Swap the foreground `/images/drone-cutout.png` → `/images/contact-drone.png`. Confirm the drone's transparent PNG has the same framing as Figma node `1:245` (810 × 457 bounding box, drone centered in its canvas).
  - Tune the `w-[min(50vw,810px)] h-[457px]` container only if the new PNG has a different intrinsic aspect ratio.
  - Keep `object-contain object-left` so the drone sits bottom-left of the section as in Figma.
  - Keep the gradient overlay and the form container untouched.

  **Patterns to follow:**
  - Existing absolute-positioned drone layer and the dark gradient overlay.

  **Test scenarios:**
  - _Happy path_: Section renders a dark-blue dusk cityscape behind everything; a transparent drone sits at the bottom-left, visually behind the white quote form on the right.
  - _Edge case — wide viewport_: On ≥ 1920 px the drone container clamps at 810 px wide and doesn't stretch; the cityscape background remains `object-cover` without visible tiling.
  - _Edge case — narrow viewport_: Below `lg`, the drone container is `hidden lg:block` (already set), so no layout regression.

  **Verification:**
  - Section visually matches `1:255` (`Frame 2147236717`) from the Figma frame.

- [ ] **Unit 6: Visual regression pass**

  **Goal:** Confirm the page reads as Figma-faithful end-to-end; no image is broken, cropped wrong, or sized wrong.

  **Requirements:** R1, R4, R5

  **Dependencies:** Units 2–5

  **Files:**
  - No code changes expected. If this unit finds problems, fix them in the smallest relevant file.

  **Approach:**
  1. Kill any stale dev server and remove `.next/dev/lock` if present.
  2. Run `next build` (cold) to ensure all `next/image` `src` props resolve to real files (fails loudly on bad paths).
  3. Start `next start` on a free port.
  4. Use `agent-browser` to open the local URL, take a full-page screenshot, and compare side-by-side to `plugin-figma-figma-get_screenshot` on node `1:3`.
  5. For each section, note any gap (wrong crop, missing image, sizing drift) and patch in place.

  **Test scenarios:**
  - _Happy path_: Side-by-side screenshot shows Hero, WhatWeDo, Services, VideoSpotlight, UseCases, Testimonials, FAQ, and ContactCTA sections all recognizable as their Figma counterparts.
  - _Edge case — broken image src_: Build fails if any JSX references a file that doesn't exist. Fix by adjusting the path or re-running Unit 1.
  - _Edge case — a11y_: Every `<Image>` that depicts real content has a descriptive `alt`; decorative images have `alt=""`.

  **Verification:**
  - `next build` succeeds with no image-related warnings (`Image with src "/images/..." could not be found` would abort).
  - Full-page screenshot visually matches Figma at desktop width.

## System-Wide Impact

- **Interaction graph:** Only `public/images/` and a handful of component JSX `src` props change. No shared component APIs, no prop shapes, no tokens.
- **Error propagation:** `next/image` throws at build time when a static `src="/images/..."` points at a missing file. Unit 6 catches this via `next build`.
- **State lifecycle risks:** None — no stateful behavior added or removed.
- **API surface parity:** No public APIs touched.
- **Integration coverage:** Plan `002`'s test expectations still hold; we only replace binary assets and 1–2 string literals per component.
- **Unchanged invariants:** Typography, tokens, layout grid, navigation behavior, form behavior, accordion behavior, responsive breakpoints, and copy all remain identical to plan `002`.

## Risks & Dependencies

| Risk | Mitigation |
|---|---|
| Figma signed asset URLs expire mid-implementation. | Re-call `get_design_context` on demand; URLs are regenerated per call. |
| A downloaded asset has excessive file size and blows up page weight / LCP. | Run `next build` and check bundle analyzer; compress with a lossless tool if a single PNG exceeds ~3 MB after rename. |
| A renamed asset collides with an existing filename of different content. | Rename only after confirming no existing JSX reference; verify MD5 before committing. |
| The "hero" candidate (`56639615…png`) turns out to be something else. | Visual confirmation step in Unit 1 before wiring; fall back to re-downloading from `get_design_context`. |
| `next/image` warns on very large PNGs without explicit `width/height`. | Keep `fill` everywhere; the parent container defines the box. |
| Dev server lock from prior runs blocks hot reload. | Unit 6 step 1 removes `.next/dev/lock`. |

## Documentation / Operational Notes

- No docs beyond the optional `docs/assets/figma-home-asset-map.md` produced in Unit 1.
- No rollout gating — purely visual change to a marketing page.
- Post-merge: refresh any cached previews (Vercel/Netlify) to pull the new binaries.

## Sources & References

- **Origin plan:** [docs/plans/2026-04-16-002-feat-figma-full-page-visual-parity-plan.md](./2026-04-16-002-feat-figma-full-page-visual-parity-plan.md)
- **Upstream plan:** [docs/plans/2026-04-16-001-feat-figma-images-integration-plan.md](./2026-04-16-001-feat-figma-images-integration-plan.md)
- **Figma file:** `https://www.figma.com/design/I8KBqDqBJcaeKNstvJQcDr/Untitled?node-id=1-3&m=dev`
- **Figma frame:** node `1:3` "Home", 1920 × 9147
- **Components touched:** `app/components/Hero.tsx`, `app/components/WhatWeDo.tsx`, `app/components/Services.tsx`, `app/components/VideoSpotlight.tsx`, `app/components/UseCases.tsx`, `app/components/ContactCTA.tsx`

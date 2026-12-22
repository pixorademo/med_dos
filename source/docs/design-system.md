# Design system

**Status:** approved as proposed on 21 December 2026 (Phase 2). Phase 3 (21 December 2026) implemented the header, navigation, home hero and footer, plus the global tokens and typography they need. In `src/styles/tokens.css` that means: the added colour and radius tokens, IBM Plex Sans Arabic for both scripts (Alexandria removed), and `--color-surface` removed. Not yet implemented: the three token changes listed in section 8 under `/* change */` for `muted` and `radius-field`, and the components of the other sections (cards, forms, panels, page headers and the rest), which still use their earlier styles. The specifications below are unchanged.

- Token names follow the existing Tailwind v4 `@theme` names in `tokens.css`. Where a token is new or changes, the **Change** column says so.
- All contrast ratios were calculated with the WCAG 2.x formula from the hex values below.
- The rationale is in [design-direction.md](design-direction.md).

---

## 1. Colour

### 1.1 Brand (approved, mandatory)

| Token | Hex | Use |
|---|---|---|
| `navy` | `#082D5B` | Headings, primary buttons, dark bands, focus outline on light backgrounds |
| `teal` | `#00A896` | Decoration and connection only: connectors, arrows, markers, underlines, the closing invitation band |

The former source colours `#01204E` and `#018F94` are retired and must not be used.

### 1.2 Extended palette

| Token | Hex | Change | Use |
|---|---|---|---|
| `white` | `#FFFFFF` | — | Page background, cards, text on navy |
| `tint` | `#F4F6F8` | — | Alternate section background |
| `teal-tint` | `#E6F6F3` | **New** | Quiet highlight background (current step, selected topic) |
| `navy-hover` | `#0E3F7A` | **New** | Hover on navy buttons and controls |
| `navy-deep` | `#061F40` | **New** | Pressed state; footer base if a darker band is wanted |
| `teal-hover` | `#00BFA9` | **New** | Hover on teal surfaces (with navy text) |
| `teal-text` | `#00796C` | **New** | The only teal allowed for text: eyebrow labels, small accents on white or tint |
| `blue` | `#087C9B` | — | Large figures (milestone years), current-page marker. Small text on white only |
| `ink` | `#39577C` | — | Body text |
| `muted` | `#5C7290` | **Changed** from `#667D99` | Supporting text, captions, helper text |
| `field` | `#667D99` | **New name** for the old `muted` value | Form field borders (non-text, needs 3:1) |
| `line` | `#D3D9E1` | — | Dividers, card borders (decorative) |
| `surface` | `#F7F9FA` | **Remove** | Unused in code; `tint` covers it |
| `success` / `success-bg` | `#18794E` / `#E8F5EE` | **New** | Form sent message |
| `warning` / `warning-bg` | `#8A5300` / `#FDF3E1` | **New** | Notices, such as "sending is not switched on" |
| `danger` / `danger-bg` | `#B42318` / `#FDECEA` | `danger-bg` **new** | Errors |
| `disabled` / `disabled-bg` | `#7A8AA0` / `#EEF1F4` | **New** | Disabled controls (WCAG exempts them; still 3.1:1) |

**Why `muted` changes:** the published `#667D99` is 4.24:1 on white and 3.91:1 on `tint`. Both fail 4.5:1 for small text. `#5C7290` passes on both (4.92 and 4.55).

### 1.3 Approved pairings (measured)

| Foreground on background | Ratio | Allowed for |
|---|---|---|
| navy on white / tint / teal-tint | 13.67 / 12.61 / 12.26 | Everything |
| white on navy | 13.67 | Everything |
| white on navy-hover / navy-deep | 10.44 / 16.43 | Everything |
| **navy on teal** | **4.58** | Everything (text on the teal band) |
| navy on teal-hover | 5.87 | Everything |
| teal on navy | 4.58 | Text and markers on navy |
| ink on white / tint / teal-tint | 7.42 / 6.85 / 6.66 | Body text |
| muted on white / tint | 4.92 / 4.55 | Supporting text |
| teal-text on white / tint / teal-tint | 5.31 / 4.91 / 4.77 | Small teal text |
| blue on white | 4.81 | Text of any size |
| blue on tint | 4.44 | **Large text only** (≥24 px, or ≥18.66 px bold) |
| field on white | 4.24 | Field borders (needs 3:1) |
| success / warning / danger on their -bg | 4.82 / 5.75 / 5.75 | Status messages |

**Forbidden:**
- white on teal (2.98)
- teal text on white (2.98)
- teal focus outline on white or tint (2.98)
- `line` for anything that must be seen to be used (1.42)

### 1.4 Usage proportions

On a typical page, about 70% is white or tint, 20% is navy (bands, header text, footer), and under 10% is teal (connectors, one invitation band). Teal never fills more than one band per page.

---

## 2. Typography

### 2.1 Font (approved)

**IBM Plex Sans Arabic** for both Arabic and English, in weights **400** and **600** only. Approved by the client on 21 December 2026. It replaces Alexandria in the source and differs from the published Almarai + Inter.

The comparison below is the basis for that decision.

| Criterion | IBM Plex Sans Arabic (approved) | Almarai + Inter (published) | Alexandria + IBM Plex Sans Arabic (source) |
|---|---|---|---|
| Arabic readability at 15–17 px | Good: open counters, generous spacing, made for screens | Good at body sizes; rounder, softer tone | Body is fine (Plex). Alexandria headings are geometric and display-like |
| English readability | Has its own Latin set from the Plex family (subset already in the npm package) | Inter is excellent | Alexandria Latin is a display face |
| One voice in RTL and LTR | **Yes:** one family designed as a set | No: two unrelated designs. Latin words inside Arabic lines (NUPCO, SFDA, 3PL) are set in Almarai's Latin | Partly: headings differ from body |
| Corporate character | Neutral, engineered, institutional | Friendly, consumer-leaning | Distinctive headings, less sober |
| Weights | 100–700 (7) | Almarai 300/400/700/800 (no 500 or 600) + Inter variable | Variable + 4 static |
| Licence | SIL OFL | OFL | OFL |
| Font files (woff2, from the packages in use) | Arabic 400: 42.8 KB, 600: 45.7 KB; Latin 400: 19.2 KB, 600: 20.5 KB | Almarai Arabic 31.7 + 32.9 KB, Latin 17.5 + 17.4 KB; Inter Latin variable 48.4 KB | Plex as left + Alexandria Arabic 31.3 KB + Latin 30.1 KB |

**Result:**
- Plex alone is a little heavier for Arabic than Almarai, but it removes Alexandria (about 60 KB) and needs no new dependency (`@fontsource/ibm-plex-sans-arabic` is already installed).
- Hierarchy comes from size, weight (600 vs 400) and colour (navy headings, ink body), not from a second typeface.
- During Phase 3, check the Latin glyphs on English pages by eye at the sizes below.

**Loading (both scripts):**
- Self-hosted woff2 from `@fontsource/ibm-plex-sans-arabic`, with `font-display: swap`. Four files, all already imported in `src/styles/index.css`:
  - `arabic-400` and `arabic-600`: Arabic text;
  - `latin-400` and `latin-600`: English text, **and** the Latin words, digits and punctuation inside Arabic pages (NUPCO, SFDA, 3PL, 2020, email addresses).
- Each file declares its `unicode-range`, so a page downloads only the scripts it actually contains: Arabic pages load the Arabic and Latin files; English pages load only the Latin files.
- Both `--font-display` and `--font-sans` point to the same family. The Alexandria import and the `@fontsource-variable/alexandria` dependency are removed in Phase 3.
- Not loaded: the `latin-ext` and `cyrillic-ext` subsets (no approved content needs them) and weights other than 400 and 600.
- Preload the 600 file of the page's main script for the hero heading: `arabic-600` on Arabic pages, `latin-600` on English pages.
- Fallback stack: `"IBM Plex Sans Arabic", Tahoma, Arial, sans-serif`. Tahoma covers both scripts while the font loads.

### 2.2 Type scale

The values are what to implement: px at the 16 px root. Arabic sizes are one step smaller than English for headings, because Arabic letters look larger at the same size. Arabic line heights are always looser.

| Role | Element | Weight | EN desktop (≥1024) | EN mobile | AR desktop | AR mobile |
|---|---|---|---|---|---|---|
| Hero heading | home `h1` | 600 | 56 / 1.10 | 34 / 1.15 | 50 / 1.40 | 32 / 1.45 |
| Page heading | inner `h1` | 600 | 48 / 1.12 | 32 / 1.18 | 44 / 1.40 | 30 / 1.45 |
| Section heading | `h2` | 600 | 40 / 1.18 | 28 / 1.20 | 36 / 1.45 | 26 / 1.45 |
| Subheading | `h3` | 600 | 22 / 1.35 | 20 / 1.35 | 22 / 1.55 | 20 / 1.55 |
| Lead | intro `p` | 400 | 20 / 1.60 | 18 / 1.60 | 20 / 1.80 | 18 / 1.80 |
| Body | `p`, `li` | 400 | 17 / 1.70 | 17 / 1.70 | 17 / 1.80 | 17 / 1.80 |
| Supporting | notes, helper text | 400 | 15 / 1.60 | 15 / 1.60 | 15 / 1.75 | 15 / 1.75 |
| Navigation | header links | 600 | 16 / 1.40 | 18 / 1.40 (drawer) | 16 / 1.50 | 18 / 1.50 |
| Button | all buttons | 600 | 16 / 1.30 | 16 / 1.30 | 16 / 1.40 | 16 / 1.40 |
| Label | form labels, table heads | 600 | 15 / 1.40 | 15 / 1.40 | 15 / 1.50 | 15 / 1.50 |
| Eyebrow | above `h2` | 600 | 13, uppercase, +0.08em | 13 | 14, **no** uppercase or tracking | 14 |
| Figure | milestone years | 600 | 64 / 1.10 | 48 / 1.10 | 64 / 1.10 | 48 / 1.10 |

**Rules:**
- Tablet (640–1023 px) uses sizes halfway between mobile and desktop.
- Line length is at most 38rem (`--container-prose`) for running text.
- The smallest text is 13 px in English and 14 px in Arabic.
- Never set Arabic in uppercase or with letter-spacing.
- Never use italic for Arabic.
- Use 400 and 600 only. 700 is reserved for no current use.
- Numerals are Western digits (0–9) in both languages, matching the approved copy.

---

## 3. Layout

| Item | Value |
|---|---|
| Max content width | 1232 px (`--container-page: 77rem`) |
| Page margins | 20 px (<640), 32 px (≥640). Content centred beyond 1296 px |
| Grid | 4 columns (<768), 8 columns (768–1023), 12 columns (≥1024) |
| Gutters | 16 px (<768), 24 px (768–1023), 32 px (≥1024) |
| Text column | Max 38rem; usually 6–7 of 12 columns |
| Section spacing (block) | 72 px mobile, 120 px desktop (`--spacing-section`, `--spacing-section-lg`) |
| Heading to content | 32 px mobile, 48 px desktop |
| Between related blocks | 24 px; between groups 48 px |
| Header height | 76 px desktop, 64 px mobile (`--spacing-header`: today 76 px for all) |
| Breakpoints | `sm` 640, `md` 768, `lg` 1024, `xl` 1280 (unchanged) |
| Navigation switch | Inline navigation from `xl` (1280); drawer below (unchanged) |

**Spacing scale (4 px base):** 4, 8, 12, 16, 24, 32, 48, 64, 72, 96, 120.

**Column patterns:**
- **Split:** text 7 + media 5, or text 6 + media 6. Media goes to the end side, so it sits left in Arabic and right in English automatically.
- **Index:** heading 4 + list 8 (capabilities, operations, FAQ if added).
- **Three-up:** 4 + 4 + 4 (Why Med Dose, mission and vision cards). Collapses to one column below 768 px.
- **Full diagram:** 12 (business model flow).

---

## 4. Shape, depth and motion

### 4.1 Radius

| Token | Value | Change | Use |
|---|---|---|---|
| `radius-field` | 8 px | from 10 px | Inputs, selects, textareas |
| `radius-card` | 12 px | **New** | Cards, flow nodes, tables in a frame |
| `radius-media` | 16 px | **New** | Content images |
| `radius-panel` | 24 px | from 32 px (48 px at lg) | The closing invitation band only |
| `radius-pill` | 999 px | — | Buttons and the language switch. Also the home hero image: the **only** capsule-cropped image on the site |

Sections and full-width bands are square.

### 4.2 Borders and shadows

- Borders:
  - 1 px `line` for dividers and card outlines.
  - 1 px `field` for inputs.
  - 2 px `navy` for secondary buttons and selected states.
- `shadow-card` (navy-tinted, 6% opacity) only on linked cards on hover.
- `shadow-raised` only for the mobile drawer and dropdowns.
- No shadows at rest. Separation comes from borders and background tones.
- No gradients anywhere. Image overlays are not allowed either: choose images that carry the text.

### 4.3 States

| State | Rule |
|---|---|
| Hover | Colour change only, 150 ms ease-out. Never move or scale the element |
| Focus | 3 px outline, 3 px offset. `navy` on white, tint and teal; `white` on navy. Keyboard focus only (`:focus-visible`) |
| Active / pressed | One step darker (navy → navy-deep) |
| Disabled | `disabled` text on `disabled-bg`, no hover, `cursor: not-allowed`, and the real `disabled` attribute |
| Current page | 3 px `blue` underline under the nav item, plus `aria-current="page"` |
| Selected (topic, step) | `teal-tint` background + 2 px navy border |

Don't use `transition-all`. A transition on `color` changes the outline colour too, and focus rings then flash the wrong colour for 150 ms. Transition `background-color`, `border-color` and `text-decoration-color` only.

### 4.4 Motion

- Allowed:
  - hover and focus colour changes (150 ms);
  - the mobile drawer opening (200 ms);
  - smooth scroll to in-page anchors.
- Not allowed:
  - scroll-triggered reveals;
  - parallax;
  - counters;
  - carousels;
  - autoplay video.
- All content is visible without JavaScript and before any animation.
- `prefers-reduced-motion: reduce` turns off every transition and smooth scroll. The current `index.css` already does this.

### 4.5 Images

| Context | Aspect ratio | Crop |
|---|---|---|
| Home hero | 4:5 at every width | Signature capsule: the only capsule crop on the site. Kept at 4:5 on phones (centred, max 272 px wide) because the products sit in the render's right half; a 3:2 capsule left a third of it empty and clipped the products. |
| Page header (inner pages) | 2:1 desktop, 3:2 mobile | Rectangular, `radius-media` (16 px) |
| Content (split) | 4:3 | `radius-media` |
| Wide band | 21:9 | Square |
| Social preview | 1200 × 630 | Square |

- Subject centred or on the end side, with room on the start side for text.
- Mirror only images without text or direction (the existing `mirror` prop).
- Serve WebP or AVIF with explicit `width` and `height`. Lazy-load everything below the first screen.

---

## 5. Components

Sizes are minimums; the touch target is at least 44 × 44 px everywhere.

### 5.1 Buttons (pill)

| Variant | Rest | Hover | Pressed | Where |
|---|---|---|---|---|
| Primary (light background) | navy bg, white text | navy-hover bg | navy-deep bg | White and tint sections, teal band |
| Secondary (light background) | transparent, 2 px navy border, navy text | tint bg | teal-tint bg | Next to a primary |
| Primary (on navy) | white bg, navy text | teal-tint bg | tint bg | Hero, page header, navy bands |
| Secondary (on navy) | transparent, 2 px white/60 border, white text | white border, white/10 bg | — | Next to a primary on navy |

- Height 52 px, inline padding 28 px, 16 px / 600, radius pill.
- An optional arrow icon goes at the end. It points to the inline end and flips in RTL.
- At most one primary and one secondary per block.
- Full width below 640 px when a button stands alone in a column.

### 5.2 Text links

- **Standalone** (such as "More about the company"):
  - navy 600 text;
  - 2 px teal underline, offset 8 px;
  - on hover the underline becomes 4 px.
- **Inline in paragraphs:** navy text with a 1 px navy underline; hover 2 px.
- The underline is always visible. Colour alone never marks a link.

### 5.3 Navigation

- **Header:**
  - white, sticky, with a 1 px `line` bottom border after scrolling (current behaviour);
  - logo at the start, links next, the language switch at the end.
- **Link:** 16 px / 600 navy, with a 3 px transparent bottom border that becomes `line` on hover and `blue` when current.
- **Language switch:**
  - pill, 1 px `line` border, labelled in the *other* language ("English" / "العربية");
  - `lang` and `hreflang` set.
- **Drawer (<1280):**
  - full-width panel under the header;
  - 18 px links, 56 px rows separated by `line`;
  - closes on Esc and returns focus to the menu button (current behaviour);
  - closes on navigation and keeps focus inside the drawer while it's open (implemented in Phase 3).

### 5.4 Cards

- White or tint background, 1 px `line` border, `radius-card` (12 px), padding 24 px (mobile) / 32 px (desktop). No shadow at rest.
- Content order: optional eyebrow or number → `h3` → body (ink) → optional link.
- **Linked cards:** the whole card is clickable through the heading link's `::after` (the current pattern). Hover: navy border + `shadow-card`.
- **Use cards only for peers that need separation** (mission and vision, contact topics, scope items). Lists of steps or capabilities use dividers, not cards.

### 5.5 Section heading block

- Order: optional eyebrow (`teal-text`) → `h2` (navy) → optional lead (ink, max 38rem).
- Aligned to the start. Centred only in the closing band.
- 32 / 48 px space below the block.

### 5.6 Image container

- Uses `ImageContainer`.
- Background `tint` while loading. `object-fit: cover`.
- Radius per section 4.5.
- No borders, shadows or overlays.

### 5.7 Forms

- **Label** above the field, 15 / 600 navy. The optional marker goes in the label text (as now: "(optional)").
- **Field:**
  - 52 px high (textarea 5 rows), white, 1 px `field` border, `radius-field`, 16 px text;
  - inline padding 16 px.
- **Focus:** a 2 px navy border plus the standard focus outline.
- **Error:**
  - `danger` border;
  - the message below, in 15 px `danger` text, linked with `aria-describedby`;
  - after a submit, focus moves to the first invalid field (current behaviour).
- **Topic selector** (inquiry topic): a native select today. It may become a radio group in Phase 3: rectangular options with `radius-field`; the selected option uses `teal-tint` with a navy border.
- **Status message:** `success`, `warning` or `danger` text on its `-bg`, with a 4 px start border in the same colour and `role="status"`.
- **Direction:** the email field is always LTR; its alignment follows the page language (current behaviour).

### 5.8 Process diagram

- **Nodes:** cards (12 px radius).
  - The Med Dose node is filled navy with white text.
  - Partner nodes are white with a 1 px `line` border.
  - The 3PL node sits inside or under the Med Dose node, as it does now.
- **Connectors:** 2 px `teal` lines with arrowheads.
  - They point toward the inline end (manufacturer → government sector), so they flip in RTL.
  - On mobile the flow stacks vertically and the arrows point down.
- **Numbered steps** (partnership role, 4 steps):
  - a `teal-text` number "01"–"04" (22 px / 600), `h3` and body;
  - a 2 px teal line joins the steps (horizontal ≥1024, vertical below).
- The diagram is a real list (`ol` / `li`) with a text label (`flowLabel`). It is never an image.

### 5.9 Figures and statistics

- Only verified figures: **2020** (founded) and **2024** (NUPCO business began).
- The figure is 64 / 48 px, 600, `blue` (or white on navy). The label sits under it, in 15 px / 600 navy.
- Marked up as `dl` / `dt` / `dd` (current).
- No counters, no "+", no invented totals.

### 5.10 Closing invitation band (CTA panel)

- `teal` background, `radius-panel` (24 px), padding 40 px (mobile) / 64 px (desktop).
- Navy `h2`, navy lead, navy primary button. This is the current implementation, with the radius reduced.
- Optional white inner card (`radius-card`) for the scope or checklist.
- **Once per page.** On inner pages it's the last section before the footer; on the home page it comes just before the contact section.

### 5.11 Footer

- `navy` background, white text at 85% opacity (10.24:1). Links in white 600, with a 2 px teal underline on hover.
- Logo plate, the site links (same order as the header), the country, and the copyright.
- 48 px / 64 px block padding. A 1 px white/15 divider above the legal row.

---

## 6. RTL and LTR rules

1. Set `lang` and `dir` on `<html>` per page (current).
2. Use logical properties only:
   - `margin-inline-start` / `ms-*`, `padding-inline-end` / `pe-*`, `inset-inline-start` / `start-*`, `text-align: start`, `border-inline-start`;
   - never `left` / `right`, `ml` / `mr` or `text-left` for layout.
3. Grids follow the direction automatically. Don't reverse column order per language.
4. Mirror directional icons (arrows, chevrons, the flow connectors) with `rtl:-scale-x-100` or `rtl:rotate-180`. Don't mirror logos, numerals or images with text.
5. Wrap mixed-direction strings in `<bdi>` or `dir="ltr"` where they can reorder: email addresses, phone numbers, acronyms beside numbers ("3PL"), URLs.
6. Inputs:
   - email, phone and URL fields are `dir="ltr"`;
   - free-text fields follow the page.
7. Typography differences are set per language with `[dir="rtl"]` selectors (current approach in `index.css`): smaller headings, looser line height, no tracking or uppercase.
8. Every layout is reviewed in both languages at 390, 768, 1024 and 1440 px before it's accepted.

---

## 7. Accessibility baseline

- WCAG 2.2 AA:
  - 4.5:1 text, 3:1 large text and UI;
  - a visible focus outline on every interactive element;
  - 44 px targets;
  - a skip link (current);
  - one `h1` per page;
  - no heading levels skipped.
- Automated axe check (contrast included) on all 12 pages at 3 widths, run before each release. It passed for the source on 21 December 2026.
- Language: `lang` on `<html>`; `hreflang` on the language switch.

---

## 8. Token map for Phase 3

This system is approved. These are its changes to `src/styles/tokens.css`. Phase 3 implemented the `/* add */` and `/* remove */` lines and the font. The `/* change */` lines for `muted` and `radius-field`, and the `FormFields.tsx` border switch, are not implemented yet: they only affect sections outside Phase 3. The `radius-panel` change was implemented on 22 December 2026 (24 px at every width; the white card inside the closing band follows the panel's curve: 16 px on phones, 12 px from 1024 px).

```css
/* add */
--color-navy-hover: #0e3f7a;
--color-navy-deep:  #061f40;
--color-teal-hover: #00bfa9;
--color-teal-text:  #00796c;
--color-teal-tint:  #e6f6f3;
--color-field:      #667d99;
--color-success: #18794e; --color-success-bg: #e8f5ee;
--color-warning: #8a5300; --color-warning-bg: #fdf3e1;
--color-danger-bg: #fdecea;
--color-disabled: #7a8aa0; --color-disabled-bg: #eef1f4;
--radius-card: 12px;
--radius-media: 16px;
/* change */
--color-muted: #5c7290;      /* was #667d99 */
--radius-field: 8px;         /* was 10px */
--radius-panel: 1.5rem;      /* was 2rem, and 3rem at lg in InvitationPanel */
--font-display: "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif; /* approved */
/* remove */
--color-surface;             /* unused */
```

`FormFields.tsx` would then switch its border from `border-muted` to `border-field`.

## 9. Checks for every Phase 3 change

- Run `npm run typecheck` and `npm run build`.
- Run axe on 12 pages × 3 widths: no violations.
- Do a manual keyboard pass: skip link, nav, drawer, form, focus visible throughout.
- Compare Arabic and English screenshots at 390 / 768 / 1024 / 1440.

## 10. Approved decisions

Approved by the client on 21 December 2026. None of these is open.

1. **Font:** IBM Plex Sans Arabic for Arabic and English, weights 400 and 600 (section 2.1). Alexandria is dropped.
2. **Colour tokens:** brand navy `#082D5B` and teal `#00A896`, with the extended palette in section 1.2: `teal-text #00796C`, `muted #5C7290` (`#667D99` stays as `field` for borders), `navy-hover`, `navy-deep`, `teal-hover`, `teal-tint`, and the status colours.
3. **Capsule shape:** the home hero image is the only capsule-cropped image on the whole site. All other images are rectangular with `radius-media` (16 px). Pills are used only for buttons and the language switch. The capsule is never a background, floating element, card shape or repeated motif.
4. **Imagery:** the existing unbranded 3D renders in `src/assets/images/` are kept. No stock photography and no new AI-generated imagery. The files change only to fix a specific technical issue.

## 11. Open decisions

None in the design system. The only open item is in the benchmark: a correct Kerry Pharma address, or extra references (optional; see [benchmark-report.md](benchmark-report.md#6-open-questions)).

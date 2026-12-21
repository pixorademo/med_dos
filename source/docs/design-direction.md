# Design direction

**Status:** approved as proposed on 21 December 2026 (Phase 2). Not yet implemented; Phase 3 applies it.
Exact values are in [design-system.md](design-system.md). How each section applies them is in [section-design-map.md](section-design-map.md). The evidence is in [benchmark-report.md](benchmark-report.md).

## The direction: "Structured confidence"

Med Dose sells reliability to two cautious audiences: international manufacturers choosing a Saudi partner, and government and institutional buyers. Neither is persuaded by decoration. Both are persuaded by clarity: who Med Dose is, what it does, how the route from manufacturer to the government healthcare sector works, who does each task, and how to start.

So the design shows the structure of the business. The process, the division of roles and the two dated milestones become the main visual elements. Everything else stays quiet: navy for authority, teal for connection, and calm space.

The target character is premium and corporate, internationally credible and focused on healthcare, without medical clichés. It should feel like a regulatory dossier designed well, not a hospital brochure or an online pharmacy.

## Six principles

### 1. The operating model is the hero image of the business

The benchmark sites that convert manufacturers (the [Kohl & Frisch manufacturer page](https://kohlandfrisch.com/manufacturer-services/), the [Med& manufacturer page](https://medand.ae/manufacturers)) explain what happens and in what order. Med Dose already has that content:

- the manufacturer → Med Dose → government healthcare flow,
- the task table showing who does what,
- the four steps of its role in the Saudi market.

These get the strongest visual treatment on the site: clear diagrams, numbered steps and tables. They are not tucked into paragraphs.

*Applied:* on the home page, the business model section is a full-width diagram, not a text block. On the partnerships page, "Our role in the Saudi market" becomes a numbered path, 01 to 04.

### 2. Navy carries authority; teal marks connection

The logo is two capsules joining: a navy one and a teal one. The design uses the colours with the same meaning.

- **Navy `#082D5B`:** headings, primary buttons, dark bands, the Med Dose node in diagrams.
- **Teal `#00A896`:** what *connects*. Connector lines and arrows in the process, the current-step marker, link underlines, the closing invitation band (with navy text).
- **Teal is never text on white and never sits under white text.** It is 2.98:1 in both cases. Where a teal-coloured word is needed, the darker text shade `#00796C` is used instead.

*Applied:* in the operating-flow diagram, the arrows between the manufacturer, Med Dose and the government healthcare sector are teal. The boxes are white and navy.

### 3. One signature shape, used sparingly

The capsule from the logo is the only expressive shape.

- **Buttons** are pill-shaped. That is the small, frequent echo.
- **One image per page** may be cropped as a capsule: the main image of the hero or page header. Everywhere else, images and cards use small, quiet radii.
- No floating shapes, blobs, DNA or molecules.

This reverses the source's current overuse of large radii (32–48 px panels, several oval images), which the brief asks to avoid.

### 4. Evidence, not adjectives

Show only facts the company has verified:

- established 2020,
- NUPCO business since 2024,
- SFDA-governed pathways,
- warehousing outsourced to 3PL providers,
- dedicated sales, operations and logistics teams.

Numbers appear only when they are real (2020, 2024). There are no "+" counters and no animated tickers. The section for named partners or customers stays empty until the client approves names. YIACO shows how strong specific proof is; Med& shows how unverified counts weaken trust.

### 5. Arabic-first rhythm, English parity

Arabic is the main language. The type scale, line heights and image crops are set for Arabic first, then checked in English.

- Arabic needs more line height (about 1.45 for headings, 1.8 for body) and no letter-spacing or uppercase.
- Both languages share one type family (see the design system), so a page looks like the same company in either direction.
- Every layout rule uses logical directions (start and end, not left and right).

YIACO's broken Arabic site is the cautionary example.

### 6. Calm motion; content is always visible

Motion is limited to state feedback: colour changes on hover and focus (150 ms), and the mobile menu opening (200 ms).

- No scroll-triggered reveals. On both Med& and the published Med Dose site, they leave content invisible until it scrolls into view.
- Everything is turned off when the visitor's system asks for reduced motion.

## Imagery direction

**Subject:**
- unbranded pharmaceutical products and packaging: cartons, vials, blister packs;
- pharmaceutical logistics: palletised cartons, racking, cold-chain packaging;
- regulatory and commercial work: documents, review and coordination, shown through hands and objects rather than staged portraits.

**Treatment:**
- natural or soft studio light, with a cool white balance that sits well next to navy;
- shallow depth of field;
- one clear subject per frame, with the background free of clutter;
- navy and teal appear naturally (packaging, caps) and are never added as tinted overlays.

**Avoid:**
- doctors with stethoscopes, lab coats in labs, DNA helixes, molecules, hexagon icons, glowing networks;
- pharmacy counters and shelves, which suggest retail;
- recognisable brands or labels;
- any people presented as staff, unless they are real Med Dose staff.

**Until approved photography exists:** keep the existing unbranded 3D renders (`src/assets/images/`). They meet the subject rules. They should be replaced with real photography of the same subjects when the client supplies it.

**Crops:** see the aspect-ratio rules in the design system. The hero or page-header image may take the capsule crop; content images use 4:3 or 3:2 with a 16 px radius.

## What the site must never look like

- **An online pharmacy:** product grids, prices, "shop now", delivery perks, pharmacy locators.
- **A drug manufacturer:** labs, R&D claims, pipelines.
- **A generic healthcare template:** stethoscope heroes, icon rows of hearts and crosses, gradient blobs, cards on every surface.

## Before and after, in words

| Area | Now (source) | Direction |
|---|---|---|
| Large shapes | 32–48 px rounded panels, several capsule-cropped images | One capsule image per page; panels 24 px; cards 12 px |
| Teal | Large invitation bands, underlines | Connectors and markers, plus the closing band only |
| Process | Present, styled like ordinary cards | The main visual of the model and partnership pages |
| Home Capabilities | A two-column text list | A numbered 01–05 index (the published site's pattern), linking to each capability |
| Typography | Alexandria headings + IBM Plex Sans Arabic body | IBM Plex Sans Arabic for both languages, with weight and size giving the hierarchy (approved) |
| Motion | Minimal | Stays minimal; no reveals |

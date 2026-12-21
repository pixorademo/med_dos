# Section design map

**Status:** approved as proposed on 21 December 2026 (Phase 2). This is the implementation guide. Phase 3 (21 December 2026) implemented the header, navigation, home hero and footer, plus the global tokens and typography they need. The other sections are not implemented yet.

- The content stays exactly as it is in `src/translations/ar.ts` and `en.ts`. Nothing here adds or rewrites copy.
- Values (colours, sizes, radii) refer to [design-system.md](design-system.md). The reasons are in [design-direction.md](design-direction.md). "Ref" points to [benchmark-report.md](benchmark-report.md).
- "Now" describes the source as built on 21 December 2026, before Phase 3.

Page order, from `src/pages/`:

- **Home:** Hero → Company overview → Capabilities → Business model → Why Med Dose → Partnerships → Contact
- **About:** Page header → Company overview (detailed) → Mission and vision → Operations → Closing band
- **Capabilities:** Page header → Area index + five capability sections → Closing band
- **Business model:** Page header → Operating flow → NUPCO business → Responsibilities → Closing band
- **Partnerships:** Page header → Approach + scope of collaboration → Role in the Saudi market → Partnership inquiry
- **Contact:** Page header → Topics + form

---

## 1. Header and navigation

`Header.tsx`, `Navigation.tsx`, `LanguageSwitcher.tsx`, `Logo.tsx`

- **Now:**
  - White sticky bar, 76 px.
  - The logo sits on a white plate that hangs below the bar.
  - Six links inline from 1280 px; a drawer below that.
  - Language pill.
- **Layout:**
  - Logo at the inline start. Links follow, with 40 px between them. The language switch sits at the inline end.
  - 76 px desktop, 64 px mobile.
  - Keep the hanging logo plate: the published and source sites both use it, so it's an established brand element. Reduce its overhang on mobile so it doesn't cover the hero heading.
- **Hierarchy:** logo → current page → other links → language.
- **Visual:**
  - Links are 16 / 600 navy.
  - The current page gets a 3 px `blue` underline (already implemented).
  - After scrolling, a 1 px `line` border appears (current).
  - No CTA button in the header. Med&'s two header CTAs compete with each other; Med Dose's conversion points are in the page.
- **Imagery:** none.
- **Mobile:**
  - A 44 px menu button at the end, next to the language pill.
  - The drawer has 56 px rows and 18 px links.
  - Esc closes it (current). Closing on navigation and keeping focus inside while open were added in Phase 3.
- **Ref:** Kohl & Frisch (short, audience-led labels). Avoid YIACO's 12 px uppercase grey links.

## 2. Home hero

`Hero.tsx`

- **Now:**
  - Navy band, white H1, lead, primary "Explore our capabilities" (to the home Capabilities section) and secondary "Partner with us" (to the home Partnerships section).
  - The existing 3D render of unbranded capsule packs, vials and cartons is the hero image.
- **Layout:**
  - Split 6 + 6 on desktop: text at the start, image at the end.
  - The block is at least 640 px high on desktop, with the text vertically centred.
  - Mobile stacks text, then buttons, then the image (4:5 capsule, centred, max 272 px wide).
- **Hierarchy:** H1 "نربط الأسواق العالمية بالسوق السعودي" (hero scale: AR 50 / EN 56) → lead (20 px, white/85) → buttons.
- **Visual:**
  - Navy background, no gradient.
  - The image takes the **signature capsule crop: the only one on the whole website** (4:5 at every width). It is the existing 3D render, shown as a contained image beside the text. No gradients, image overlays or full-bleed masked backgrounds.
  - Primary button: white with navy text. Secondary: white outline.
- **Imagery:** unbranded product and packaging (the current render qualifies). No people, no DNA.
- **CTAs:**
  - The primary goes to the home Capabilities section (current).
  - The secondary goes to the home Partnerships section (current), whose button then opens the form with the topic pre-selected.
  - Both are visible without scrolling at 390 × 844.
- **Mobile:**
  - H1 at 32 px (AR).
  - Buttons go full width and stack, primary first.
- **Ref:** Med& (headline, one sentence, a clear CTA); Kohl & Frisch (one idea). Avoid YIACO's legal-name hero and Med&'s collage.

## 3. Company overview (home)

`CompanyOverview.tsx` (summary mode)

- **Now:** a capsule image at the end; H2, text, milestones 2020 and 2024 in blue, and a "More about the company" link.
- **Layout:**
  - Split 7 (text) + 5 (image).
  - The milestones sit in a row with 64 px between them, under the text.
- **Hierarchy:** H2 → paragraph (lead size) → figures (2020, 2024 at 64 px in `blue`, labels below) → text link.
- **Visual:**
  - White background.
  - The image is a **4:3 rectangle with a 16 px radius** (now a capsule). The capsule crop is reserved for the home hero.
- **Imagery:** vials or cartons, unbranded (current render).
- **CTA:** a standalone text link (teal underline) to the About page.
- **Mobile:** the image goes under the text at 4:3. The figures stay in one row (both fit at 48 px).
- **Ref:** YIACO's "Who we are" proximity of facts to the summary. The figures follow the design system's verified-only rule.

## 4. Capabilities (home)

`Capabilities.tsx`

- **Now:** a heading block, then a two-column list of five capabilities (title + text), each linking to its section on the capabilities page.
- **Layout:** the **numbered index** pattern from the published site:
  - heading block in 4 columns;
  - a list of five rows in 8 columns, each row showing number, title and short text;
  - divided by 1 px `line`.
- **Hierarchy:** H2 + lead → rows: "01" (`teal-text`, 22 px / 600) → title (H3, navy, link) → text (ink).
- **Visual:**
  - Tint background.
  - No cards. On hover the row title gets its teal underline and the row background becomes white.
  - The published site's first-row navy panel is not used; all rows are equal.
- **Imagery:** none. This is an index.
- **CTAs:** each title links to `capabilities/#id` (current). One closing text link, "Capability details".
- **Mobile:** single column. The number sits above the title.
- **Ref:** the published Med Dose home (01–05 numbering); Kohl & Frisch's checklist scannability.

## 5. Business model (home)

`BusinessModel.tsx` (uses the flow from `OperatingFlow.tsx`)

- **Now:** heading and text, then the flow diagram (manufacturer → Med Dose with 3PL → government sector) and a link.
- **Layout:**
  - The heading block runs full width (text max 38rem).
  - The **diagram spans all 12 columns**: three nodes with two teal connectors.
- **Hierarchy:** H2 → lead → diagram → text link "Business model details".
- **Visual:**
  - White background.
  - The Med Dose node is navy (white text) and slightly larger. Partner nodes are white with `line` borders. The 3PL node sits inside the navy node in a white inner card.
  - Connectors are 2 px teal arrows that flip in RTL.
- **Imagery:** none. The diagram is the image.
- **CTA:** a text link to the business model page.
- **Mobile:** the nodes stack vertically with down arrows; the 3PL card stays inside the Med Dose node.
- **Ref:** Med& process steps (making the operation visible). Avoid Kohl & Frisch's facility map: Med Dose has no facilities.

## 6. Why Med Dose

`WhyMedDose.tsx`

- **Now:** a navy band with an H2 and three items (title + text), divided by lines.
- **Layout:** H2 at the start, then three columns (4 + 4 + 4), with 1 px white/15 dividers between columns.
- **Hierarchy:** H2 (white) → item title (H3, white) → text (white/85).
- **Visual:**
  - Navy band, square edges.
  - A small teal rule (32 × 3 px) above each item title as the only accent (teal on navy: 4.58:1).
  - No icons.
- **Imagery:** none.
- **CTA:** none. The next section is the partnership invitation.
- **Mobile:** items stack with horizontal dividers.
- **Ref:** Med&'s "why partners choose" intent, reduced from six claims to Med Dose's three verified ones.

## 7. Partnerships (home)

`Partnerships.tsx`, `InvitationPanel.tsx`

- **Now:** a teal band (navy text) with the H2, text and button, plus a white inner card listing the scope and the SFDA note.
- **Layout:** the band holds two columns: invitation (start) and the white scope card (end).
- **Hierarchy:** H2 → lead → primary button → the card: H3 "Scope of collaboration" → two scope items → the SFDA note in `muted`.
- **Visual:**
  - `teal` band, radius reduced to **24 px** (from 32 / 48).
  - Navy primary button; the inner card at 12 px radius.
  - This is the page's **only** teal band.
- **Imagery:** none.
- **CTA:** "Contact us about a partnership" opens the contact form with the partnership topic pre-selected (current).
- **Mobile:** the card goes under the invitation, and the button goes full width.
- **Ref:** Kohl & Frisch and Med& closing contact bands; Med&'s audience-specific CTA wording.

## 8. Contact (home)

`Contact.tsx`, `ContactForm.tsx`

- **Now:** a tint section with the heading and text at the start, and the form card at the end.
- **Layout:** split 5 (heading, text, guidance) + 7 (form on a white card).
- **Hierarchy:** H2 → text → guidance (`muted`) │ form: topic → name / organisation (two columns ≥768) → email → message → submit.
- **Visual:**
  - Form fields per the design system (52 px, `field` border, 8 px radius).
  - The card is white with a `line` border and a 12 px radius.
  - The status message uses the success, warning or danger styles.
- **Imagery:** none.
- **CTA:** "Send inquiry" (primary). On narrow screens it's full width.
- **Mobile:** the form goes under the text, and every field is full width.
- **Ref:** Med&'s topic-first form (already the pattern here); YIACO's enquiry-type field.

## 9. About page

`AboutPage.tsx`: `PageHeader`, `CompanyOverview` (detailed), `MissionVision`, `Operations`, `ClosingInvitation`

- **Page header** (shared by all inner pages; see also section 12):
  - navy band, H1 and lead at the start, optional image at the end;
  - inner H1 scale; the image is a **rectangle with a 16 px radius**, 2:1 on desktop and 3:2 on mobile (now a capsule; no inner page uses the capsule crop);
  - the About header has no image (current), which stays.
- **Company overview (detailed):**
  - split 7 + 5;
  - H2 "Our background and areas of business", the milestones, then "Areas of business" as a divided list;
  - image at 4:3, 16 px radius (now a capsule).
- **Mission and vision:**
  - now: two columns on tint, each an H2 and the statement in navy at 20 px;
  - recommended: keep the two columns and the H2 level; place each in a white card (6 + 6, 12 px radius, `line` border) so the two statements read as a pair.
- **Operations:**
  - the index pattern (4 + 8): the H2 and link at the start, three divided rows (sales channel, teams, warehousing) at the end.
- **Closing band:** the teal band (single band, no card), "Working with manufacturers", linking to the partnerships page.
- **Mobile:** every split stacks; cards stack.
- **Ref:** YIACO's About structure (mission, vision, structure as separate, scannable blocks). Avoid governance pages Med Dose has no content for.

## 10. Capabilities page

`CapabilitiesPage.tsx`

- **Now:** a page header with an image; an area index (navigation list) beside the five capability sections; each section has a title, detail, activities (pills) and an optional note; then the closing band.
- **Layout:**
  - Index 4 columns, **sticky** at the inline start on desktop (top offset = header height + 24 px).
  - Content 8 columns. Each capability is a section separated by 1 px `line`, with 64 px between them.
- **Hierarchy per capability:**
  - number "01" (`teal-text`);
  - H2 (section scale);
  - detail (lead);
  - "Activities" as a divided list. Replace the current pills: the design system keeps pill shapes for buttons and the language switch, and a list reads better in Arabic;
  - the SFDA note (supporting text, `muted`, with a 4 px `line` start border).
- **Visual:**
  - White background.
  - The index highlights the capability in view with a 3 px `blue` start border.
  - No cards.
- **Imagery:** the page header image (rectangular, 16 px radius). None inside the sections.
- **CTA:** the closing band "Your product in the Saudi market" → partnership form.
- **Mobile:**
  - The index becomes a horizontal, scrollable list of anchor links under the page header (not sticky).
  - Each section stacks.
- **Ref:** YIACO's division-page template (overview → activities → note), with clearer hierarchy; Kohl & Frisch's scannable lists.

## 11. Business model page

`BusinessModelPage.tsx`: `OperatingFlow`, `NupcoBusiness`, `Responsibilities`

- **Operating flow:**
  - the full-width diagram (as on the home page, section 5) under an H2 "From manufacturer to healthcare" and lead;
  - this is the page's centrepiece: give it 120 px above and below.
- **NUPCO business:**
  - a navy band, split 5 + 7;
  - "2024" as a large figure (white, 120 px desktop / 72 px mobile, `aria-hidden` as now) at the start;
  - H2, text and the three work items as a divided list (white text, white/15 dividers) at the end.
- **Responsibilities:**
  - a real `table` (current) at full width inside a 12 px radius frame on white;
  - the header row in 15 px / 600 navy on tint;
  - rows divided by `line`;
  - the "3PL" owner marked with a teal underline (current), and Med Dose rows in plain navy.
- **Closing band:** "Discuss an opportunity for your product".
- **Mobile:**
  - the diagram stacks;
  - the table stays a table, with both columns kept: the text wraps, and there's no horizontal scroll at 390 px (check this);
  - the NUPCO figure goes above the text.
- **Ref:** Med& (process as the main content). Kohl & Frisch shows the risk of proof that doesn't apply (the facility map): Med Dose's proof here is its role table.

## 12. Partnerships page

`PartnershipsPage.tsx`: `PageHeader` (with button), approach + scope (`ContentCard`), roles (`DetailList`), `PartnershipInquiry`

This is the manufacturer page: Med Dose's equivalent of Kohl & Frisch's "Manufacturer Services" and Med&'s "Manufacturers".

- **Page header:**
  - navy band, H1 "Strategic partnerships", lead and the **white primary button** "Contact us about a partnership" (current, `onDark`);
  - image as a rectangle with a 16 px radius (now a capsule).
- **Approach:** split 5 + 7: the H2 at the start, the approach text at lead size at the end.
- **Scope of collaboration** (now in the same section as the approach, before the roles; keep that order):
  - two cards (6 + 6): registered medicines; eligible unregistered products;
  - both cards white with a `line` border (now: the first is tint, the second outlined; the difference carries no meaning).
- **Role in the Saudi market** (tint section): the **numbered path**:
  - four steps (Before market entry → Regulatory pathway → Reaching the buyer → Supply), each "01"–"04" in `teal-text`, with an H3 and text;
  - steps joined by a 2 px teal line (horizontal ≥1024, vertical below);
  - an ordered list (`ol`);
  - the SFDA note under the steps (where it is now), as supporting text in `muted`.
- **Partnership inquiry:**
  - the teal band with the white checklist card ("What to include", four items) and the primary button;
  - it ends the page (no extra closing band).
- **CTA placement:**
  - top (page header) and bottom (inquiry band). Both go to the form with the topic pre-selected;
  - no third CTA in between, because the page is short.
- **Mobile:** steps stack with a vertical connector; the cards stack.
- **Ref:** Med& "From first conversation to active distribution" (steps) and the mid/closing CTA; Kohl & Frisch's specific CTA wording.

## 13. Contact page

`ContactPage.tsx`: `PageHeader`, `Contact` (topics + form)

- **Page header:** navy, H1 "Contact us" and lead. No image, so the page goes straight to the form.
- **Layout:** split 5 + 7:
  - at the start, "Inquiry topics" as three divided items (title + text) and the guidance note;
  - at the end, the form card ("Inquiry form").
- **Visual:**
  - as in section 8;
  - the selected topic in the form matches the three topics listed (partnership, government or institutional, business) plus "Other topic".
- **Contact details:** the content has no phone, email or address. Don't add any until the client supplies verified details (Med&'s placeholder phone number shows the risk).
- **CTA:** "Send inquiry".
- **Mobile:** the form comes first and the topics follow (current, deliberate: the visitor reaches the form without scrolling past text). The form is full width.
- **Ref:** Med& contact (topic first, details beside the form); YIACO (enquiry type).

## 14. Footer

`Footer.tsx`

- **Now:** a navy band with the logo plate, site links, country and copyright.
- **Layout:**
  - the logo plate at the start, the links in one row (desktop) or two columns (mobile);
  - a 1 px white/15 divider, then the legal row: copyright at the start, country at the end.
- **Visual:**
  - white/85 text (10.24:1), links in white 600, a 2 px teal underline on hover;
  - 64 px block padding (48 px mobile).
- **Imagery:** the logo only.
- **CTA:** none. The page's closing band comes right before the footer.
- **Ref:** Kohl & Frisch's compact footer. Avoid Med&'s second catalogue in the footer.

## 15. Not-found page

`NotFoundPage.tsx`: the page header (navy, H1 and text), with a primary white "Back to home" button. No image. It appears here for completeness.

---

## Consistency checklist

- **Teal band:** at most one per page (home: Partnerships, just before Contact; inner pages: the closing band or the inquiry band, last before the footer; none on Contact).
- **Capsule crop:** exactly one on the whole site, the home hero image. Every other image is rectangular with a 16 px radius. Pills only for buttons and the language switch.
- **Numbers:** "01"–"05" (capabilities), "01"–"04" (partnership path), the years 2020 and 2024. Nothing else.
- **CTAs:**
  - only two actions exist sitewide: *explore* (capabilities, details pages) and *contact about a partnership / send inquiry*;
  - every partnership CTA pre-selects the topic.
- **Both languages:** every section is checked in Arabic and English at 390 / 768 / 1024 / 1440 px.

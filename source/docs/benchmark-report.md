# Benchmark report

Phase 2 research for the Med Dose (جرعة دواء) website. Inspected on 21 December 2026.

## How the research was done

- Each site was opened in a real browser (Chromium through Playwright) at 1440 × 900 (desktop) and 390 × 844 (mobile, iPhone user agent).
- After loading, each page was scrolled from top to bottom so that content loaded on scroll appeared.
- Text, headings, navigation, forms, fonts and colours were read from the rendered page, not from the site's own descriptions of itself.
- Contrast ratios were calculated with the WCAG 2.x formula from the colour values the browser reported.
- Screenshots are in [`benchmark/`](benchmark/).
- Every finding below is a **direct observation** unless it is marked otherwise. No third-party case studies were used.
- Only analytics and sharing scripts (Google Tag Manager, Cloudflare Insights, ShareThis) were blocked during the captures. They don't change the layout.

| Reference | Pages inspected | Status |
|---|---|---|
| YIACO Medical Company | [Home](https://www.yiaco.com/), [Arabic home](https://www.yiaco.com/ar/), [Pharma & Medical Division](https://www.yiaco.com/pharma-medical-division/), [Contact](https://www.yiaco.com/contact/) | Inspected |
| Kohl & Frisch | [Home](https://kohlandfrisch.com/), [Manufacturer Services](https://kohlandfrisch.com/manufacturer-services/), [Our Network](https://kohlandfrisch.com/our-network/), [Contact](https://kohlandfrisch.com/contact/) | Inspected |
| Med& | [Home](https://medand.ae/), [Manufacturers](https://medand.ae/manufacturers), [About](https://medand.ae/about), [Contact](https://medand.ae/contact) | Inspected |
| Kerry Pharma | https://kerrypharma.com.hk/ and https://www.kerrypharma.com.hk/ | **Not inspected.** The address did not resolve over two separate network paths (the session proxy returned 502; a separate fetch service reported that the domain does not exist). No findings are reported for it. |

No extra references were added. Adding one would need its hosts allowed in the session's network, and it's listed as an open decision in [section 6](#6-open-questions).

---

## 1. YIACO Medical Company (Kuwait)

A listed company (K.S.C.P.) with seven divisions: pharma and medical, home medical equipment, a medical centre, hospital and patient care, animal health and crop protection, retail pharmacies, and an online shop.

![YIACO home, desktop](benchmark/yiaco-home-desktop.jpg)

### Observed

- **First screen:** the only headline is the legal name, "YIACO Medical Company K.S.C.P.", in white. It sits on a stock photo of a doctor with overlaid molecules, DNA lines and hexagon icons. There is no value statement and no call to action (CTA) in the hero.
- **Navigation:**
  - Seven uppercase items: Home, About Us, Divisions, Media, Careers, Online Med Shop, Contact Us.
  - The menus go deep. About has seven children, including Board of Directors, Committees and Corporate Governance.
  - The nav text is 12 px bold grey, at about 3.7:1 contrast. That fails 4.5:1 for text of that size.
- **Home structure:**
  - Seven division cards of equal weight, alternating outlined and solid blue (`#005696`), each with "Read more".
  - Then "Who We Are?", then a "YIACO Med Shop" panel with retail perks ("Free shipping", "Fast delivery", "Free returns") and a cartoon doctor.
- **Division detail page** ([screenshot](benchmark/yiaco-pharma-division-desktop.jpg)):
  - A description, then sub-sections (OTC, Business Development, Medical Equipment), a list of "Major Customers" (for example the Ministry of Health), "Main Partners", and a large logo wall of principals.
  - The proof is concrete, but it is presented as long, undifferentiated text and bullet lists.
- **Contact:** address, opening hours, email, phone, and a form with Name, Email, Enquiry type, Subject and Message.
- **Type and colour:**
  - Open Sans throughout: body 16/25.6 px, page H1 27 px. The heading scale is weak.
  - Corporate blue `#005696` is 7.58:1 on white. Panels are dark slate `#273647`. Radii are 4 px.
- **Arabic:**
  - An Arabic site exists at `/ar/`, with `lang="ar"` and `dir="rtl"`.
  - Its main right-to-left stylesheet (`flatsome-main.min-rtl.css`) **returns 404 from the server** (checked directly), so the Arabic layout breaks. See [Arabic desktop](benchmark/yiaco-ar-home-desktop.jpg): oversized logos, empty dark blocks, and the menu rendered as a plain list at the bottom.
- **Mobile:** hamburger, centred logo and search. The hero keeps only the company name ([screenshot](benchmark/yiaco-home-mobile.jpg)).

### What works and why

- Governance pages (chairman's message, board, structure) answer the questions an institutional buyer or regulator asks about who stands behind the company.
- The division pages follow a repeatable template: overview, activities, customers, partners. Repetition makes a long site predictable.
- Named customers and principals are the strongest proof on the site, because they are specific and checkable.

### What could be better

- The hero states no value and offers no next step.
- Equal-weight cards don't tell the visitor which business matters most.
- Retail and e-commerce messages sit next to B2B content.
- The navigation is small, uppercase and low-contrast.
- Clichéd medical imagery (doctor, DNA, floating icons).
- A broken Arabic experience.

### Transferable to Med Dose

- **Detail-page template:** what we do → activities → who we serve → regulatory note. It fits Med Dose's five capabilities, each with title, detail and activities.
- **A place for proof**, ready for verified customers or principals once the client approves names. Until then, no proof wall is shown.
- **Arabic and English at parallel URLs.** Med Dose already has this; the lesson is to test the Arabic build as carefully as the English one.

### Don't copy

- Legal-name-only heroes.
- Retail perks, shop links and pharmacy locators. Med Dose isn't a pharmacy.
- Doctor and DNA stock imagery.
- Seven-way division grids.
- Small uppercase grey navigation.

---

## 2. Kohl & Frisch (Canada)

A full-line pharmaceutical distributor established in 1916, with seven distribution centres (as the site states).

![Kohl & Frisch home, desktop](benchmark/kohlandfrisch-home-desktop.jpg)

### Observed

- **First screen:**
  - The H1 is "Delivering Healthcare Across Canada", set in two weights (Gotham bold, then light), centred on a blue-tinted photo of bottles on a production conveyor.
  - The hero has no CTA.
  - Directly below it, an **audience strip** of five line icons: Retail Pharmacies, Hospitals, Manufacturers, Long-Term Care, Specialty Pharmacy.
- **Navigation:**
  - About, Customer Services, **Manufacturer Services**, Our Network, Careers, Contact.
  - A utility bar holds Customer Login, Manufacturer Login and FR. The information architecture is split by audience.
- **Manufacturer Services page** ([screenshot](benchmark/kohlandfrisch-manufacturer-services-desktop.jpg)):
  - H2 "The Essential Link Between Manufacturers and Healthcare Providers".
  - A specific CTA, "Contact A Manufacturer Relations Representative".
  - A six-item checklist, "The Kohl & Frisch Advantage".
  - A closing contact band.
- **Network page:** a map of Canada with distribution-centre dots, plus "the only Canadian-owned national full-line distributor".
- **Home page:** "Coast to Coast for More Than 100 Years" with a video. Giant faint watermark words ("Network", "100 Years") sit behind the sections ([full page](benchmark/kohlandfrisch-home-full-desktop.jpg)).
- **Contact:** HQ address, two phone lines (general and customer support), and a form with Name, Email, Phone (optional), Subject, Pharmacy Name, City, Province and Message. The form is aimed at pharmacies.
- **Type and colour:**
  - Gotham (a licensed font). H1 64/70 px at weight 400. Body 18/30 px.
  - The body text is grey `rgb(123,133,145)`, at **3.75:1, below AA** for normal text.
  - The accent teal is `#00ABC2`. White text on the teal buttons is **2.76:1, which fails**.
  - Buttons are pills.
- **Languages:** French at `/fr/`.
- **Mobile:** hamburger. The audience icons fall into two columns ([screenshot](benchmark/kohlandfrisch-home-mobile.jpg)).

### What works and why

- **Audience-first architecture.** A manufacturer finds "Manufacturer Services" in the main nav and lands on a page written to them: their problem, the company's role, one named contact path. That shortens the route to conversion.
- **A short, confident headline** with a single idea, set large with generous space.
- **Scannable advantages.** A checklist reads faster than paragraphs for B2B buyers comparing partners.
- **The same closing contact band** on every inner page gives each page a predictable end.

### What could be better

- Body text and button contrast fail WCAG.
- The watermark words are decoration without meaning.
- The icon strip uses generic healthcare line icons.
- The contact form only suits pharmacies, so a manufacturer has no matching fields.

### Transferable to Med Dose

- **A manufacturer path in the main navigation.** Med Dose's "Partnerships" page plays this role. Make it the clear home for manufacturers, with one specific CTA.
- **One CTA per page**, worded for the action ("Contact us about a partnership" already follows this).
- **The same closing band** on inner pages (`ClosingInvitation` already exists).
- **A single-idea hero headline.** Med Dose's new H1 "نربط الأسواق العالمية بالسوق السعودي" fits this.

### Don't copy

- The distribution-centre map and network claims. Med Dose outsources warehousing to 3PL providers and has no facilities to show.
- Login portals.
- Watermark words.
- A teal accent under white text.
- Pharmacy-specific form fields.

---

## 3. Med& (United Arab Emirates)

A pharmaceutical marketing and distribution company in Dubai. Of the four, its business is the closest to Med Dose's: market entry for international manufacturers, regulatory coordination and distribution.

![Med& home, desktop](benchmark/medand-home-desktop.jpg)

### Observed

- **First screen:**
  - An eyebrow pill, "Reliable Solutions for Healthcare Supply".
  - H1 "Advancing healthcare across the UAE" (Outfit 73.6 px, weight 700), a one-sentence subhead, and one CTA, "Partner With Us".
  - The header carries two CTAs: "Become a Supplier" (text) and "Partner With Us" (gradient pill).
  - The background is a 3D DNA render with floating category chips and stat cards ("2 Markets served", "6 Product categories", "5 step process").
- **Navigation:** Home, About, Services (4), Products (6 categories), Company (Manufacturers, Regulatory & Compliance, Supply Chain & Logistics, Healthcare Partners, News & Insights, Careers), Contact.
- **Manufacturers page** ([screenshot](benchmark/medand-manufacturers-desktop.jpg)):
  - H1 "Your bridge to the UAE & GCC healthcare market".
  - "What we bring to your brand" as six cards.
  - **"From first conversation to active distribution"** as five numbered steps: Product Evaluation, Market Planning, Regulatory Coordination, Marketing & Distribution, Growth & Expansion.
  - A mid-page CTA, "Ready to discuss your product in the UAE?" → "Start a Conversation".
  - A dark closing band that repeats both CTAs on every page.
- **Home page:** four divisions, six "why" pillars, a five-step process, a product catalogue, a scrolling strip of customer segments, a video section and an FAQ ("Is Med& compliant with UAE regulations?" and others).
- **Contact** ([screenshot](benchmark/medand-contact-desktop.jpg)):
  - H1 "Let's build something enduring together".
  - Office, email and phone cards.
  - A form that starts with **topic chips** (Partner With Us, Become a Supplier, Request Supply, Careers, General Enquiry), then Full name, Company, Email, Phone and Message.
- **Type and colour:**
  - Outfit headings and Plus Jakarta Sans body (16/24 px; 18/29 px for paragraphs).
  - Body text `#47606E` is **6.63:1, good**. Ink `#0B2230` is 16.3:1.
  - White text on the light end of the blue-to-green gradient buttons is **about 2.7:1, which fails**.
  - Radii: 28 px cards, plus 16, 12 and pills. Heavy rounding everywhere.
- **Motion:**
  - Content reveals as you scroll. In the full-page capture, large parts of the home page stayed blank even after the page was scrolled ([full page](benchmark/medand-home-desktop.jpg) shows the first screen only).
  - On the About page the mission and vision text was captured mid-blur.
  - The content depends on the animation completing.
- **Credibility signals:** the contact page and the page's structured data give the phone number as "+971 (0) 4 000 0000" / "+97140000000", which looks like a placeholder. Counts such as "11+ industries" are not explained.
- **Languages:** no Arabic version or language switch was found.
- **Mobile:** a floating rounded header, plus a fixed WhatsApp button that overlaps content ([screenshot](benchmark/medand-home-mobile.jpg)).

### What works and why

- **The manufacturer journey as numbered steps.** It answers "what happens after I contact you?", which lowers the risk of the first contact.
- **A topic-first contact form.** It routes the inquiry before asking for details, so different audiences share one form without confusion. Med Dose's form already starts with an inquiry topic and pre-selects "partnership" from partnership CTAs.
- **Eyebrow labels** ("MANUFACTURERS", "HOW IT WORKS") give context above each heading.
- **Readable body text** with enough contrast and a comfortable measure.
- **An FAQ** that deals with regulatory concerns in the buyer's own words.

### What could be better

- Too many devices compete: gradients, DNA, chips, stat cards, a marquee and a floating button.
- Unverifiable numbers and placeholder contacts undermine trust.
- Content that depends on reveal animations can stay invisible.
- No Arabic version, which matters across the GCC.

### Transferable to Med Dose

- **A numbered process for the partnership path.** Med Dose's `roles` (before market entry → regulatory pathway → reaching the buyer → supply) are already four ordered steps.
- **Eyebrow labels**, in a text-safe teal shade (see the design system).
- **A mid-page CTA on the partnerships page**, plus the closing band.
- **An FAQ**, only if the client supplies approved answers. Content is not to be invented.

### Don't copy

- Gradients, DNA renders, floating chips and the stat-card collage.
- Counts that can't be verified.
- A product-category catalogue (Med Dose does not market consumer categories).
- "Become a Supplier" as a second, competing primary path.
- WhatsApp floating buttons.
- Content hidden until an animation runs.
- 28 px rounded cards everywhere.

---

## 4. Cross-reference: patterns and principles

| Topic | YIACO | Kohl & Frisch | Med& | Decision for Med Dose |
|---|---|---|---|---|
| Hero | Legal name, no CTA | One-idea headline, no CTA | Headline + subhead + 1 CTA, busy background | Headline + one sentence + primary and secondary CTA. Calm image, no collage |
| Manufacturer path | Hidden in a division page | Main-nav page + named CTA | Main-nav page + 5 steps + repeated CTA | "Partnerships" is the manufacturer page: steps, scope, one CTA, closing band |
| Proof | Named customers and principal logos | History, network, CEO | Unverified counts | Verified facts only: 2020, NUPCO since 2024, SFDA pathways, 3PL model. Room for approved names later |
| Process | None | None | 5 numbered steps | Existing manufacturer → Med Dose → government healthcare flow, plus a numbered partnership path |
| Contact | Generic form | Pharmacy form | Topic chips → fields | Keep topic-first, with pre-selection from CTAs |
| Body text contrast | Black, fine | **3.75:1, fails** | 6.63:1, good | Ink `#39577C` (7.42:1) |
| Accent under white text | Blue, fine | **Teal 2.76:1, fails** | **Gradient about 2.7:1, fails** | Teal never under white text. Navy on teal (4.58:1) |
| Radii | 4 px | Pills | 28 px everywhere | Small radii; pills only for buttons and the language switch; one capsule image on the whole site (home hero) |
| Arabic | Exists, **broken (404 RTL CSS)** | n/a | Missing | Arabic-first, both languages tested equally |
| Motion | Slider | Video | Scroll reveal that can hide content | No content hidden by animation |

### Lessons that apply to all four

1. **One audience, one path.** The strongest pages (Kohl & Frisch and Med& manufacturer pages) speak to one audience with one action.
2. **Specific beats impressive.** Named, checkable facts (YIACO's customers) build more trust than counts and adjectives (Med&).
3. **Accent colours fail most often in buttons.** Two of the three sites put white text on a light accent colour.
4. **The Arabic experience needs the same quality control as the English one.**

## 5. The published Med Dose site, for reference

The published site at https://pixorademo.github.io/med_dos/ was captured the same way. It is the visual reference for colour.

- **Fonts:** Almarai 400 and 700, plus Inter Variable. Home H1 is 56 px at weight 700, body 20/36 px.
- **Radii:** pills, 20 px, 14 px, 10 px.
- **Home Capabilities:** a numbered 01–05 list, with the first item as a navy panel.
- **Motion:** it shares Med&'s problem. In a full-page capture the business-model and later home sections stayed blank, because their entrance animation (`data-enter`) waits for the section to scroll into view.

## 6. Open questions

- **Kerry Pharma:** the address doesn't resolve. If there's a correct URL, it can be inspected and added.
- **Extra references:** up to two more can be added on request. Their hosts would have to be allowed in the session's network settings first.

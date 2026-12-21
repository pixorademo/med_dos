# Phase 1: technical audit

Repository `pixorademo/med_dos`, branch `claude/relaxed-thompson-0fx59u`, starting at commit `09213de`.
Audit date: 2026-12-21. Scope: technical only. No design, content, route or feature changes.

## 1. Summary

- **The source builds and works, but it is not the published site.** `source/` type-checks, builds and
  prerenders all 12 pages with no errors, and every automated check passed (one test's own mistake was checked by hand).
  It cannot reproduce the published root: the brand colours, fonts, logo, icons, motion, images and one home
  section differ. The text, headings, titles, descriptions, routes, sitemap and robots.txt match exactly.
- **Four confirmed bugs were fixed in `source/`.** Two were High: the dev server could not render styles, and a contact
  endpoint on another domain was blocked by the Content Security Policy. Two were Low. The production
  HTML and CSS output is unchanged by the fixes (verified byte for byte, apart from the JavaScript bundle's name).
- **Recommendation:** make `source/` the authoritative development codebase. The published root is build output
  with no source behind it; keep it as the visual reference until the open decisions in section 8 are made.

## 2. Repository and architecture

```
/                     Published site, served by GitHub Pages from main (build output, no source)
  index.html, about/, capabilities/, business-model/, partnerships/, contact/   Arabic pages
  en/…                English pages (same six)
  404.html            Hand-written standalone page (inline script and style)
  assets/             Bundle index-*.js (React app), index-*.css, 50 images and 15 font files
  branding/           Favicons and link-preview image
  robots.txt, sitemap.xml, site.webmanifest, favicon.ico
  .nojekyll           Needed by GitHub Pages; _headers and .htaccess are ignored there (verified live)
source/               Development source (restored from 5d2f7f0, made buildable in 09213de)
  index.html          Vite page template
  vite.config.ts      Base path, Content Security Policy (build only), aliases
  scripts/prerender.mjs  Static HTML for every page, 404.html, robots.txt, sitemap.xml
  public/             Copied to the build unchanged (branding, manifest, favicon.ico, host files)
  src/
    main.tsx          Hydrates prerendered pages, renders 404 afresh; router basename = BASE_PATH
    entry-server.tsx  Server render for the prerender step
    App.tsx           Routes: "/" (Arabic) and "/en" (English), the same six pages each, "*" = not found
    layouts/MainLayout.tsx   Skip link, header, <main>, footer; document title and scroll handling
    components/layout Header (sticky, mobile menu, Escape closes), Navigation, Footer, PageHeader
    components/sections  Page sections (Hero, Capabilities, ContactForm, …)
    components/ui     Button/ButtonLink/TextLink, form fields, SectionContainer, ImageContainer, Logo, LanguageSwitcher
    hooks/            useLanguage (language and direction from the URL), useInquiryDraft (form draft in
                      sessionStorage), useScrollManager (focus and scroll on navigation), useDocumentMeta
    data/             navigation.ts (paths, language helpers), capabilities.ts (anchor ids), images.ts
    translations/     ar.ts defines the shape; en.ts is typed against it (DeepString)
    styles/           Tailwind v4, tokens.css (colours, fonts, radii, spacing)
```

Language and direction come from the URL only: `/en/…` is English and LTR, everything else is Arabic and RTL.
`useLanguage` sets `lang` and `dir` on `<html>`. Layouts use logical utilities, so they flip with direction.

## 3. Source versus published site

Measured by building `source/` for GitHub Pages and comparing it with the files at the repository root.

| Area | Published root | `source/` build | Same? |
|---|---|---|---|
| Routes (12 pages, `/` Arabic, `/en/` English) | 12 | 12 | Yes |
| Page titles and meta descriptions | 12 | 12 | Yes, all identical |
| Headings (h1–h4) on every page | | | Yes, all identical |
| Visible text, inner pages (10) | | | Yes, identical |
| Visible text, home pages (2) | Capabilities as a numbered 01–05 list with activity tags | Capabilities as a list of sentences | No: same strings, different component |
| robots.txt, sitemap.xml, site.webmanifest, _headers, .htaccess | | | Yes, byte-identical |
| 404 page | Standalone HTML, finds the base folder by script | Prerendered app page, absolute base path | No (both work) |
| Navy / teal | `#082d5b` / `#00a896`, plus blue `#087c9b` | `#01204e` / `#018f94` | **No** |
| Fonts | Almarai (Arabic), Inter (Latin), 4 preloaded | IBM Plex Sans Arabic, Alexandria, none preloaded | No |
| Logo | SVG, portrait and landscape versions | One PNG (179 KB) | No |
| Icons | Lucide line icons (about 28 icon shapes, 14–31 SVGs per page) | Hand-drawn SVGs only (1–4 per page) | No |
| Motion | Entrance animation (`data-enter`), respects reduced motion | None | No |
| Home hero image | Responsive `<picture>`: mobile, tablet and desktop crops | One 2200 px image | No |
| Inner-page banners | Photographs (4 pages, 3 sizes each) | Navy band; 3D renders on 3 pages | No |
| Image and font files | 50 images (2.4 MB), 15 font files | 6 images, 12 font files | No (same-named images also differ) |
| Home page weight (desktop, measured) | 668 KB | 965 KB | No |

**Can the source reproduce the published site? No.** The newer source behind the published build was never
committed (its source was removed in `0bc5f06`). Recreating it would mean guessing, which this phase does not do.

## 4. Findings

### Fixed in this phase (confirmed, verified after the fix)

| Severity | Finding | Fix | Verification |
|---|---|---|---|
| High | The Content Security Policy in `index.html` also applied to `npm run dev`, which injects styles inline: the dev site rendered unstyled (Times New Roman, no header background) with CSP errors | The policy is now added to built pages only, by a plugin in `vite.config.ts` | Dev server renders styled with no console errors; built pages still carry the same policy |
| High | `connect-src 'self'` blocked any contact endpoint on another domain: 0 requests reached it, and visitors were told to check their internet connection | The endpoint's origin is added to `connect-src` at build time; an invalid value stops the build with a clear message | With a test endpoint: 200 shows "sent" and clears the form, 500 shows "could not be sent" and keeps the text; the submitted JSON is correct |
| Low | A link's preselected topic ("partnership") was applied again after a reload, replacing a topic the visitor had changed | Applied once per link click, remembered by navigation key | After a reload the visitor's topic stays; clicking the link again still preselects it |
| Low | `favicon.ico` exists at the published root but not in `source/public/`; publishing from source would delete it | Copied (byte-identical to `branding/favicon.ico`) | Present in the build |

### Open: need a decision or further work

| Severity | Finding | Evidence | Why not fixed here |
|---|---|---|---|
| Critical | `source/` cannot reproduce the published site (section 3) | Measured comparison | Needs the decision in section 8 |
| High | The brand colours differ between the two versions | Navy `#082d5b` vs `#01204e`; teal `#00a896` vs `#018f94` | Which palette is approved is a brand decision |
| Medium | GitHub Pages does not send the security headers in `_headers` and `.htaccess` | Live check: no X-Frame-Options, X-Content-Type-Options, Referrer-Policy or Permissions-Policy; assets cached for 600 s. The page's CSP meta tag still applies; HSTS is sent | Needs a host that supports headers (e.g. Cloudflare Pages, Netlify) |
| Medium | Source images are heavy and not responsive: logo PNG 179 KB, vials 179 KB; phones download desktop sizes | Home page 965 KB (published: 668 KB) | Changes image files, which is outside this phase |
| Medium | Published site only: the "Partner with us" hero link and the English About intro fall below WCAG AA contrast at some screen sizes (as low as about 2.8:1) | Measured in the earlier audit | The source design passes (lowest 11.4:1); fixing the published site would mean changing it |
| Low | No font preloading in the source (the published site preloads four fonts) | Measured | A performance change; better made with the final fonts |
| Low | The form shows "check your internet connection" for every failure, including server errors | Verified with a 500 response | That is content wording |
| Low | `capabilityIds` (5 anchors) is a separate list matched to `t.capabilities.items` by position | Lengths match now (5 and 5) | Works; a structural change for later |
| Low | The `BASE_PATH` cleanup is written twice (`vite.config.ts` and `prerender.mjs`) | Code review | Both are the same and tested; not worth a shared module |
| Info | The contact form sends nothing until `VITE_CONTACT_ENDPOINT` is set | Verified | Needs a form service (business decision) |

## 5. Dependencies and configuration

- 5 runtime and 8 development packages; every one is in use (the fonts through `src/styles/index.css`).
  `npm ci` installs from the lock file with **0 vulnerabilities** (`npm audit`).
- Newer major versions exist (React 19, Vite 8, TypeScript 7, @vitejs/plugin-react 6). No upgrade:
  there is no confirmed problem the upgrades would fix, and they would change the build.
- React 18.3.1 with React Router 7.18: supported combination. The published bundle also uses React 18.3.1.
- Tailwind CSS v4 needs modern browsers (by its documentation: Safari 16.4+, Chrome 111+, Firefox 128+). This also
  applies to the published site. Not tested on older browsers.
- Node 22.9+ is required (`--env-file-if-exists` in the build script). Tested with Node 22.23.
- Settings: `BASE_PATH`, `SITE_URL` and `VITE_CONTACT_ENDPOINT` are read from the environment or `.env` by every
  build step; `.env.example` documents all three. `.env` is git-ignored.
- Asset paths: absolute and prefixed with `BASE_PATH`; checked for every page with 0 missing files.

## 6. Files changed in this phase (all inside `source/`)

| File | Change | Reason |
|---|---|---|
| `vite.config.ts` | Content Security Policy plugin (build only), endpoint origin in `connect-src` | High findings 1 and 2 |
| `index.html` | Removed the CSP meta tag (now added by the build) | High finding 1 |
| `src/hooks/useInquiryDraft.ts` | Preselected topic applied once per link click | Low finding 1 |
| `public/favicon.ico` | Added, copied from the published root | Low finding 2 |
| `README.md` | Documented the policy and endpoint requirements | Keeps the docs true |
| `AUDIT.md` | This report | Deliverable |

Nothing outside `source/` was changed, and no file or dependency was removed.

## 7. Tests run (from `source/`, on the final state)

| Check | Result |
|---|---|
| `npm ci` | Passed, 0 vulnerabilities |
| `npm run typecheck` | Passed, 0 errors |
| `npm run build` (domain root) and with `BASE_PATH=/med_dos/ SITE_URL=…` | Passed: 12 pages, 404.html, sitemap.xml, robots.txt |
| `npm run build:preview` (single-page draft) | Passed; renders when opened from any folder |
| `npm run dev` and `npm run preview` | Both render the site styled, no console errors |
| Output compared with the build before the fixes | HTML identical apart from the JS bundle name; CSS, images and fonts identical |
| Static check of every link, image, srcset, CSS url, manifest and sitemap entry | 0 missing, 0 unused files, no duplicate titles or descriptions |
| 12 pages × 3 screen sizes, CSP on | 36 of 36: no console errors, failed requests, broken images or sideways scrolling; `lang` and `dir` right on every page |
| Accessibility scan (axe-core) on the same pages | 0 violations |
| Interaction tests (navigation, language switch, mobile menu, section links, form, 404, reduced motion) | 37 of 38 passed; the one failure is the test's own mistake, and the skip link was checked by hand and works |
| Form: preselected topic, values kept across a language switch, Enter submits, tab order, error focus and description, markup stays text | 6 of 6 passed |
| Form with an external endpoint (200 and 500 responses), invalid endpoint setting | Passed as described in section 4 |
| Unknown addresses in Arabic and English, served with status 404 | Right language, title and links; no errors |

The tests ran in Chromium (Playwright) against a local server that imitates GitHub Pages (`/med_dos/` prefix,
folder redirects, 404.html with status 404). Not tested: Safari and Firefox, real devices, and the live host
(the source has not been published).

## 8. Decisions needed

1. **Brand colours: decided 2026-12-21. The published site's palette is approved** (navy `#082d5b`, teal `#00a896`).
   **Applied 2026-12-21** in `src/styles/tokens.css`. It was more than a token swap, because the approved teal is
   lighter (contrast ratios calculated from the colour values):

   | Pairing | Source colours | Approved colours | WCAG AA needs |
   |---|---|---|---|
   | White text on teal (`InvitationPanel`: home partnerships, partnership inquiry, 3 closing bands) | 3.92:1 | 2.98:1 | 4.5:1, or 3:1 for large text |
   | Teal text on white (milestone years in `CompanyOverview`) | 3.92:1 | 2.98:1 | 3:1 (large text) |
   | Teal focus outline on white (`styles/index.css`) | 3.92:1 | 2.98:1 | 3:1 (non-text) |
   | Navy text on teal (the published site's pattern) | 4.07:1 | 4.58:1 | 4.5:1 |

   What was changed to keep contrast passing:
   - Teal panels (`InvitationPanel`): navy heading and text; the buttons on teal are the navy buttons.
     The partnerships page header (navy) keeps the white button.
   - Milestone years: blue `#087c9b` (4.81:1 on white).
   - Focus outline: navy (white on navy backgrounds, as before).
   - Current-page marker in the navigation: blue instead of teal.
   - Tokens also taken from the published site: blue `#087c9b`, tint `#f4f6f8`, line `#d3d9e1`,
     muted `#667d99`, ink `#39577c`; shadows use the new navy. `surface` is unused and unchanged.
   - Teal stays as decoration: link underlines, the operating-flow arrows, the success-message border.
   Checked: typecheck and build pass; axe-core (contrast included) reports no violations on all 12 pages
   at mobile, tablet and desktop widths.
2. **Published-only features to carry into the redesign:** Almarai and Inter fonts, the SVG logo, Lucide icons,
   entrance motion, responsive hero images, inner-page photographs, and the numbered Capabilities list. Each is
   missing from the source and has to be rebuilt deliberately, not copied from the minified bundle.
3. **Image optimisation:** whether to optimise the source images now (smaller logo, responsive sizes) or with the redesign's new images.
4. **Hosting:** whether to stay on GitHub Pages (no security headers, 10-minute caching) or move to a host that supports headers.
5. **Contact endpoint:** which form service receives inquiries.
6. **Publishing:** publishing the source build replaces the published site's look. It should wait until the above are settled.

## 9. Recommendation

Use `source/` as the authoritative development codebase. It is the only version that can be built, type-checked,
tested and changed safely, and its text, headings, routes and SEO metadata match the published site exactly.
Treat the published root as a frozen reference for the newer visual design, not as code to edit. The brand
colours are settled (section 8, item 1); settle the remaining decisions before the redesign starts.

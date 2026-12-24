# Med Dose website: source

Bilingual corporate site (Arabic first). React, TypeScript, Vite, Tailwind CSS v4, React Router.

This folder is the source. The repository root, one level up, is the **published site** that
GitHub Pages serves from `main`. Building here does not change the published site until the
output in `dist/` is copied to the root (see "Publishing").

> **Not yet the same as the published site.** This source was restored from commit `5d2f7f0`.
> The site published from the repository root was built later from newer source that was never
> committed: it has different fonts (Almarai and Inter instead of IBM Plex Sans Arabic and
> Alexandria), Lucide icons, entrance motion, and new pictures for the inner pages. The text in
> `src/translations` has been brought up to date with the published site; the visual
> differences have not.

```
npm ci
npm run dev        # local development at http://localhost:5173/
npm run typecheck  # TypeScript only
npm run build      # typecheck, build, then write every page as static HTML into dist/
npm run preview    # serve dist/ locally
npm run check      # browser checks on dist/: run it after every build, before publishing
```

Node 22.9 or newer.

`npm run check` opens all 12 pages at 390, 768, 1024 and 1440 px and looks for errors, broken images, sideways
scrolling, heading order, small touch targets and accessibility problems (axe, WCAG 2.2 AA). It then tests the links,
the menu, the language switch, Back and Forward, keyboard focus, the not-found page, printing and the inquiry form
(also on a slow connection and without JavaScript); it never sends an inquiry. It needs a Chromium: run
`npx playwright install chromium` once, or set `CHROMIUM_PATH`.

## Settings (environment variables or `.env`; see `.env.example`)
- `BASE_PATH`: the folder the site is served from. `/med_dos/` on GitHub Pages
  (`https://pixorademo.github.io/med_dos/`); leave empty on a domain of its own.
- `SITE_URL`: the public address without a trailing slash, e.g. `https://pixorademo.github.io/med_dos`.
  Adds canonical links, hreflang pairs, the link-preview image, `sitemap.xml` and the organization's URL.
- `VITE_CONTACT_ENDPOINT`: a full `https://` URL, or a path on the same site starting with `/`, that accepts
  a JSON POST with `topic`, `name`, `company`, `email`, `message` and `lang`. Until it is set, the form validates
  but tells visitors that nothing was sent. The build adds its origin to the Content Security Policy; a service
  on another domain must also allow the site's origin (CORS).

## Publishing to GitHub Pages
```
BASE_PATH=/med_dos/ SITE_URL=https://pixorademo.github.io/med_dos npm run build
```
Then replace the published files at the repository root with the contents of `dist/`
(keep `source/` and `.git`), and push to `main`.

## Structure
- `index.html`: the page template. The build adds each page's title, description, social tags and content.
- `public/`: copied as-is: favicons and the link-preview image (`branding/`, plus `favicon.ico`), `site.webmanifest`,
  and host settings (`.nojekyll` for GitHub Pages; `_headers` for Netlify or Cloudflare Pages;
  `.htaccess` for Apache). GitHub Pages ignores `_headers` and `.htaccess`.
- `src/translations/{ar,en}.ts`: all copy. `ar.ts` defines the shape; the build fails if `en.ts` does not match.
- `src/styles/tokens.css`: brand colors, type, radii and spacing. Components use these names, never raw colors.
- `src/components/ui`: buttons, fields, section wrapper, picture, logo. `components/sections`: page sections.
  `components/layout`: header, navigation, footer.
- `src/data`: routes and paths (`navigation.ts`), capability anchors and images. `src/seo.ts`: titles,
  descriptions and organization data.
- `scripts/prerender.mjs`: writes one static HTML file per page and language, `404.html`, `robots.txt`
  and `sitemap.xml`.

## Conventions
- Arabic is at the root (`/about/`), English under `/en/` (`/en/about/`). Build links with `to("about")`
  from `useLanguage()`. Paths end in `/`, because each page is a folder; hosts redirect the form without it.
- Use logical utilities (`ms-*`, `pe-*`, `start-*`) so layouts flip with direction.
- No inline `style` attributes: the built pages' Content Security Policy blocks them. Use classes.
  The policy is added at build time in `vite.config.ts`, not in `index.html`, so `npm run dev` can work.
- Teal on white is 3.9:1. Use it for shapes and large type, not small text.
- Company facts come only from the company profile. Do not add contact details, licenses or partner names
  until the company supplies them.

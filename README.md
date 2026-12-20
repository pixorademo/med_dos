# Med Dose website

Bilingual corporate site (Arabic first). React, TypeScript, Vite, Tailwind CSS v4, React Router.

```
npm install
npm run dev      # local development
npm run build    # typecheck, build, then write every page as static HTML into dist/
npm run preview  # serve dist/ locally
```

Node 22.9 or newer.

## Before launch
1. Copy `.env.example` to `.env`.
2. `VITE_CONTACT_ENDPOINT`: a URL that accepts a JSON POST with `topic`, `name`, `company`, `email`, `message` and `lang`. Until it is set, the form validates but tells visitors that nothing was sent.
3. `SITE_URL`: the public address. It adds canonical links, hreflang pairs, the link-preview image and `sitemap.xml`.
4. Host `dist/` on any static host. Each page is its own `index.html`; serve `404.html` for unknown paths.

## Structure
- `public/`: the favicon (the full approved logo, scaled) and `share.jpg` for link previews.
- `src/translations/{ar,en}.ts`: all copy. `ar.ts` defines the shape; the build fails if `en.ts` does not match.
- `src/styles/tokens.css`: brand colors, type, radii and spacing. Components use these names, never raw colors.
- `src/components/ui`: buttons, fields, section wrapper, picture, logo. `components/sections`: page sections. `components/layout`: header, navigation, footer.
- `src/data`: routes (`navigation.ts`), capability anchors and images. `src/seo.ts`: titles, descriptions and organization data.

## Conventions
- Arabic is at the root (`/about`), English under `/en` (`/en/about`). Build links with `to("about")` from `useLanguage()`.
- Use logical utilities (`ms-*`, `pe-*`, `start-*`) so layouts flip with direction.
- Teal on white is 3.9:1. Use it for shapes and large type, not small text.
- Company facts come only from the company profile. Do not add contact details, licenses or partner names until the company supplies them.

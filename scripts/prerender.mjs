/**
 * Writes one static HTML file per page and language into dist/, so search engines
 * and link previews get real content without running JavaScript.
 * Set SITE_URL (e.g. https://example.com) to also emit canonical, hreflang, share image and sitemap.xml.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const dist = join(process.cwd(), "dist");
const server = join(process.cwd(), "dist-server");
const { render, metaFor, organizationSchema, pageKeys, pathFor, alternatePath, languageOf } =
  await import(pathToFileURL(join(server, "entry-server.js")).href);

const site = process.env.SITE_URL?.replace(/\/+$/, "");
const template = await readFile(join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function page(path) {
  const lang = languageOf(path);
  const { title, description } = metaFor(path);
  const head = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${lang === "ar" ? "جرعة دواء" : "Med Dose"}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:locale" content="${lang === "ar" ? "ar_SA" : "en_US"}" />`,
    `<meta property="og:locale:alternate" content="${lang === "ar" ? "en_US" : "ar_SA"}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(organizationSchema)}</script>`,
  ];
  if (path === "/404") head.push(`<meta name="robots" content="noindex" />`);
  if (site && path !== "/404") {
    const ar = lang === "ar" ? path : alternatePath(path);
    const en = lang === "en" ? path : alternatePath(path);
    head.push(
      `<meta property="og:url" content="${site}${path}" />`,
      `<meta property="og:image" content="${site}/share.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<link rel="canonical" href="${site}${path}" />`,
      `<link rel="alternate" hreflang="ar" href="${site}${ar}" />`,
      `<link rel="alternate" hreflang="en" href="${site}${en}" />`,
      `<link rel="alternate" hreflang="x-default" href="${site}${ar}" />`,
    );
  }
  return template
    .replace(/<html[^>]*>/, `<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">`)
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(description))
    .replace("</head>", () => `  ${head.join("\n    ")}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
}

const paths = ["ar", "en"].flatMap((lang) => pageKeys.map((key) => pathFor(lang, key)));
for (const path of paths) {
  const file = join(dist, path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(path));
}
await writeFile(join(dist, "404.html"), page("/404"));
if (site) {
  const urls = paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join("\n");
  await writeFile(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`);
await rm(server, { recursive: true, force: true });
console.log(`Prerendered ${paths.length} pages${site ? " and sitemap.xml" : " (set SITE_URL for canonical, hreflang and sitemap)"}`);

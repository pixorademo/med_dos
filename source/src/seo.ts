import { translations } from "@/translations";
import { languageOf, pageOf, pathFor } from "@/data/navigation";

export function metaFor(pathname: string): { title: string; description: string } {
  const t = translations[languageOf(pathname)];
  const page = pageOf(pathname);
  return page ? t.meta[page] : { title: t.notFound.metaTitle, description: t.notFound.heading };
}

/** Facts from the company profile only. Add contact details here once the company supplies them. */
const organization = {
  "@type": "Organization",
  name: "Med Dose",
  alternateName: ["جرعة دواء", "Jaraa Dawa"],
  foundingDate: "2020",
  areaServed: { "@type": "Country", name: "Saudi Arabia" },
};

/**
 * Structured data for one page. With the public address: the organization, the site, the page and, on inner pages,
 * its breadcrumb, linked by @id. Without it (or on the not-found page) only the organization, because the rest needs full URLs.
 */
export function schemaFor(pathname: string, site?: string) {
  const page = pageOf(pathname);
  if (!site || !page) return { "@context": "https://schema.org", ...organization };
  const lang = languageOf(pathname);
  const t = translations[lang];
  const { title, description } = metaFor(pathname);
  const url = site + pathname;
  const home = site + pathFor(lang, "home");
  const orgId = `${site}/#organization`;
  const siteId = `${site}/#website`;
  const crumbId = `${url}#breadcrumb`;
  const inner = page !== "home";
  const types: Partial<Record<typeof page, string>> = { about: "AboutPage", contact: "ContactPage" };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...organization, "@id": orgId, url: `${site}/`, logo: `${site}/branding/favicon-512.png` },
      { "@type": "WebSite", "@id": siteId, url: `${site}/`, name: "Med Dose", alternateName: "جرعة دواء", inLanguage: ["ar", "en"], publisher: { "@id": orgId } },
      {
        "@type": types[page] ?? "WebPage",
        "@id": url,
        url,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
        ...(inner && { breadcrumb: { "@id": crumbId } }),
      },
      ...(inner
        ? [{
            "@type": "BreadcrumbList",
            "@id": crumbId,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: t.nav.home, item: home },
              { "@type": "ListItem", position: 2, name: t.nav[page], item: url },
            ],
          }]
        : []),
    ],
  };
}

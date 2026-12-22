import { translations } from "@/translations";
import { languageOf, pageOf } from "@/data/navigation";

export function metaFor(pathname: string): { title: string; description: string } {
  const t = translations[languageOf(pathname)];
  const page = pageOf(pathname);
  return page ? t.meta[page] : { title: t.notFound.metaTitle, description: t.notFound.heading };
}

/** Facts from the company profile only. Add contact details here once the company supplies them. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Med Dose",
  alternateName: ["جرعة دواء", "Jaraa Dawa"],
  foundingDate: "2020",
  areaServed: { "@type": "Country", name: "Saudi Arabia" },
};

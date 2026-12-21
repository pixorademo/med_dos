import type { Language, PageKey } from "@/types";

export const pageKeys: PageKey[] = ["home", "about", "capabilities", "model", "partnerships", "contact"];

const slugs: Record<PageKey, string> = {
  home: "",
  about: "about",
  capabilities: "capabilities",
  model: "business-model",
  partnerships: "partnerships",
  contact: "contact",
};

/**
 * Arabic lives at the root (/about/); English is prefixed (/en/about/), so search engines can index both.
 * Paths end in "/" because each page is a folder with its own index.html: static hosts redirect the form without it.
 */
export function pathFor(lang: Language, page: PageKey): string {
  const slug = slugs[page];
  return `${lang === "ar" ? "/" : "/en/"}${slug && `${slug}/`}`;
}

export const languageOf = (pathname: string): Language => (/^\/en(\/|$)/.test(pathname) ? "en" : "ar");

/** The page part of a path, without language prefix or trailing slash: "/en/about/" -> "/about". */
export const neutralPath = (pathname: string): string => pathname.replace(/^\/en(?=\/|$)/, "").replace(/\/+$/, "") || "/";

/** The page a path shows, whatever its language or trailing slash. */
export const pageOf = (pathname: string): PageKey | undefined =>
  pageKeys.find((key) => neutralPath(pathFor("ar", key)) === neutralPath(pathname));

/** The same page in the other language. */
export function alternatePath(pathname: string): string {
  const rest = neutralPath(pathname);
  return `${languageOf(pathname) === "ar" ? "/en" : ""}${rest === "/" ? "" : rest}/`;
}

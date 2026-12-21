import { Link, useLocation } from "react-router-dom";
import { alternatePath, pageOf, pathFor } from "@/data/navigation";
import { useLanguage } from "@/hooks/useLanguage";

/** A real link to the same page in the other language, so it can be opened, shared and indexed. */
export function LanguageSwitcher() {
  const { t, lang } = useLanguage();
  const { pathname } = useLocation();
  const other = lang === "ar" ? "en" : "ar";
  // An unknown address has no translation: offer the other language's home page.
  const target = pageOf(pathname) ? alternatePath(pathname) : pathFor(other, "home");
  return (
    <Link
      to={target}
      lang={other}
      hrefLang={other}
      title={t.language.label}
      className="inline-flex min-h-11 items-center whitespace-nowrap rounded-pill border border-line px-5 text-[0.9375rem] font-semibold text-navy transition-[border-color] duration-150 hover:border-navy"
    >
      {t.language.other}
    </Link>
  );
}

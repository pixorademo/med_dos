import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import type { Direction, Language, PageKey } from "@/types";
import { directionOf, translations } from "@/translations";
import { languageOf, pathFor } from "@/data/navigation";

interface LanguageContextValue {
  lang: Language;
  dir: Direction;
  t: (typeof translations)[Language];
  /** Path of a page in the current language, with an optional in-page anchor. */
  to: (page: PageKey, anchor?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** The URL decides the language. Direction is set on <html>, so layout flips together with content. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = languageOf(useLocation().pathname);
  const dir = directionOf(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, dir, t: translations[lang], to: (page, anchor) => pathFor(lang, page) + (anchor ? `#${anchor}` : "") }),
    [lang, dir],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

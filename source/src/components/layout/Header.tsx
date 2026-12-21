import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Logo } from "@/components/ui/Logo";
import { container } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";
import { Navigation } from "./Navigation";

/** White bar with the logo hanging below it at full size; the logo tucks into the bar on scroll. */
export function Header() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const compact = scrolled || open;
  return (
    <header className={`sticky top-0 z-30 bg-white transition-shadow ${scrolled ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}>
      <div className={`${container} relative flex h-header items-center justify-end gap-6 lg:gap-10`}>
        <Logo compact={compact} className="absolute start-5 top-0 sm:start-8" />
        <div className="hidden xl:block"><Navigation /></div>
        <div className="flex items-center gap-2.5">
          <LanguageSwitcher />
          <button
            ref={toggle}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-pill bg-navy text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      <div id="mobile-nav" hidden={!open} className="max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-t border-line bg-white px-5 pb-6 pt-2 shadow-raised sm:px-8 xl:hidden">
        <Navigation orientation="column" onNavigate={() => setOpen(false)} />
      </div>
    </header>
  );
}

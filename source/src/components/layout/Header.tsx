import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Logo } from "@/components/ui/Logo";
import { container } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";
import { Navigation } from "./Navigation";

const focusable = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * White sticky bar. The logo hangs below it on a white plate at the inline start and tucks into the
 * bar on scroll; the main navigation follows it and the language switch sits at the inline end.
 * Below 1280px the navigation moves into a drawer that keeps keyboard focus inside while open.
 */
export function Header() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A new page always closes the drawer, whichever way the visitor got there.
  useEffect(() => setOpen(false), [pathname]);

  // On close, focus goes back to the menu button if it was inside the drawer (or lost with it).
  // When the close comes from opening a new page, the scroll manager then moves focus to the content.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      return;
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    const active = document.activeElement;
    if (!active || active === document.body || drawer.current?.contains(active)) toggle.current?.focus();
  }, [open]);

  // While open: Escape closes, and Tab cycles between the menu button and the drawer's links.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !toggle.current || !drawer.current) return;
      const items = [toggle.current, ...drawer.current.querySelectorAll<HTMLElement>(focusable)];
      const first = items[0];
      const last = items[items.length - 1];
      const index = items.indexOf(document.activeElement as HTMLElement);
      if (index === -1) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && index === 0) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && index === items.length - 1) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // A tap or click outside the header closes the drawer.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element).closest("header")) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const compact = scrolled || open;
  return (
    <header className={`sticky top-0 z-30 bg-white transition-shadow ${scrolled || open ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}>
      <div className={`${container} relative flex h-header items-center`}>
        <Logo compact={compact} className="absolute start-5 top-0 sm:start-8" />
        {/* The plate is 228px wide on desktop; the links start 40px after it. */}
        <div className="ms-[calc(228px+2.5rem)] hidden xl:block"><Navigation /></div>
        <div className="ms-auto flex items-center gap-2">
          <LanguageSwitcher />
          <button
            ref={toggle}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-pill bg-navy text-white transition-[background-color] hover:bg-navy-hover xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <div
        ref={drawer}
        id="mobile-nav"
        hidden={!open}
        className="max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-t border-line bg-white shadow-raised xl:hidden"
      >
        <div className={`${container} pb-6 pt-2`}>
          <Navigation orientation="column" onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </header>
  );
}

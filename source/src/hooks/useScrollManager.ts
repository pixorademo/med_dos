import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { neutralPath } from "@/data/navigation";

const STORE = "med-dose-scroll";

function readPositions(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
  } catch {
    return {}; // storage unavailable
  }
}

/** Moves keyboard focus to a section without scrolling, so the next Tab continues from there. */
function focusOn(target: HTMLElement) {
  if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

/**
 * New page: go to the top and move focus to the content, so keyboard and screen reader users start there.
 * Anchor: go to the section, and focus it. Language switch: stay where the reader was.
 * Back and Forward: return to where the reader was on that page.
 */
export function useScrollManager() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const previous = useRef<string | null>(null);
  const entry = pathname + key;
  const current = useRef(entry);
  const positions = useRef<Record<string, number>>({});

  // Set before the browser reports any scroll caused by the new page's height.
  useLayoutEffect(() => { current.current = entry; }, [entry]);

  useEffect(() => {
    positions.current = { ...readPositions(), ...positions.current };
    // The browser restores too early, before the page is drawn, so in-app history is handled here.
    // Reloads and returns from other sites are left to the browser.
    history.scrollRestoration = "manual";
    const onScroll = () => { positions.current[current.current] = window.scrollY; };
    const onLeave = () => {
      history.scrollRestoration = "auto";
      try { sessionStorage.setItem(STORE, JSON.stringify(positions.current)); } catch { /* storage unavailable */ }
    };
    const onShow = () => { history.scrollRestoration = "manual"; };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", onLeave);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", onLeave);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  useEffect(() => {
    const page = neutralPath(pathname);
    const samePage = previous.current === page;
    const firstLoad = previous.current === null;
    previous.current = page;
    if (!samePage && !firstLoad) document.getElementById("main")?.focus({ preventScroll: true });

    const saved = positions.current[entry];
    if (type === "POP" && !firstLoad && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
      return;
    }
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView({ behavior: samePage ? "auto" : "instant" });
      focusOn(target);
    } else if (!samePage && !firstLoad) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key, type, entry]);
}

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { neutralPath } from "@/data/navigation";

/**
 * New page: go to the top and move focus to the content, so keyboard and screen reader users start there.
 * Anchor: go to the section. Language switch: stay where the reader was.
 */
export function useScrollManager() {
  const { pathname, hash, key } = useLocation();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    const page = neutralPath(pathname);
    const samePage = previous.current === page;
    const firstLoad = previous.current === null;
    previous.current = page;
    if (!samePage && !firstLoad) document.getElementById("main")?.focus({ preventScroll: true });

    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: samePage ? "auto" : "instant" });
    } else if (!samePage && !firstLoad) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key]);
}

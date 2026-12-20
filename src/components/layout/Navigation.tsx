import { Link, useLocation } from "react-router-dom";
import { neutralPath, pageKeys, pathFor } from "@/data/navigation";
import { useLanguage } from "@/hooks/useLanguage";

interface NavigationProps {
  orientation?: "row" | "column";
  onNavigate?: () => void;
}

export function Navigation({ orientation = "row", onNavigate }: NavigationProps) {
  const { t, to } = useLanguage();
  // Compared without language or trailing slash, because static hosts serve /about as /about/.
  const current = neutralPath(useLocation().pathname);
  const row = orientation === "row";
  return (
    <nav aria-label={t.nav.label}>
      <ul className={row ? "flex items-center gap-7" : "divide-y divide-line"}>
        {pageKeys.map((key) => {
          const isActive = pathFor("ar", key) === current;
          return (
            <li key={key}>
              <Link
                to={to(key)}
                aria-current={isActive ? "page" : undefined}
                onClick={onNavigate}
                className={
                  row
                    ? `flex min-h-11 items-center border-b-[3px] border-t-[3px] border-t-transparent font-semibold text-navy transition-colors hover:border-b-line ${isActive ? "border-b-teal hover:border-b-teal" : "border-b-transparent"}`
                    : `flex min-h-14 items-center font-display text-lg font-semibold text-navy ${isActive ? "underline decoration-teal decoration-[3px] underline-offset-8" : ""}`
                }
              >
                {t.nav[key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

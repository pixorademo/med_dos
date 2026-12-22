import { Link, useLocation } from "react-router-dom";
import { pageKeys, pageOf } from "@/data/navigation";
import { useLanguage } from "@/hooks/useLanguage";

interface NavigationProps {
  orientation?: "row" | "column";
  onNavigate?: () => void;
}

export function Navigation({ orientation = "row", onNavigate }: NavigationProps) {
  const { t, to } = useLanguage();
  const current = pageOf(useLocation().pathname);
  const row = orientation === "row";
  return (
    <nav aria-label={t.nav.label}>
      <ul className={row ? "flex items-center gap-10" : "divide-y divide-line"}>
        {pageKeys.map((key) => {
          const isActive = key === current;
          return (
            <li key={key}>
              <Link
                to={to(key)}
                aria-current={isActive ? "page" : undefined}
                onClick={onNavigate}
                className={
                  row
                    ? `flex min-h-11 items-center whitespace-nowrap border-y-[3px] border-t-transparent text-base font-semibold leading-[1.4] text-navy rtl:leading-[1.5] transition-[border-color] duration-150 hover:border-b-line ${isActive ? "border-b-blue hover:border-b-blue" : "border-b-transparent"}`
                    : `flex min-h-14 items-center text-lg font-semibold leading-[1.4] text-navy rtl:leading-[1.5] ${isActive ? "underline decoration-blue decoration-[3px] underline-offset-8" : "hover:underline hover:decoration-line hover:decoration-[3px] hover:underline-offset-8"}`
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

import { Link } from "react-router-dom";
import logo from "@/assets/logo/med-dose-logo.png";
import { useLanguage } from "@/hooks/useLanguage";

/**
 * Approved logo lockup, used unchanged and always on white with clear space around it.
 * The guidelines ask for at least 180px on screen: it opens at that size on desktop and
 * only reduces (`compact`) while the visitor is scrolled into a page.
 */
export function Logo({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const { t, to } = useLanguage();
  return (
    <Link
      to={to("home")}
      aria-label={`${t.brand.full} – ${t.nav.home}`}
      className={`block bg-white ${compact ? "px-3 pb-2 pt-2" : "rounded-b-panel px-5 pb-5 pt-3 lg:px-6 lg:pb-7 lg:pt-5"} ${className}`}
    >
      <img
        src={logo}
        alt={t.brand.logoAlt}
        width={900}
        height={700}
        className={`h-auto transition-[width] duration-200 ${compact ? "w-[4.75rem]" : "w-[7.5rem] lg:w-[180px]"}`}
      />
    </Link>
  );
}

import { Link } from "react-router-dom";
import logo from "@/assets/logo/med-dose-logo.png";
import { useLanguage } from "@/hooks/useLanguage";

/**
 * Approved logo lockup, used unchanged (900 × 700, never stretched) and always on a white plate
 * with clear space around it. The guidelines ask for at least 180px on screen: it opens at that
 * size from 1024px. On phones and tablets it is smaller, so the hanging plate overlaps the
 * page below by only about 32px. `compact` tucks it inside the bar while the visitor is scrolled.
 */
export function Logo({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const { t, to } = useLanguage();
  return (
    <Link
      to={to("home")}
      aria-label={`${t.brand.full} – ${t.nav.home}`}
      className={`block bg-white ${compact ? "px-3 py-2" : "rounded-b-media px-4 pb-4 pt-2 lg:px-6 lg:pb-5 lg:pt-4"} ${className}`}
    >
      <img
        src={logo}
        alt={t.brand.logoAlt}
        width={900}
        height={700}
        className={`h-auto transition-[width] duration-200 ${compact ? "w-[3.75rem] lg:w-[4.75rem]" : "w-24 lg:w-[180px]"}`}
      />
    </Link>
  );
}

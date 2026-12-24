import { Link } from "react-router-dom";
import logo from "@/assets/logo/med-dose-portrait.svg";
import { useLanguage } from "@/hooks/useLanguage";

/**
 * Vector logo lockup in the approved navy and teal, the same file the published site uses. Never stretched, and
 * always on a white plate with clear space around it. On phones and tablets it is smaller, so the hanging plate
 * overlaps the page below by only a little. `compact` tucks it inside the bar while the visitor is scrolled.
 */
export function Logo({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const { t, to } = useLanguage();
  return (
    <Link
      to={to("home")}
      aria-label={`${t.brand.full} – ${t.nav.home}`}
      className={`block bg-white ${compact ? "px-3 py-2" : "rounded-b-media px-4 pb-4 pt-3 lg:px-11 lg:pb-5 lg:pt-4"} ${className}`}
    >
      <img
        src={logo}
        alt={t.brand.logoAlt}
        width={486}
        height={453}
        className={`h-auto transition-[width] duration-200 ${compact ? "w-[3.25rem] lg:w-16" : "w-20 lg:w-[140px]"}`}
      />
    </Link>
  );
}

import { Link } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { container } from "@/components/ui/SectionContainer";
import { pageKeys } from "@/data/navigation";
import { useLanguage } from "@/hooks/useLanguage";

/**
 * Navy site frame: the logo plate hangs from the top edge at the inline start, the site links follow in
 * the header's order, and the legal row closes the page. Text is white at 85% (10.24:1 on navy).
 */
export function Footer() {
  const { t, to } = useLanguage();
  return (
    <footer className="on-navy bg-navy text-white/85">
      <div className={`${container} pb-12 lg:pb-16`}>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <Logo className="self-start" />
          <nav aria-label={t.nav.footerLabel} className="lg:pt-12">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:flex sm:flex-wrap sm:gap-x-10 lg:grid lg:grid-cols-3 lg:gap-x-10 xl:flex xl:justify-end">
              {pageKeys.map((key) => (
                <li key={key}>
                  <Link
                    to={to(key)}
                    className="inline-flex min-h-11 items-center font-semibold text-white decoration-teal decoration-2 underline-offset-8 hover:underline"
                  >
                    {t.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-[0.9375rem] leading-[1.6] rtl:leading-[1.75] sm:flex-row sm:justify-between sm:gap-8 lg:mt-16">
          <p>{t.footer.rights.replace("{year}", __BUILD_YEAR__)}</p>
          <p>{t.brand.country}</p>
        </div>
      </div>
    </footer>
  );
}

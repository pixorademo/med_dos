import { Link } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { container } from "@/components/ui/SectionContainer";
import { pageKeys } from "@/data/navigation";
import { useLanguage } from "@/hooks/useLanguage";

export function Footer() {
  const { t, to } = useLanguage();
  return (
    <footer className="on-navy bg-navy text-white/85">
      <div className={`${container} flex flex-wrap items-start justify-between gap-x-12 gap-y-10 pb-10`}>
        <Logo />
        <nav aria-label={t.nav.footerLabel} className="pt-2 sm:pt-12">
          <ul className="flex flex-wrap gap-x-8 gap-y-1">
            {pageKeys.map((key) => (
              <li key={key}>
                <Link to={to(key)} className="inline-flex min-h-11 items-center font-semibold text-white decoration-teal decoration-2 underline-offset-8 hover:underline">
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex w-full flex-wrap justify-between gap-x-8 gap-y-1 border-t border-white/20 pt-6 text-[0.9375rem]">
          <p>{t.footer.rights}</p>
          <p>{t.brand.country}</p>
        </div>
      </div>
    </footer>
  );
}

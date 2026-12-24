import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/layout/PageHeader";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/translations";
import { pathFor } from "@/data/navigation";

export default function NotFoundPage() {
  const { t, to } = useLanguage();
  // The static 404.html (rendered for "/404") serves every unknown address, so until the script runs it speaks both languages.
  const both = useLocation().pathname === "/404";
  const en = translations.en.notFound;
  return (
    <>
      <PageHeader title={t.notFound.heading} text={t.notFound.text} action={
        <>
          <ButtonLink to={to("home")} onDark>{t.notFound.back}</ButtonLink>
          {both && (
            <div lang="en" dir="ltr" className="mt-12 border-t border-white/15 pt-8">
              <p className="text-2xl font-semibold text-white">{en.heading}</p>
              <p className="mb-6 mt-2 text-white/85">{en.text}</p>
              <ButtonLink to={pathFor("en", "home")} onDark>{en.back}</ButtonLink>
            </div>
          )}
        </>
      } />
      {/* White space between the navy header and the navy footer, at the section rhythm. */}
      <div aria-hidden="true" className="h-section lg:h-section-lg" />
    </>
  );
}

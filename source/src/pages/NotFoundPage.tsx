import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/layout/PageHeader";
import { useLanguage } from "@/hooks/useLanguage";

export default function NotFoundPage() {
  const { t, to } = useLanguage();
  return (
    <>
      <PageHeader title={t.notFound.heading} text={t.notFound.text} action={<ButtonLink to={to("home")} onDark>{t.notFound.back}</ButtonLink>} />
      {/* White space between the navy header and the navy footer, at the section rhythm. */}
      <div aria-hidden="true" className="h-section lg:h-section-lg" />
    </>
  );
}

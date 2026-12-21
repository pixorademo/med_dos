import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/layout/PageHeader";
import { container } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

export default function NotFoundPage() {
  const { t, to } = useLanguage();
  return (
    <>
      <PageHeader title={t.notFound.heading} text={t.notFound.text} />
      <div className={`${container} py-14`}>
        <ButtonLink to={to("home")}>{t.notFound.back}</ButtonLink>
      </div>
    </>
  );
}

import { TextLink } from "@/components/ui/Button";
import { DetailList } from "@/components/ui/DetailList";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

/** About page: how sales, teams and warehousing are organized. */
export function Operations() {
  const { t, to } = useLanguage();
  return (
    <SectionContainer labelledBy="operations-title" className="pb-0! lg:pb-0!">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div>
          <h2 id="operations-title">{t.about.operationsTitle}</h2>
          <TextLink to={to("model")} className="mt-5">{t.model.link}</TextLink>
        </div>
        <DetailList items={t.about.operations} />
      </div>
    </SectionContainer>
  );
}

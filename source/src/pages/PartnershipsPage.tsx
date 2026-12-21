import { PageHeader } from "@/components/layout/PageHeader";
import { PartnershipButton, PartnershipInquiry } from "@/components/sections/Partnerships";
import { ContentCard } from "@/components/ui/ContentCard";
import { DetailList } from "@/components/ui/DetailList";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

export default function PartnershipsPage() {
  const { t } = useLanguage();
  const p = t.partnerships;
  return (
    <>
      <PageHeader title={p.pageTitle} text={p.pageText} image={images.packs} imageAlt={p.imageAlt} action={<PartnershipButton className="" onDark />} />
      <SectionContainer labelledBy="approach-title">
        <div className="grid gap-x-20 gap-y-5 lg:grid-cols-[1fr_1.7fr]">
          <h2 id="approach-title">{p.approachTitle}</h2>
          <p className="text-xl leading-[1.75] text-navy">{p.approachText}</p>
        </div>
        <h3 className="mt-14 text-2xl lg:mt-20">{p.scopeTitle}</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {p.scope.map((s, i) => (
            <ContentCard as="li" key={s.title} title={s.title} heading="h4" tone={i ? "outline" : "tint"} className="lg:p-10">
              <p className="text-lg">{s.text}</p>
            </ContentCard>
          ))}
        </ul>
      </SectionContainer>
      <SectionContainer tone="tint" labelledBy="role-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="role-title">{p.roleTitle}</h2>
          <div>
            <DetailList items={p.roles} />
            <p className="mt-6">{p.note}</p>
          </div>
        </div>
      </SectionContainer>
      <PartnershipInquiry />
    </>
  );
}

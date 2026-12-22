import { CompanyOverview } from "@/components/sections/CompanyOverview";
import { MissionVision } from "@/components/sections/MissionVision";
import { PageHeader } from "@/components/layout/PageHeader";
import { Operations } from "@/components/sections/Operations";
import { ClosingInvitation } from "@/components/sections/Partnerships";
import { useLanguage } from "@/hooks/useLanguage";

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader title={t.nav.about} text={t.about.pageText} />
      <CompanyOverview detailed />
      <MissionVision />
      <Operations />
      <ClosingInvitation from="about" />
    </>
  );
}

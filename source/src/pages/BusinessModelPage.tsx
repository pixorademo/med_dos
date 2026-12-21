import { PageHeader } from "@/components/layout/PageHeader";
import { NupcoBusiness } from "@/components/sections/NupcoBusiness";
import { OperatingFlow } from "@/components/sections/OperatingFlow";
import { ClosingInvitation } from "@/components/sections/Partnerships";
import { Responsibilities } from "@/components/sections/Responsibilities";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

export default function BusinessModelPage() {
  const { t } = useLanguage();
  const m = t.model;
  return (
    <>
      <PageHeader title={m.title} text={m.pageText} image={images.cartons} imageAlt={m.imageAlt} />
      <SectionContainer labelledBy="flow-title">
        <div className="mb-12 grid items-end gap-x-20 gap-y-5 lg:mb-16 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="flow-title">{m.flowTitle}</h2>
          <p className="max-w-prose text-lg">{m.flowText}</p>
        </div>
        <OperatingFlow />
      </SectionContainer>
      <NupcoBusiness />
      <Responsibilities />
      <ClosingInvitation from="model" />
    </>
  );
}

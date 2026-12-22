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
        <div className="mb-10 grid gap-y-5 lg:mb-16 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="flow-title" className="lg:col-span-5 lg:pe-8">{m.flowTitle}</h2>
          <p className="max-w-prose text-lg lg:col-span-7 lg:text-xl lg:leading-[1.7]">{m.flowText}</p>
        </div>
        <OperatingFlow />
      </SectionContainer>
      <NupcoBusiness />
      <Responsibilities />
      <ClosingInvitation from="model" />
    </>
  );
}

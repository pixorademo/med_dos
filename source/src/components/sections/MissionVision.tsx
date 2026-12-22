import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

/** About page: mission and vision as a pair of equal white cards on the tint band. */
export function MissionVision() {
  const { t } = useLanguage();
  const a = t.about;
  const items = [
    { title: a.missionTitle, text: a.mission },
    { title: a.visionTitle, text: a.vision },
  ];
  return (
    <SectionContainer tone="tint">
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {items.map((i) => (
          <div key={i.title} className="rounded-card border border-line bg-white p-6 sm:p-8 lg:p-12">
            <h2 className="text-[1.75rem] lg:text-[2rem] rtl:text-[1.625rem] lg:rtl:text-[1.875rem]">{i.title}</h2>
            <p className="lead mt-4 max-w-prose text-navy lg:mt-6">{i.text}</p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}

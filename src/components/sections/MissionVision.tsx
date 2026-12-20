import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

export function MissionVision() {
  const { t } = useLanguage();
  const a = t.about;
  const items = [
    { title: a.missionTitle, text: a.mission },
    { title: a.visionTitle, text: a.vision },
  ];
  return (
    <SectionContainer tone="tint">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        {items.map((i) => (
          <div key={i.title}>
            <h2>{i.title}</h2>
            <p className="mt-5 max-w-prose text-xl leading-[1.75] text-navy">{i.text}</p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}

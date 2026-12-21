import { TextLink } from "@/components/ui/Button";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";
import { OperatingFlow } from "./OperatingFlow";

export function BusinessModel() {
  const { t, to } = useLanguage();
  return (
    <SectionContainer id="model" labelledBy="model-title">
      <div className="grid items-end gap-x-20 gap-y-5 lg:grid-cols-[1fr_1.4fr]">
        <h2 id="model-title">{t.model.title}</h2>
        <p className="max-w-prose text-lg">{t.model.text}</p>
      </div>
      <ImageContainer image={images.cartons} alt={t.model.imageAlt} className="mt-12 aspect-[2/1] w-full rounded-pill lg:aspect-[3/1]" />
      <div className="mt-12 lg:mt-16"><OperatingFlow /></div>
      <TextLink to={to("model")} className="mt-8">{t.model.link}</TextLink>
    </SectionContainer>
  );
}

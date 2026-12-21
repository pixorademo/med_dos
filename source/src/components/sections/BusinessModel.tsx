import { TextLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";
import { OperatingFlow } from "./OperatingFlow";

/** The operating flow is the section's only visual. */
export function BusinessModel() {
  const { t, to } = useLanguage();
  return (
    <SectionContainer id="model" labelledBy="model-title">
      <h2 id="model-title">{t.model.title}</h2>
      <p className="mt-5 max-w-prose text-lg lg:text-xl lg:leading-[1.7]">{t.model.text}</p>
      <div className="mt-10 lg:mt-14"><OperatingFlow layout="home" /></div>
      <TextLink to={to("model")} className="mt-8">{t.model.link}</TextLink>
    </SectionContainer>
  );
}

import { TextLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

/** Homepage summary of Med Dose's role; the operating-flow diagram and the details are on the business model page. */
export function BusinessModel() {
  const { t, to } = useLanguage();
  return (
    <SectionContainer id="model" labelledBy="model-title">
      <div className="grid gap-y-4 lg:grid-cols-12 lg:gap-x-8">
        <h2 id="model-title" className="lg:col-span-5 lg:pe-8">{t.model.title}</h2>
        <div className="lg:col-span-7">
          <p className="lead max-w-prose">{t.model.text}</p>
          <TextLink to={to("model")} className="mt-8">{t.model.link}</TextLink>
        </div>
      </div>
    </SectionContainer>
  );
}

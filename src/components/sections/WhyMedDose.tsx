import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

export function WhyMedDose() {
  const { t } = useLanguage();
  return (
    <SectionContainer id="why" tone="navy" labelledBy="why-title">
      <h2 id="why-title">{t.why.title}</h2>
      <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 lg:mt-16">
        {t.why.items.map((item) => (
          <li key={item.title} className="md:border-s md:border-white/25 md:px-8 md:first:border-s-0 md:first:ps-0 md:last:pe-0 lg:px-12">
            <h3 className="text-2xl">{item.title}</h3>
            <p className="mt-3">{item.text}</p>
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}

import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

export function WhyMedDose() {
  const { t } = useLanguage();
  return (
    <SectionContainer id="why" tone="navy" labelledBy="why-title">
      <h2 id="why-title">{t.why.title}</h2>
      <ul className="mt-10 grid md:mt-14 md:grid-cols-3">
        {t.why.items.map((item) => (
          <li
            key={item.title}
            className="border-t border-white/15 py-8 first:border-t-0 first:pt-0 last:pb-0 md:border-s md:border-t-0 md:px-8 md:py-0 md:first:border-s-0 md:first:ps-0 md:last:pe-0 lg:px-12"
          >
            <span aria-hidden="true" className="block h-[3px] w-8 bg-teal" />
            <h3 className="mt-5 text-[1.375rem] lg:text-2xl">{item.title}</h3>
            <p className="mt-3 text-lg leading-[1.7] text-white/85">{item.text}</p>
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}

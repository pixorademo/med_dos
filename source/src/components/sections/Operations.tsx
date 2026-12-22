import { TextLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

/** About page: how sales, teams and warehousing are organized, as a numbered list. */
export function Operations() {
  const { t, to } = useLanguage();
  return (
    <SectionContainer labelledBy="operations-title" className="pb-0! lg:pb-0!">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4 lg:pe-8">
          <h2 id="operations-title">{t.about.operationsTitle}</h2>
          <TextLink to={to("model")} className="mt-5">{t.model.link}</TextLink>
        </div>
        <ol className="border-t border-line lg:col-span-8">
          {t.about.operations.map((item, i) => (
            <li key={item.title} className="grid gap-y-2 border-b border-line py-7 sm:grid-cols-[4.5rem_1fr] sm:px-4 lg:py-8">
              <span aria-hidden="true" className="text-[1.375rem] font-semibold leading-[1.35] text-teal-text">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl lg:text-[1.375rem]">{item.title}</h3>
                <p className="mt-2">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </SectionContainer>
  );
}

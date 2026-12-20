import { ContentCard } from "@/components/ui/ContentCard";
import { useLanguage } from "@/hooks/useLanguage";

/** Short connector between steps: points down on small screens, along the reading direction on large ones. */
function Connector() {
  return (
    <svg viewBox="0 0 48 16" aria-hidden="true" className="mx-auto my-5 h-4 w-12 rotate-90 fill-none stroke-teal stroke-[3] lg:my-0 lg:rotate-0 rtl:lg:rotate-180">
      <path d="M2 8h42M37 2l7 6-7 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The documented operating model as a diagram: manufacturers, Med Dose with its 3PL providers, public healthcare. */
export function OperatingFlow() {
  const { t } = useLanguage();
  const m = t.model;
  return (
    <ol aria-label={m.flowLabel} className="grid lg:grid-cols-[1fr_4.5rem_1.35fr_4.5rem_1fr]">
      <ContentCard as="li" title={m.source.title} className="lg:mt-6 lg:self-start">
        <p>{m.source.text}</p>
      </ContentCard>
      <li aria-hidden="true" className="lg:pt-20"><Connector /></li>
      <li className="overflow-hidden rounded-panel bg-navy text-white">
        <div className="p-7 lg:p-9">
          <h3 className="text-2xl text-white">{m.company.title}</h3>
          <p className="mt-2 text-lg text-white/85">{m.company.text}</p>
        </div>
        <div className="m-2 rounded-[1.625rem] bg-tint px-5 py-5 text-ink lg:px-7">
          <h3 className="text-lg">{m.logistics.title}</h3>
          <p className="mt-1">{m.logistics.text}</p>
        </div>
      </li>
      <li aria-hidden="true" className="lg:pt-20"><Connector /></li>
      <ContentCard as="li" title={m.destination.title} className="lg:mt-6 lg:self-start">
        <p>{m.destination.text}</p>
      </ContentCard>
    </ol>
  );
}

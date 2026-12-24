import { useLanguage } from "@/hooks/useLanguage";

/**
 * Flow connector: a 2px teal arrow. It points down while the nodes stack, and along the
 * reading direction from 1024px (towards the left in Arabic).
 */
function FlowArrow({ rtl }: { rtl: boolean }) {
  return (
    <li aria-hidden="true" className="flex items-center justify-center py-3 lg:px-1.5 lg:py-0 xl:px-2">
      <svg viewBox="0 0 16 40" className="h-10 w-4 fill-none stroke-teal stroke-2 lg:hidden">
        <path d="M8 1v37M2 32l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 56 16" className={`hidden h-4 w-10 fill-none xl:w-14 stroke-teal stroke-2 lg:block ${rtl ? "-scale-x-100" : ""}`}>
        <path d="M1 8h53M48 2l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </li>
  );
}

/**
 * The documented operating model as a diagram: manufacturers, Med Dose with its 3PL providers,
 * public healthcare. Used on the business model page.
 */
export function OperatingFlow() {
  const { t, lang } = useLanguage();
  const m = t.model;

  const partner = "rounded-card border border-line bg-white p-6 sm:p-8 lg:p-6 xl:p-8";
  return (
    <ol aria-label={m.flowLabel} className="grid lg:grid-cols-[1fr_auto_1.35fr_auto_1fr] lg:items-center">
      <li className={partner}>
        <h3 className="text-lg lg:text-xl">{m.source.title}</h3>
        <p className="mt-2">{m.source.text}</p>
      </li>
      <FlowArrow rtl={lang === "ar"} />
      <li className="on-navy rounded-card bg-navy p-3 text-white sm:p-4 print:border print:border-navy">
        <div className="px-3 pb-6 pt-3 sm:px-4 lg:px-5 lg:pt-5 xl:px-7 xl:pt-7">
          <h3 className="text-2xl text-white lg:text-[1.75rem]">{m.company.title}</h3>
          <p className="mt-3 text-white/85">{m.company.text}</p>
        </div>
        <div className="rounded-[0.5rem] bg-white px-5 py-5 text-ink xl:px-6">
          <h3 className="text-base text-navy">{m.logistics.title}</h3>
          <p className="mt-1">{m.logistics.text}</p>
        </div>
      </li>
      <FlowArrow rtl={lang === "ar"} />
      <li className={partner}>
        <h3 className="text-lg lg:text-xl">{m.destination.title}</h3>
        <p className="mt-2">{m.destination.text}</p>
      </li>
    </ol>
  );
}

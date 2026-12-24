import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";
import { SupplyInquiryButton } from "./Partnerships";

/** What the NUPCO business consists of, as documented in the company profile. */
export function NupcoBusiness() {
  const { t } = useLanguage();
  const m = t.model;
  return (
    <SectionContainer tone="navy" labelledBy="nupco-title">
      <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
        <p aria-hidden="true" className="font-display text-[4.5rem] font-semibold leading-none text-white sm:text-8xl lg:col-span-5 lg:text-[7.5rem]">{m.nupcoYear}</p>
        <div className="lg:col-span-7">
          <h2 id="nupco-title">{m.nupcoTitle}</h2>
          <p className="lead mt-4 max-w-prose lg:mt-6">{m.nupcoText}</p>
          <ul className="mt-8 max-w-prose border-t border-white/15">
            {m.nupcoWork.map((w) => <li key={w} className="border-b border-white/15 py-4 font-semibold leading-normal text-white">{w}</li>)}
          </ul>
          <SupplyInquiryButton onDark className="mt-8" />
        </div>
      </div>
    </SectionContainer>
  );
}

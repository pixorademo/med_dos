import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

/** What the NUPCO business consists of, as documented in the company profile. */
export function NupcoBusiness() {
  const { t } = useLanguage();
  const m = t.model;
  return (
    <SectionContainer tone="navy" labelledBy="nupco-title">
      <div className="grid items-center gap-x-20 gap-y-8 lg:grid-cols-[auto_1fr]">
        <p aria-hidden="true" className="font-display text-7xl font-semibold leading-none text-white sm:text-8xl lg:text-[10rem]">{m.nupcoYear}</p>
        <div>
          <h2 id="nupco-title">{m.nupcoTitle}</h2>
          <p className="mt-5 max-w-prose text-lg">{m.nupcoText}</p>
          <ul className="mt-6 max-w-prose divide-y divide-white/25 border-y border-white/25">
            {m.nupcoWork.map((w) => <li key={w} className="py-3.5 font-semibold text-white">{w}</li>)}
          </ul>
        </div>
      </div>
    </SectionContainer>
  );
}

import { PageHeader } from "@/components/layout/PageHeader";
import { PartnershipButton, PartnershipInquiry } from "@/components/sections/Partnerships";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

const number = (i: number) => String(i + 1).padStart(2, "0");

export default function PartnershipsPage() {
  const { t } = useLanguage();
  const p = t.partnerships;
  return (
    <>
      <PageHeader title={p.pageTitle} text={p.pageText} image={images.packs} imageAlt={p.imageAlt} action={<PartnershipButton className="" onDark />} />
      <SectionContainer labelledBy="approach-title">
        <div className="grid gap-y-5 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="approach-title" className="lg:col-span-5 lg:pe-8">{p.approachTitle}</h2>
          <p className="max-w-prose text-xl leading-[1.75] text-navy lg:col-span-7">{p.approachText}</p>
        </div>
        <h3 className="mt-14 text-2xl lg:mt-20">{p.scopeTitle}</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-8">
          {p.scope.map((s) => (
            <li key={s.title} className="rounded-card border border-line bg-white p-6 sm:p-8 lg:p-10">
              <h4 className="font-display text-xl font-semibold leading-[1.35] text-navy rtl:leading-[1.55]">{s.title}</h4>
              <p className="mt-2 text-lg">{s.text}</p>
            </li>
          ))}
        </ul>
      </SectionContainer>
      <SectionContainer tone="tint" labelledBy="role-title">
        <h2 id="role-title">{p.roleTitle}</h2>
        {/* Numbered path: a 2px teal line joins the steps, down the start side below 1024px and across from 1024px. */}
        <ol className="mt-10 lg:mt-16 lg:grid lg:grid-cols-4 lg:gap-x-8">
          {p.roles.map((r, i) => {
            const last = i === p.roles.length - 1;
            return (
              <li key={r.title} className="relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-12 last:pb-0 lg:flex lg:flex-col lg:pb-0">
                <div className="lg:flex lg:items-center lg:gap-4">
                  <span aria-hidden="true" className="block text-center text-[1.375rem] font-semibold leading-[1.35] text-teal-text lg:text-start">{number(i)}</span>
                  {!last && <span aria-hidden="true" className="hidden h-0.5 flex-1 bg-teal lg:-me-4 lg:block" />}
                </div>
                {!last && <span aria-hidden="true" className="absolute start-[calc(1.25rem-1px)] top-10 bottom-2.5 w-0.5 bg-teal lg:hidden" />}
                <div className="lg:mt-6 lg:pe-2">
                  <h3>{r.title}</h3>
                  <p className="mt-2">{r.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-12 max-w-prose border-s-4 border-line ps-4 text-[0.9375rem] leading-[1.6] text-muted lg:mt-16">{p.note}</p>
      </SectionContainer>
      <PartnershipInquiry />
    </>
  );
}

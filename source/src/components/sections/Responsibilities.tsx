import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";

/** Table of tasks and who carries them out, so the outsourced part is unmistakable. */
export function Responsibilities() {
  const { t } = useLanguage();
  const m = t.model;
  const rows = [
    ...m.ourDuties.map((task) => ({ task, owner: m.us, own: true })),
    ...m.thirdPartyDuties.map((task) => ({ task, owner: m.thirdParty, own: false })),
  ];
  return (
    <SectionContainer tone="tint" labelledBy="duties-title">
      <div className="grid gap-y-5 lg:grid-cols-12 lg:gap-x-8">
        <h2 id="duties-title" className="lg:col-span-5 lg:pe-8">{m.dutiesTitle}</h2>
        <p className="max-w-prose text-lg lg:col-span-7">{m.dutiesText}</p>
      </div>
      <div className="mt-10 overflow-hidden rounded-card border border-line bg-white lg:mt-14">
        <table className="w-full border-collapse text-start">
          <thead className="bg-tint">
            <tr className="border-b border-line">
              <th scope="col" className="px-4 py-3.5 text-start text-[0.9375rem] font-semibold leading-[1.4] text-navy sm:px-6 lg:px-8">{m.dutiesTask}</th>
              <th scope="col" className="w-[42%] py-3.5 pe-4 text-start text-[0.9375rem] font-semibold leading-[1.4] text-navy sm:pe-6 lg:pe-8">{m.dutiesOwner}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.task} className="border-b border-line last:border-b-0">
                <th scope="row" className="px-4 py-4 text-start align-top font-normal text-ink sm:px-6 lg:px-8 lg:py-5">{r.task}</th>
                <td className="py-4 pe-4 align-top font-semibold text-navy sm:pe-6 lg:pe-8 lg:py-5">
                  <span className={r.own ? "" : "underline decoration-teal decoration-2 underline-offset-[6px]"}>{r.owner}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionContainer>
  );
}

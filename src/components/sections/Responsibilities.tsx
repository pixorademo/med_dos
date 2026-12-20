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
      <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div>
          <h2 id="duties-title">{m.dutiesTitle}</h2>
          <p className="mt-5 text-lg">{m.dutiesText}</p>
        </div>
        <table className="w-full border-collapse self-start text-start">
          <thead>
            <tr className="border-b-2 border-navy text-navy">
              <th scope="col" className="pb-3 pe-4 text-start font-semibold">{m.dutiesTask}</th>
              <th scope="col" className="w-[42%] pb-3 text-start font-semibold">{m.dutiesOwner}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.task} className="border-b border-navy/25">
                <th scope="row" className="py-4 pe-4 text-start align-top font-normal text-ink">{r.task}</th>
                <td className="py-4 align-top font-semibold text-navy">
                  <span className={r.own ? "" : "underline decoration-teal decoration-[3px] underline-offset-8"}>{r.owner}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionContainer>
  );
}

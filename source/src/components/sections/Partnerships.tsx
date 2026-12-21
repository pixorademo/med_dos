import { ButtonLink } from "@/components/ui/Button";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { InvitationPanel } from "./InvitationPanel";

const onTeal = "shrink-0";

/** Opens the contact form with the partnership topic already chosen. */
export function PartnershipButton({ className = onTeal, onDark = false }: { className?: string; onDark?: boolean }) {
  const { t, to } = useLanguage();
  return (
    <ButtonLink to={to("contact", "inquiry-form")} state={{ topic: "partnership" }} onDark={onDark} className={className}>
      {t.partnerships.cta}
    </ButtonLink>
  );
}

/**
 * Homepage: the invitation with the scope of collaboration. Built here rather than with
 * InvitationPanel, which the inner pages' closing bands keep using unchanged.
 */
export function Partnerships() {
  const { t } = useLanguage();
  const p = t.partnerships;
  return (
    <SectionContainer id="partnerships" labelledBy="partnerships-title">
      <div className="grid gap-8 rounded-[1.5rem] bg-teal p-5 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-14">
        <div className="lg:col-span-6 lg:pe-8">
          <h2 id="partnerships-title">{p.title}</h2>
          <p className="mt-5 max-w-[30rem] text-xl leading-[1.6] text-navy lg:text-[1.375rem]">{p.text}</p>
          <PartnershipButton className="mt-8 w-full max-sm:px-5 sm:w-auto lg:mt-10" />
        </div>
        <div className="rounded-card bg-white p-6 sm:p-8 lg:col-span-6">
          <h3>{p.scopeTitle}</h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {p.scope.map((s) => (
              <li key={s.title} className="py-5">
                <p className="text-lg font-semibold text-navy">{s.title}</p>
                <p className="mt-1">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.9375rem] leading-[1.6]">{p.note}</p>
        </div>
      </div>
    </SectionContainer>
  );
}

/** Partnerships page: what to include in an inquiry. */
export function PartnershipInquiry() {
  const { inquiry } = useLanguage().t.partnerships;
  return (
    <InvitationPanel id="inquiry" title={inquiry.title} text={inquiry.text} action={<PartnershipButton />}>
      <h3 className="text-2xl">{inquiry.listTitle}</h3>
      <ul className="mt-5 divide-y divide-line border-t border-line">
        {inquiry.list.map((item) => <li key={item} className="py-4 text-navy">{item}</li>)}
      </ul>
    </InvitationPanel>
  );
}

/** Short closing band for the other inner pages. */
export function ClosingInvitation({ from }: { from: "about" | "capabilities" | "model" }) {
  const { t, to } = useLanguage();
  const p = t.partnerships;
  const copy = { about: p.fromAbout, capabilities: p.fromCapabilities, model: p.fromModel }[from];
  return (
    <InvitationPanel
      id="next"
      title={copy.title}
      text={copy.text}
      action={from === "about" ? <ButtonLink to={to("partnerships")} className={onTeal}>{p.more}</ButtonLink> : <PartnershipButton />}
    />
  );
}

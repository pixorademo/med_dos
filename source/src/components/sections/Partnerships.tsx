import { ButtonLink } from "@/components/ui/Button";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { InvitationPanel } from "./InvitationPanel";

const onTeal = "w-full shrink-0 max-sm:gap-2 max-sm:px-3 sm:w-auto";

/** Opens the contact form with the partnership topic already chosen. */
export function PartnershipButton({ className = onTeal, onDark = false }: { className?: string; onDark?: boolean }) {
  const { t, to } = useLanguage();
  return (
    <ButtonLink to={to("contact", "inquiry-form")} state={{ topic: "partnership" }} arrow onDark={onDark} className={className}>
      {t.partnerships.cta}
    </ButtonLink>
  );
}

/** For government and institutional buyers: opens the contact form with their topic already chosen. */
export function SupplyInquiryButton({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  const { t, to } = useLanguage();
  return (
    <ButtonLink variant="secondary" to={to("contact", "inquiry-form")} state={{ topic: "institutional" }} arrow onDark={onDark} className={className}>
      {t.contact.supplyCta}
    </ButtonLink>
  );
}

/**
 * Homepage: a concise partnership invitation; the scope and the regulatory note are on the partnerships page.
 * Built here rather than with InvitationPanel, which the inner pages' closing bands keep using unchanged.
 */
export function Partnerships() {
  const { t } = useLanguage();
  const p = t.partnerships;
  return (
    <SectionContainer id="partnerships" labelledBy="partnerships-title">
      <div className="grid gap-8 rounded-panel bg-teal p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-8 lg:p-16">
        <div className="lg:pe-8">
          <h2 id="partnerships-title">{p.title}</h2>
          <p className="lead mt-4 max-w-[36rem] text-navy lg:mt-6">{p.text}</p>
        </div>
        <div className="lg:justify-self-end">
          <PartnershipButton className="w-full max-sm:gap-2 max-sm:px-3 sm:w-auto lg:whitespace-nowrap" />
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
      <h3>{inquiry.listTitle}</h3>
      <ul className="mt-4 divide-y divide-line border-t border-line">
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
      action={from === "about" ? <ButtonLink to={to("partnerships")} arrow className={onTeal}>{p.more}</ButtonLink> : <PartnershipButton />}
    />
  );
}

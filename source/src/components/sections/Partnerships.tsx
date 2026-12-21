import { ButtonLink } from "@/components/ui/Button";
import { useLanguage } from "@/hooks/useLanguage";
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

/** Homepage: the invitation with the scope of collaboration. */
export function Partnerships() {
  const { t } = useLanguage();
  const p = t.partnerships;
  return (
    <InvitationPanel id="partnerships" title={p.title} text={p.text} action={<PartnershipButton />}>
      <h3 className="text-2xl">{p.scopeTitle}</h3>
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {p.scope.map((s) => (
          <li key={s.title} className="py-5">
            <p className="font-display text-lg font-semibold text-navy">{s.title}</p>
            <p className="mt-1">{s.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5">{p.note}</p>
    </InvitationPanel>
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

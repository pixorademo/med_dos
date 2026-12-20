import type { ReactNode } from "react";
import { SectionContainer } from "@/components/ui/SectionContainer";

interface InvitationPanelProps {
  id: string;
  title: string;
  text: string;
  action: ReactNode;
  /** Optional white card beside the invitation. Without it the panel is a single band. */
  children?: ReactNode;
}

/** Teal panel that invites the visitor to the next step. */
export function InvitationPanel({ id, title, text, action, children }: InvitationPanelProps) {
  return (
    <SectionContainer id={id} labelledBy={`${id}-title`}>
      <div className={`on-navy grid gap-2 rounded-panel bg-teal p-2 lg:rounded-[3rem] lg:p-3 ${children ? "lg:grid-cols-2" : ""}`}>
        <div className={`flex flex-col items-start gap-8 px-5 py-9 lg:p-12 ${children ? "justify-between" : "lg:flex-row lg:items-center lg:justify-between"}`}>
          <div>
            <h2 id={`${id}-title`} className="text-white">{title}</h2>
            <p className="mt-5 max-w-[30rem] text-2xl leading-[1.55] text-white">{text}</p>
          </div>
          {action}
        </div>
        {children && <div className="rounded-[1.625rem] bg-white p-6 lg:rounded-[2.375rem] lg:p-12">{children}</div>}
      </div>
    </SectionContainer>
  );
}

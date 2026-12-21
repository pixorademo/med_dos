import { Link } from "react-router-dom";
import { ButtonLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { capabilityIds } from "@/data/capabilities";
import { useLanguage } from "@/hooks/useLanguage";

/** Index of the five capabilities; each row opens its detail on the capabilities page. */
export function Capabilities() {
  const { t, to } = useLanguage();
  const c = t.capabilities;
  return (
    <SectionContainer id="capabilities" tone="tint" labelledBy="capabilities-title">
      <div className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="capabilities-title">{c.title}</h2>
          <p className="mt-5">{c.text}</p>
          <ButtonLink to={to("capabilities")} variant="secondary" className="mt-8">{c.link}</ButtonLink>
        </div>
        <ul className="border-t border-navy/25">
          {c.items.map((item, i) => (
            <li key={capabilityIds[i]} className="relative grid gap-x-10 gap-y-2 border-b border-navy/25 py-7 md:grid-cols-[16rem_1fr]">
              <h3>
                <Link to={to("capabilities", capabilityIds[i])} className="decoration-teal decoration-2 underline-offset-8 after:absolute after:inset-0 hover:underline">
                  {item.title}
                </Link>
              </h3>
              <div>
                <p>{item.text}</p>
                {item.note && <p className="mt-1 font-semibold text-navy">{item.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SectionContainer>
  );
}

import { Link } from "react-router-dom";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { TextLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { capabilityIds } from "@/data/capabilities";
import { useLanguage } from "@/hooks/useLanguage";

/** Numbered overview of the five capabilities: title and a short phrase; each title opens its detail on the capabilities page. */
export function Capabilities() {
  const { t, to } = useLanguage();
  const c = t.capabilities;
  return (
    <SectionContainer id="capabilities" tone="tint" labelledBy="capabilities-title">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start lg:pe-8">
          <h2 id="capabilities-title">{c.title}</h2>
          <p className="lead mt-4 lg:mt-6">{c.text}</p>
          <TextLink to={to("capabilities")} className="mt-8">{c.link}</TextLink>
        </div>
        <ol className="border-t border-line lg:col-span-8">
          {c.items.map((item, i) => (
            <li
              key={capabilityIds[i]}
              className="group relative grid gap-y-2 border-b border-line py-6 transition-[background-color] duration-150 hover:bg-white pe-10 sm:grid-cols-[4.5rem_1fr] sm:px-4 sm:pe-16 lg:py-8"
            >
              <span aria-hidden="true" className="text-[1.375rem] font-semibold leading-[1.35] text-teal-text">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>
                <Link
                  to={to("capabilities", capabilityIds[i])}
                  className="decoration-teal decoration-2 underline-offset-8 after:absolute after:inset-0 group-hover:underline"
                >
                  {item.title}
                </Link>
              </h3>
              <p className="sm:col-start-2">{item.text}</p>
              <ArrowIcon className="absolute end-0 top-1/2 -translate-y-1/2 text-teal-text sm:end-6" />
            </li>
          ))}
        </ol>
      </div>
    </SectionContainer>
  );
}

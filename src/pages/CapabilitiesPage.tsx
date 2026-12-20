import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingInvitation } from "@/components/sections/Partnerships";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { capabilityIds } from "@/data/capabilities";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

export default function CapabilitiesPage() {
  const { t, to } = useLanguage();
  const c = t.capabilities;
  return (
    <>
      <PageHeader title={c.title} text={c.pageText} image={images.capsules} imageAlt={c.imageAlt} />
      <SectionContainer className="pb-0! lg:pb-0!">
        <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[17rem_1fr]">
          <nav aria-label={c.navLabel} className="lg:sticky lg:top-32 lg:self-start">
            <ul className="border-t border-line">
              {c.items.map((item, i) => (
                <li key={capabilityIds[i]} className="border-b border-line">
                  <Link to={to("capabilities", capabilityIds[i])} className="flex min-h-12 items-center py-2 font-semibold leading-normal text-navy decoration-teal decoration-2 underline-offset-8 hover:underline">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14 lg:space-y-20">
            {c.items.map((item, i) => (
              <section key={capabilityIds[i]} id={capabilityIds[i]} aria-labelledby={`${capabilityIds[i]}-title`}>
                <h2 id={`${capabilityIds[i]}-title`} className="lg:text-3xl!">{item.title}</h2>
                <p className="mt-4 max-w-prose text-lg">{item.detail}</p>
                {item.note && <p className="mt-2 max-w-prose font-semibold text-navy">{item.note}</p>}
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {item.activities.map((p) => (
                    <li key={p} className="rounded-pill bg-tint px-5 py-2 font-semibold leading-normal text-navy">{p}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </SectionContainer>
      <ClosingInvitation from="capabilities" />
    </>
  );
}

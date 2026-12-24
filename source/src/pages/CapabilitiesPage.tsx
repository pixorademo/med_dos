import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingInvitation, SupplyInquiryButton } from "@/components/sections/Partnerships";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { capabilityIds } from "@/data/capabilities";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

const number = (i: number) => String(i + 1).padStart(2, "0");

/** The capability whose section crosses the upper part of the viewport, for the index highlight. */
function useSectionInView(ids: readonly string[]) {
  const [current, setCurrent] = useState<string>(ids[0]);
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [ids]);
  return current;
}

export default function CapabilitiesPage() {
  const { t, to } = useLanguage();
  const c = t.capabilities;
  const current = useSectionInView(capabilityIds);
  return (
    <>
      <PageHeader title={c.title} text={c.pageText} image={images.capsules} imageAlt={c.imageAlt} />
      <SectionContainer className="pb-0! lg:pb-0!">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <nav aria-label={c.navLabel} className="lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)] lg:col-span-4 lg:self-start lg:pe-8">
            <ol className="border-t border-line">
              {c.items.map((item, i) => {
                const active = current === capabilityIds[i];
                return (
                  <li key={capabilityIds[i]} className="border-b border-line">
                    <Link
                      to={to("capabilities", capabilityIds[i])}
                      aria-current={active ? "location" : undefined}
                      className={`group flex min-h-13 items-baseline gap-4 border-s-[3px] py-3 ps-4 transition-[border-color] duration-150 ${active ? "border-s-blue" : "border-s-transparent hover:border-s-line"}`}
                    >
                      <span aria-hidden="true" className="w-6 shrink-0 text-[0.9375rem] font-semibold text-teal-text">{number(i)}</span>
                      <span className="font-semibold leading-normal text-navy decoration-teal decoration-2 underline-offset-[6px] group-hover:underline">{item.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="lg:col-span-8">
            {c.items.map((item, i) => (
              <section
                key={capabilityIds[i]}
                id={capabilityIds[i]}
                aria-labelledby={`${capabilityIds[i]}-title`}
                className="border-t border-line py-12 first:border-t-0 first:pt-0 last:pb-0 lg:py-16"
              >
                <span aria-hidden="true" className="block text-[1.375rem] font-semibold leading-[1.35] text-teal-text">{number(i)}</span>
                <h2 id={`${capabilityIds[i]}-title`} className="mt-3 lg:text-[2rem]">{item.title}</h2>
                <p className="lead mt-4 max-w-prose lg:mt-6">{item.detail}</p>
                <ul className="mt-8 grid max-w-prose border-t border-line sm:grid-cols-2 sm:gap-x-8">
                  {item.activities.map((p) => (
                    <li key={p} className="border-b border-line py-3 font-semibold leading-normal text-navy">{p}</li>
                  ))}
                </ul>
                {item.note && <p className="mt-8 max-w-prose border-s-4 border-line ps-4 text-[0.9375rem] leading-[1.6] rtl:leading-[1.75]">{item.note}</p>}
                {capabilityIds[i] === "institutional" && <SupplyInquiryButton className="mt-8" />}
              </section>
            ))}
          </div>
        </div>
      </SectionContainer>
      <ClosingInvitation from="capabilities" />
    </>
  );
}

import type { ReactNode } from "react";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

/** Homepage: a short introduction. `detailed` is the About page version, with the areas of business. */
export function CompanyOverview({ detailed = false, action }: { detailed?: boolean; action?: ReactNode }) {
  const { t } = useLanguage();
  const a = t.about;
  if (detailed) {
    return (
      <SectionContainer id="about" labelledBy="about-title">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_22rem] lg:gap-24">
          <div>
            <h2 id="about-title" className="max-w-prose">{a.overviewTitle}</h2>
            <dl className="mt-10 flex flex-wrap gap-x-16 gap-y-6">
              {a.milestones.map((m) => (
                <div key={m.year} className="flex flex-col">
                  <dt className="order-2 font-semibold text-navy">{m.text}</dt>
                  <dd className="font-display text-5xl font-semibold leading-tight text-blue lg:text-6xl lg:leading-tight">{m.year}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10">{a.focusTitle}</h3>
            <ul className="mt-2 max-w-prose divide-y divide-line border-b border-line">
              {a.focus.map((f) => <li key={f} className="py-3">{f}</li>)}
            </ul>
            {action && <div className="mt-7">{action}</div>}
          </div>
          <ImageContainer image={images.vials} alt={a.imageAlt} className="aspect-[2/1] w-full rounded-media object-[40%_50%] lg:aspect-[1/2]" />
        </div>
      </SectionContainer>
    );
  }

  // Homepage: text in 7 columns, a 4:3 rectangular image in 5.
  return (
    <SectionContainer id="about" labelledBy="about-title">
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7 lg:pe-12">
          <h2 id="about-title" className="max-w-prose">{a.title}</h2>
          <p className="mt-6 max-w-prose text-lg leading-[1.75] lg:text-xl lg:leading-[1.7]">{a.text}</p>
          <dl className="mt-10 grid max-w-[30rem] grid-cols-2 gap-x-8 sm:gap-x-16 lg:mt-12">
            {a.milestones.map((m) => (
              <div key={m.year} className="flex flex-col border-t border-line pt-5">
                <dt className="order-2 mt-1 font-semibold text-navy">{m.text}</dt>
                <dd className="text-5xl font-semibold leading-[1.1] text-blue lg:text-[4rem]">{m.year}</dd>
              </div>
            ))}
          </dl>
          {action && <div className="mt-8 lg:mt-10">{action}</div>}
        </div>
        <ImageContainer image={images.vials} alt={a.imageAlt} className="aspect-[4/3] w-full rounded-media object-[40%_50%] md:col-span-5" />
      </div>
    </SectionContainer>
  );
}

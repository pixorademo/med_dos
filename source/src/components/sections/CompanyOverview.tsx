import type { ReactNode } from "react";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

/** Homepage: a short introduction. `detailed` is the About page version, with the areas of business. */
export function CompanyOverview({ detailed = false, action }: { detailed?: boolean; action?: ReactNode }) {
  const { t } = useLanguage();
  const a = t.about;
  return (
    <SectionContainer id="about" labelledBy="about-title">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_22rem] lg:gap-24">
        <div>
          <h2 id="about-title" className="max-w-prose">{detailed ? a.overviewTitle : a.title}</h2>
          {!detailed && <p className="mt-6 max-w-prose text-lg">{a.text}</p>}
          <dl className="mt-10 flex flex-wrap gap-x-16 gap-y-6">
            {a.milestones.map((m) => (
              <div key={m.year} className="flex flex-col">
                <dt className="order-2 font-semibold text-navy">{m.text}</dt>
                <dd className="font-display text-5xl font-semibold leading-tight text-blue lg:text-6xl lg:leading-tight">{m.year}</dd>
              </div>
            ))}
          </dl>
          {detailed && (
            <>
              <h3 className="mt-10">{a.focusTitle}</h3>
              <ul className="mt-2 max-w-prose divide-y divide-line border-b border-line">
                {a.focus.map((f) => <li key={f} className="py-3">{f}</li>)}
              </ul>
            </>
          )}
          {action && <div className="mt-7">{action}</div>}
        </div>
        <ImageContainer image={images.vials} alt={a.imageAlt} className="aspect-[2/1] w-full rounded-pill object-[40%_50%] lg:aspect-[1/2]" />
      </div>
    </SectionContainer>
  );
}

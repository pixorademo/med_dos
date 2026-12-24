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
    // About page: text in 7 columns and a 4:3 image in 5 from 1024px; stacked, image full width, below.
    return (
      <SectionContainer id="about" labelledBy="about-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 lg:pe-12">
            <h2 id="about-title" className="max-w-prose">{a.overviewTitle}</h2>
            <dl className="mt-8 grid max-w-[30rem] grid-cols-2 gap-x-8 sm:gap-x-16 lg:mt-12">
              {a.milestones.map((m) => (
                <div key={m.year} className="flex flex-col border-t border-line pt-4">
                  <dt className="order-2 mt-1 font-semibold text-navy">{m.text}</dt>
                  <dd className="text-5xl font-semibold leading-[1.1] text-blue lg:text-[4rem]">{m.year}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-12">{a.focusTitle}</h3>
            <ul className="mt-4 max-w-prose divide-y divide-line border-y border-line">
              {a.focus.map((f) => <li key={f} className="py-4 text-navy">{f}</li>)}
            </ul>
            {action && <div className="mt-8">{action}</div>}
          </div>
          <ImageContainer image={images.vials} alt={a.imageAlt} sizes="(width >= 80rem) 29.5rem, (width >= 64rem) 38vw, 94vw" className="aspect-[4/3] w-full rounded-media lg:col-span-5" />
        </div>
      </SectionContainer>
    );
  }

  // Homepage: a concise introduction in 7 columns, a 4:3 rectangular image in 5. The milestones stay on the About page.
  return (
    <SectionContainer id="about" labelledBy="about-title">
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7 lg:pe-12">
          <h2 id="about-title" className="max-w-prose">{a.title}</h2>
          <p className="lead mt-4 max-w-prose lg:mt-6">{a.text}</p>
          {action && <div className="mt-8">{action}</div>}
        </div>
        <ImageContainer image={images.vials} alt={a.imageAlt} sizes="(width >= 80rem) 29.5rem, (width >= 48rem) 38vw, 94vw" className="aspect-[4/3] w-full rounded-media md:col-span-5" />
      </div>
    </SectionContainer>
  );
}

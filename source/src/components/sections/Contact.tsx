import { ButtonLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";
import { ContactForm } from "./ContactForm";

/** `page` is used under the contact page's own header: it adds guidance and the inquiry topics. */
export function Contact({ page = false }: { page?: boolean }) {
  const { t, to } = useLanguage();
  const c = t.contact;
  if (!page) {
    // Homepage: a short invitation in 7 columns with one button to the contact page's form; the company in 5.
    return (
      <SectionContainer id="contact" tone="tint" labelledBy="contact-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7 lg:pe-12">
            <h2 id="contact-title">{c.title}</h2>
            <p className="lead mt-4 max-w-[34rem] lg:mt-6">{c.pageText}</p>
            <ButtonLink to={to("contact", "inquiry-form")} arrow className="mt-8 w-full sm:w-auto">{c.homeCta}</ButtonLink>
          </div>
          <address className="border-t border-line pt-6 not-italic lg:col-span-5">
            <p className="text-lg font-semibold leading-[1.4] text-navy rtl:leading-[1.55]">{t.brand.full}</p>
            <p>{t.brand.country}</p>
          </address>
        </div>
      </SectionContainer>
    );
  }

  // Contact page: inquiry topics and the company in 5 columns at the start, the form card in 7 at the end.
  // The form comes first in the source, so phones reach it before the supporting details.
  return (
    <SectionContainer id="contact" tone="tint" labelledBy="contact-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <h2 id="contact-title">{c.formTitle}</h2>
          <p className="lead mt-4 max-w-prose lg:mt-6">{c.guidance}</p>
          <div className="mt-8 lg:mt-12"><ContactForm /></div>
        </div>
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pe-12">
          <h2 id="topics-title">{c.categoriesTitle}</h2>
          <p className="lead mt-4 max-w-[28rem] lg:mt-6">{c.text}</p>
          <ul aria-labelledby="topics-title" className="mt-8 border-t lg:mt-12 border-line">
            {c.categories.map((item) => (
              <li key={item.title} className="border-b border-line py-4">
                <h3 className="text-lg">{item.title}</h3>
                <p className="mt-1">{item.text}</p>
              </li>
            ))}
          </ul>
          <address className="mt-12 not-italic">
            <p className="text-lg font-semibold leading-[1.4] text-navy rtl:leading-[1.55]">{t.brand.full}</p>
            <p>{t.brand.country}</p>
          </address>
        </div>
      </div>
    </SectionContainer>
  );
}

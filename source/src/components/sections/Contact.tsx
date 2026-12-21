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
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7 lg:pe-12">
            <h2 id="contact-title">{c.title}</h2>
            <p className="mt-5 max-w-[34rem] text-lg lg:text-xl lg:leading-[1.7]">{c.pageText}</p>
            <ButtonLink to={to("contact", "inquiry-form")} className="mt-8 w-full sm:w-auto lg:mt-10">{c.homeCta}</ButtonLink>
          </div>
          <address className="border-t border-line pt-6 not-italic lg:col-span-5">
            <p className="text-lg font-semibold text-navy">{t.brand.full}</p>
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
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <h2 id="contact-title">{c.formTitle}</h2>
          <p className="mt-4 max-w-prose text-lg">{c.guidance}</p>
          <div className="mt-8"><ContactForm variant="card" /></div>
        </div>
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pe-12">
          <h2 id="topics-title">{c.categoriesTitle}</h2>
          <p className="mt-4 max-w-[28rem] text-lg">{c.text}</p>
          <ul aria-labelledby="topics-title" className="mt-8 border-t border-line">
            {c.categories.map((item) => (
              <li key={item.title} className="border-b border-line py-5">
                <h3 className="text-lg">{item.title}</h3>
                <p className="mt-1">{item.text}</p>
              </li>
            ))}
          </ul>
          <address className="mt-10 not-italic">
            <p className="text-lg font-semibold text-navy">{t.brand.full}</p>
            <p>{t.brand.country}</p>
          </address>
        </div>
      </div>
    </SectionContainer>
  );
}

import { SectionContainer } from "@/components/ui/SectionContainer";
import { useLanguage } from "@/hooks/useLanguage";
import { ContactForm } from "./ContactForm";

/** `page` is used under the contact page's own header: it adds guidance and the inquiry topics. */
export function Contact({ page = false }: { page?: boolean }) {
  const { t } = useLanguage();
  const c = t.contact;
  if (!page) {
    // Homepage: introduction and address in 5 columns, the form card in 7.
    return (
      <SectionContainer id="contact" tone="tint" labelledBy="contact-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pe-12">
            <h2 id="contact-title">{c.title}</h2>
            <p className="mt-5 max-w-[28rem] text-lg lg:text-xl lg:leading-[1.7]">{c.text}</p>
            <address className="mt-8 max-w-[28rem] border-t border-line pt-6 not-italic lg:mt-10">
              <p className="text-lg font-semibold text-navy">{t.brand.full}</p>
              <p>{t.brand.country}</p>
            </address>
          </div>
          <div className="lg:col-span-7"><ContactForm variant="card" /></div>
        </div>
      </SectionContainer>
    );
  }

  return (
    <SectionContainer id="contact" tone="tint" labelledBy="contact-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:grid-rows-[auto_1fr] lg:gap-x-20">
        <div>
          <h2 id="contact-title">{page ? c.formTitle : c.title}</h2>
          <p className="mt-5 text-lg">{page ? c.guidance : c.text}</p>
        </div>
        {/* On phones the form comes before the supporting details. */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1"><ContactForm /></div>
        <div>
          {page && (
            <>
              <h3>{c.categoriesTitle}</h3>
              <ul className="mt-3 divide-y divide-navy/25 border-y border-navy/25">
                {c.categories.map((item) => (
                  <li key={item.title} className="py-4">
                    <p className="font-semibold text-navy">{item.title}</p>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          <address className={`not-italic ${page ? "mt-8" : ""}`}>
            <p className="font-display text-lg font-semibold text-navy">{t.brand.full}</p>
            <p>{t.brand.country}</p>
          </address>
        </div>
      </div>
    </SectionContainer>
  );
}

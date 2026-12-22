import { Contact } from "@/components/sections/Contact";
import { PageHeader } from "@/components/layout/PageHeader";
import { useLanguage } from "@/hooks/useLanguage";

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader title={t.contact.title} text={t.contact.pageText} />
      <Contact page />
    </>
  );
}

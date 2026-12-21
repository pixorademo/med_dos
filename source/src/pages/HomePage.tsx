import { BusinessModel } from "@/components/sections/BusinessModel";
import { Capabilities } from "@/components/sections/Capabilities";
import { CompanyOverview } from "@/components/sections/CompanyOverview";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Partnerships } from "@/components/sections/Partnerships";
import { WhyMedDose } from "@/components/sections/WhyMedDose";
import { TextLink } from "@/components/ui/Button";
import { useLanguage } from "@/hooks/useLanguage";

export default function HomePage() {
  const { t, to } = useLanguage();
  return (
    <>
      <Hero />
      <CompanyOverview action={<TextLink to={to("about")}>{t.about.link}</TextLink>} />
      <Capabilities />
      <BusinessModel />
      <WhyMedDose />
      <Partnerships />
      <Contact />
    </>
  );
}

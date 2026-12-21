import { Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/hooks/useLanguage";
import { MainLayout } from "@/layouts/MainLayout";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import CapabilitiesPage from "@/pages/CapabilitiesPage";
import BusinessModelPage from "@/pages/BusinessModelPage";
import PartnershipsPage from "@/pages/PartnershipsPage";
import ContactPage from "@/pages/ContactPage";
import NotFoundPage from "@/pages/NotFoundPage";

const pages = (
  <>
    <Route index element={<HomePage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="capabilities" element={<CapabilitiesPage />} />
    <Route path="business-model" element={<BusinessModelPage />} />
    <Route path="partnerships" element={<PartnershipsPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </>
);

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/">{pages}</Route>
          <Route path="/en">{pages}</Route>
        </Route>
      </Routes>
    </LanguageProvider>
  );
}

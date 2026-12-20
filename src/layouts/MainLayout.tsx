import { Outlet } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollManager } from "@/hooks/useScrollManager";

export function MainLayout() {
  const { t } = useLanguage();
  useDocumentMeta();
  useScrollManager();
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-navy focus:px-6 focus:py-3 focus:text-white"
      >
        {t.a11y.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none"><Outlet /></main>
      <Footer />
    </div>
  );
}

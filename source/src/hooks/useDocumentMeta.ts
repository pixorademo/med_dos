import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metaFor } from "@/seo";

/** Keeps <title> and the description in step with client-side navigation. Static pages already ship with them. */
export function useDocumentMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, description } = metaFor(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [pathname]);
}

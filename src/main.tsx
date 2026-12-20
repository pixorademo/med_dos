import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import { languageOf } from "@/data/navigation";
import "@/styles/index.css";

/** `vite build --mode preview` makes a single page that runs without server paths, for sharing a draft. */
const Router = import.meta.env.MODE === "preview" ? MemoryRouter : BrowserRouter;

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
);

// The static 404 page is Arabic. On an unknown /en/ address its markup cannot be reused, so render afresh.
const sameLanguage = document.documentElement.lang === languageOf(location.pathname);

if (root.firstElementChild && sameLanguage) hydrateRoot(root, app);
else createRoot(root).render(app);

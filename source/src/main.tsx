import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import { languageOf, pageOf } from "@/data/navigation";
import "@/styles/index.css";

/** `vite build --mode preview` makes a single page that runs without server paths, for sharing a draft. */
const Router = import.meta.env.MODE === "preview" ? MemoryRouter : BrowserRouter;

/**
 * The folder the site is served from ("/" or e.g. "/med_dos/"), set by BASE_PATH at build time.
 * It keeps its trailing slash, so links to the home page point at the folder and are not redirected.
 */
const basename = import.meta.env.BASE_URL;

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Router basename={Router === BrowserRouter ? basename : undefined}>
      <App />
    </Router>
  </StrictMode>
);

// Reuse the prerendered markup only on the page it was made for. 404.html is served for every unknown
// address (in either language), and its links were rendered for "/404", so it is rendered afresh.
const appPath = "/" + location.pathname.slice(basename.length);
const prerenderedHere = pageOf(appPath) !== undefined && document.documentElement.lang === languageOf(appPath);

if (root.firstElementChild && prerenderedHere) hydrateRoot(root, app);
else createRoot(root).render(app);

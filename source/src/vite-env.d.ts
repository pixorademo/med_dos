/// <reference types="vite/client" />

/** The year the site was built, set in vite.config.ts. Fixed at build time so the static pages and the app agree. */
declare const __BUILD_YEAR__: string;
interface ImportMetaEnv {
  /** URL that accepts a JSON POST from the contact form. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

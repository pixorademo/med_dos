import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

/**
 * Adds the Content Security Policy to the built pages only. In `npm run dev`, Vite injects styles
 * and scripts inline, which this policy would block, so it is left out there.
 * The contact endpoint's origin is allowed for fetch, so the form can reach a service on another domain.
 */
function contentSecurityPolicy(contactEndpoint: string | undefined): Plugin {
  let connect = "'self'";
  if (contactEndpoint) {
    const invalid = () =>
      new Error(`VITE_CONTACT_ENDPOINT must be a full https:// URL or a same-origin path starting with a single "/": ${contactEndpoint}`);
    // "//host" and "/\host" start with "/" but browsers read them as another host, not a path.
    const sameOriginPath = /^\/(?![/\\])/.test(contactEndpoint);
    if (!sameOriginPath) {
      let url: URL;
      try {
        url = new URL(contactEndpoint);
      } catch {
        throw invalid();
      }
      if (url.protocol !== "https:") throw invalid();
      connect += ` ${url.origin}`;
    }
  }
  const policy = `default-src 'self'; connect-src ${connect}; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'`;
  return {
    name: "content-security-policy",
    apply: "build",
    transformIndexHtml: (html) =>
      html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
      ),
  };
}

export default defineConfig(({ command, mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // BASE_PATH is the folder the site is served from, e.g. "/med_dos/" on GitHub Pages. Default: the domain root.
  // Read from the environment or .env, like scripts/prerender.mjs, so both use the same value.
  if (command === "build" && !isSsrBuild && !env.VITE_CONTACT_ENDPOINT)
    console.warn("\nVITE_CONTACT_ENDPOINT is not set: the contact form will tell visitors that nothing was sent.\n");
  const basePath = env.BASE_PATH?.replace(/^\/+|\/+$/g, "");
  return {
    base: basePath ? `/${basePath}/` : "/",
    plugins: [react(), tailwindcss(), contentSecurityPolicy(env.VITE_CONTACT_ENDPOINT)],
    define: { __BUILD_YEAR__: JSON.stringify(String(new Date().getFullYear())) },
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  };
});

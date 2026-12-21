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
  if (contactEndpoint && !contactEndpoint.startsWith("/")) {
    let origin: string;
    try {
      origin = new URL(contactEndpoint).origin;
    } catch {
      throw new Error(`VITE_CONTACT_ENDPOINT must be a full https:// URL or a path starting with "/": ${contactEndpoint}`);
    }
    connect += ` ${origin}`;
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

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // BASE_PATH is the folder the site is served from, e.g. "/med_dos/" on GitHub Pages. Default: the domain root.
  // Read from the environment or .env, like scripts/prerender.mjs, so both use the same value.
  const basePath = env.BASE_PATH?.replace(/^\/+|\/+$/g, "");
  return {
    base: basePath ? `/${basePath}/` : "/",
    plugins: [react(), tailwindcss(), contentSecurityPolicy(env.VITE_CONTACT_ENDPOINT)],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  };
});

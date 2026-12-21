import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig(({ mode }) => {
  // BASE_PATH is the folder the site is served from, e.g. "/med_dos/" on GitHub Pages. Default: the domain root.
  // Read from the environment or .env, like scripts/prerender.mjs, so both use the same value.
  const basePath = loadEnv(mode, process.cwd(), "").BASE_PATH?.replace(/^\/+|\/+$/g, "");
  return {
    base: basePath ? `/${basePath}/` : "/",
    plugins: [react(), tailwindcss()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  };
});

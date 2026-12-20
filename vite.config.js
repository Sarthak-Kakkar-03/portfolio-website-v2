import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

const SITE_JSON = new URL("./src/data/site.json", import.meta.url);

/**
 * Fills {{site.key}} placeholders in index.html from src/data/site.json, so
 * the page title and share/SEO tags are edited in data, not in HTML. An
 * unknown key fails the build rather than shipping a broken tag.
 */
function siteData() {
  return {
    name: "site-data",
    configureServer(server) {
      server.watcher.add(SITE_JSON.pathname);
      server.watcher.on("change", (file) => {
        if (file === SITE_JSON.pathname)
          server.ws.send({ type: "full-reload" });
      });
    },
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const site = JSON.parse(readFileSync(SITE_JSON, "utf8"));
        const absolute = (path) => new URL(path, site.url).href;
        const values = { ...site, shareImageUrl: absolute(site.shareImage) };
        const escape = (s) =>
          String(s)
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;");
        return html.replace(/\{\{site\.(\w+)\}\}/g, (_, key) => {
          if (typeof values[key] !== "string")
            throw new Error(
              `index.html uses {{site.${key}}}, missing from site.json`,
            );
          return escape(values[key]);
        });
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [siteData(), react()],
});

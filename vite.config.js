import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { siteConfig } from "./src/config/site.js";

// Fills the __TOKENS__ in index.html from src/config/site.js
const htmlFromConfig = () => ({
  name: "html-from-site-config",
  transformIndexHtml(html) {
    const { seo, siteUrl } = siteConfig;
    const base = siteUrl.replace(/\/$/, "");
    return html
      .replaceAll("__SITE_TITLE__", seo.title)
      .replaceAll("__SITE_DESC__", seo.description)
      .replaceAll("__SITE_URL__", base || "/")
      .replaceAll("__OG_IMAGE__", `${base}/og.png`);
  },
});

export default defineConfig({ plugins: [react(), htmlFromConfig()] });

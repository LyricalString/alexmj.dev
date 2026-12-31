// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://alexmj.dev",
  output: "static",
  trailingSlash: "ignore",
  // Astro 7 defaults to "jsx", which drops the spaces between inline elements.
  compressHTML: true,
  build: { inlineStylesheets: "always" },
  integrations: [sitemap()],
});

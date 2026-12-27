import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || "https://ojbkxiongdei.github.io",
  base: process.env.BASE_PATH || "/cloudops-lab/",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});

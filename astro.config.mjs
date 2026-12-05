// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages adresi: https://cronbi-com.github.io/segikaraca/
// segika.com bu siteye bağlanınca SITE_URL=https://www.segika.com ve SITE_BASE=/ verilir.
const SITE = process.env.SITE_URL ?? 'https://cronbi-com.github.io';
const BASE = process.env.SITE_BASE ?? '/segikaraca';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  security: {
    csp: {
      directives: [
        "default-src 'self'", "base-uri 'none'", "object-src 'none'",
        "frame-src 'none'", "form-action 'self'", "img-src 'self' data:",
        "media-src 'self'", "font-src 'self'",
      ],
      // Fiyat rayı ve görünürlük stilleri CSS değişkenlerini inline günceller.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
});

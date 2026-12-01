// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages adresi: https://cronbi-com.github.io/segika/
// segika.com bu siteye bağlanınca SITE_URL=https://www.segika.com ve SITE_BASE=/ verilir.
const SITE = process.env.SITE_URL ?? 'https://cronbi-com.github.io';
const BASE = process.env.SITE_BASE ?? '/segika';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
});

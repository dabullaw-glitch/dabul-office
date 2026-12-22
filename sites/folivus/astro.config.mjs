// Lawyers directory (working name in src/config/brand.ts). Static Astro site.
// preview (default): GitHub Pages under /dabul-office/folivus/, hidden from search engines (PREVIEW=1).
// production later: SITE_URL=https://<domain> BASE=/ PREVIEW=0 npm run build (the domain comes from launch.json in CI).
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
// monthly subscriptions (22.12.2026): one build switch, src/data/plans.json monthly.enabled. Off = the code of the monthly
// screens is removed from the build. MONTHLY=1 in the environment builds them for a look, without changing the switch.
const MONTHLY = process.env.MONTHLY === '1' || JSON.parse(fs.readFileSync(new URL('./src/data/plans.json', import.meta.url), 'utf8')).monthly?.enabled === true;

const SITE = process.env.SITE_URL || 'https://dabullaw-glitch.github.io';
const BASE = process.env.BASE ?? '/dabul-office/folivus/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { assets: 'assets', inlineStylesheets: 'never', format: 'directory' },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 }, define: { __MONTHLY__: JSON.stringify(MONTHLY) } },
});

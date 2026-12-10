import { existsSync, readFileSync } from "node:fs";

const required = [
  "src/pages/index.astro",
  "src/pages/en/index.astro",
  "src/pages/blog/index.astro",
  "src/pages/en/blog/index.astro",
  "src/pages/blog/[id].astro",
  "src/pages/en/blog/[id].astro",
  "src/pages/proyectos/[id].astro",
  "src/pages/en/projects/[id].astro",
];
const missing = required.filter((file) => !existsSync(file));
if (missing.length) throw new Error(`Missing i18n routes: ${missing.join(", ")}`);
const config = readFileSync("astro.config.mjs", "utf8");
for (const token of ['locales: ["es", "en"]', 'defaultLocale: "es"', "prefixDefaultLocale: false"]) {
  if (!config.includes(token)) throw new Error(`Missing Astro i18n setting: ${token}`);
}
const layout = readFileSync("src/layouts/BaseLayout.astro", "utf8");
for (const token of ['<html lang={lang}>', 'hreflang={lang}', 'hreflang="x-default"']) {
  if (!layout.includes(token)) throw new Error(`Missing SEO i18n output: ${token}`);
}
console.log(`i18n smoke test passed: ${required.length} localized routes and SEO language alternates verified.`);

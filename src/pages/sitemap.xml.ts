import type { APIRoute } from "astro";
import { asuncionPlaces } from "../data/asuncion-places";
import { regionalGuides, regionalGuidePath } from "../data/regional-guides";
import { locales } from "../data/site";

const guides = Object.keys(import.meta.glob("./es/*.astro"))
  .filter((file) => !file.includes("["))
  .map((file) => file.replace(/^\.\/es\//, "/es/").replace(/\.astro$/, "/"))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const paths = [...locales.map((locale) => `/${locale}/`), ...guides, ...asuncionPlaces.map(({ slug }) => `/es/${slug}/`), ...regionalGuides.map(({ slug }) => regionalGuidePath(slug))];
  const entries = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};

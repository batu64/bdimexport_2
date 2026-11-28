// /sitemaps/sitemap-metal.xml — Çok Dilli Metal İşleme & Kesici Takımlar Topikal Kalesi Sitemap.
import { fileLastMod } from "@/lib/seo/lastmod";
import { getAllMetalSitemapEntries } from "@/lib/seo/metal/registry";

export const dynamic = "force-static";

const BASE = "https://bdimexport.com";

export function GET(): Response {
  const mod = fileLastMod("lib", "seo", "metal", "registry.ts");
  const urls = getAllMetalSitemapEntries()
    .map(({ page }) => `  <url><loc>${BASE}${page.fullPath}</loc><lastmod>${mod}</lastmod><changefreq>weekly</changefreq></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
}

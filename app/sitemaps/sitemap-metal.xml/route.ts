// /sitemaps/sitemap-metal.xml — Çok Dilli Metal İşleme & Kesici Takımlar Topikal Kalesi + Google Image Sitemap.
import { fileLastMod } from "@/lib/seo/lastmod";
import { getMetalPageImagesForSitemap } from "@/lib/seo/metal/media";
import { getAllMetalSitemapEntries } from "@/lib/seo/metal/registry";

export const dynamic = "force-static";

const BASE = "https://bdimexport.com";

function xmlEscape(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET(): Response {
  const mod = fileLastMod("lib", "seo", "metal", "registry.ts");
  const urls = getAllMetalSitemapEntries()
    .map(({ page }) => {
      const imgs = getMetalPageImagesForSitemap(page)
        .map(
          (im) =>
            `\n    <image:image><image:loc>${xmlEscape(im.loc)}</image:loc><image:title>${xmlEscape(im.title)}</image:title></image:image>`,
        )
        .join("");
      return `  <url><loc>${xmlEscape(`${BASE}${page.fullPath}`)}</loc><lastmod>${mod}</lastmod><changefreq>weekly</changefreq>${imgs}\n  </url>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
}

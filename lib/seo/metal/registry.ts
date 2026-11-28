// Merkezi Çok Dilli Metal İşleme & Kesici Takımlar Sayfa Kayıt Defteri (Registry).
// Hreflang karşılıklılığı, Sitemap ve tüm Next.js App Router sayfaları tek doğruluk kaynağı olarak buradan beslenir.
import { PACK_TR } from "./wave1-tr";
import { PACK_EN } from "./wave1-en";
import { PACK_DE } from "./wave1-de";
import { PACK_FR } from "./wave1-fr";
import { PACK_AR } from "./wave1-ar";
import { PACK_FI } from "./wave2-fi";
import { PACK_SV } from "./wave2-sv";
import { PACK_NO } from "./wave2-no";
import { PACK_HU } from "./wave2-hu";
import { PACK_NL } from "./wave3-nl";
import { PACK_PL } from "./wave3-pl";
import { PACK_IT } from "./wave3-it";
import { PACK_RO } from "./wave3-ro";
import { PACK_DA } from "./wave3-da";
import { PACK_CS } from "./wave3-cs";
import type { LocalePack } from "./pack-builder";
import type { MetalLocale, MetalLocaleUi, MetalPageData, MetalPageKey, MetalTrack } from "./types";

const SITE_BASE = "https://bdimexport.com";

const PACKS: LocalePack[] = [
  PACK_TR,
  PACK_EN,
  PACK_DE,
  PACK_FR,
  PACK_AR,
  PACK_FI,
  PACK_SV,
  PACK_NO,
  PACK_HU,
  PACK_NL,
  PACK_PL,
  PACK_IT,
  PACK_RO,
  PACK_DA,
  PACK_CS,
];

const PACK_MAP = new Map<MetalLocale, LocalePack>(PACKS.map((p) => [p.locale, p]));

export const ACTIVE_METAL_LOCALES: MetalLocale[] = PACKS.map((p) => p.locale);

const HREFLANG_LABEL: Record<MetalLocale, string> = {
  tr: "Türkçe",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  ar: "العربية",
  fi: "Suomi",
  sv: "Svenska",
  no: "Norsk",
  hu: "Magyar",
  nl: "Nederlands",
  pl: "Polski",
  it: "Italiano",
  ro: "Română",
  da: "Dansk",
  cs: "Čeština",
};

export function getMetalPack(locale: MetalLocale): LocalePack | undefined {
  return PACK_MAP.get(locale);
}

export function getMetalUi(locale: MetalLocale): MetalLocaleUi | undefined {
  return PACK_MAP.get(locale)?.ui;
}

export function getMetalTrackPages(locale: MetalLocale, track: MetalTrack): MetalPageData[] {
  return PACK_MAP.get(locale)?.pages.filter((p) => p.track === track) ?? [];
}

export function getAllLocaleMetalPages(locale: MetalLocale): MetalPageData[] {
  return PACK_MAP.get(locale)?.pages ?? [];
}

export function getMetalPage(locale: MetalLocale, track: MetalTrack, slug = ""): MetalPageData | undefined {
  return PACK_MAP.get(locale)?.pages.find((p) => p.track === track && p.slug === slug);
}

export function getMetalSpokeParams(locale: MetalLocale, track: MetalTrack): { slug: string }[] {
  return getMetalTrackPages(locale, track)
    .filter((p) => p.slug !== "")
    .map((p) => ({ slug: p.slug }));
}

export function getMetalAlternates(key: MetalPageKey, selfFullPath: string): {
  canonical: string;
  languages: Record<string, string>;
} {
  const languages: Record<string, string> = {};
  let enHref = "";
  for (const pack of PACKS) {
    const match = pack.pages.find((p) => p.key === key);
    if (!match) continue;
    const url = `${SITE_BASE}${match.fullPath}`;
    if (pack.locale === "tr") {
      languages.tr = url;
      languages["tr-TR"] = url;
    } else if (pack.locale === "de") {
      languages.de = url;
      languages["de-DE"] = url;
      languages["de-AT"] = url;
      languages["de-CH"] = url;
    } else {
      languages[pack.locale] = url;
      if (pack.locale === "en") enHref = url;
    }
  }
  languages["x-default"] = enHref || `${SITE_BASE}${selfFullPath}`;
  return {
    canonical: `${SITE_BASE}${selfFullPath}`,
    languages,
  };
}

export function getMetalSwitchers(key: MetalPageKey, currentLocale: MetalLocale): { label: string; href: string; lang: string }[] {
  const priorityOrder: MetalLocale[] = ["en", "de", "tr", "fr", "ar", "sv", "no", "fi", "hu"];
  const items: { label: string; href: string; lang: string }[] = [];
  for (const loc of priorityOrder) {
    if (loc === currentLocale) continue;
    const pack = PACK_MAP.get(loc);
    const match = pack?.pages.find((p) => p.key === key);
    if (match) {
      items.push({ label: HREFLANG_LABEL[loc], href: match.fullPath, lang: loc });
    }
    if (items.length >= 4) break;
  }
  return items;
}

export function getAllMetalSitemapEntries(): {
  page: MetalPageData;
  languages: Record<string, string>;
}[] {
  const out: { page: MetalPageData; languages: Record<string, string> }[] = [];
  for (const pack of PACKS) {
    for (const page of pack.pages) {
      const alt = getMetalAlternates(page.key, page.fullPath);
      out.push({ page, languages: alt.languages });
    }
  }
  return out;
}

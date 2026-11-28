import type { MetalFaqItem, MetalLocale, MetalLocaleUi, MetalPageData, MetalPageKey, MetalSpecTableKind, MetalTrack } from "./types";

export type RawMetalPageInput = {
  key: MetalPageKey;
  track: MetalTrack;
  slug: string;
  metaTitle: string; // must be <= 60 chars
  metaDescription: string; // 120-158 chars
  eyebrow: string;
  h1: string;
  subtitle: string;
  geoCapsule: string;
  cardTitle: string;
  cardDesc: string;
  specTables: readonly MetalSpecTableKind[];
  defaultCalcTab: "sheet" | "tube" | "saw";
  faq: MetalFaqItem[];
};

export function buildLocalePages(
  locale: MetalLocale,
  dir: "ltr" | "rtl",
  ogLocale: string,
  areaServed: string[],
  metalBasePath: string,
  toolsBasePath: string,
  rawPages: readonly RawMetalPageInput[],
): MetalPageData[] {
  return rawPages.map((p) => {
    const base = p.track === "metal" ? metalBasePath : toolsBasePath;
    const fullPath = p.slug ? `${base}/${p.slug}` : base;
    if (p.metaTitle.length > 60) {
      throw new Error(`SEO title > 60 chars (${p.metaTitle.length}): [${locale}] ${p.metaTitle}`);
    }
    return {
      locale,
      track: p.track,
      key: p.key,
      slug: p.slug,
      fullPath,
      dir,
      ogLocale,
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      eyebrow: p.eyebrow,
      h1: p.h1,
      subtitle: p.subtitle,
      geoCapsule: p.geoCapsule,
      cardTitle: p.cardTitle,
      cardDesc: p.cardDesc,
      areaServed,
      specTables: p.specTables,
      defaultCalcTab: p.defaultCalcTab,
      defaultRfqOption: p.key,
      faq: p.faq,
    };
  });
}

export type LocalePack = {
  locale: MetalLocale;
  ui: MetalLocaleUi;
  pages: MetalPageData[];
};

// Ortak tip tanımları: Ahşap Elektrik & Telekom Direkleri Topikal Kale (Hub & Spoke — EN / AR / FR).

export type PoleSpokeLocale = "en" | "ar" | "fr";

export type PoleSpokeTableRow = {
  cells: string[];
  specId: string;
  destId?: string;
  notes?: string;
  waText: string;
  highlight?: boolean;
};

export type PoleSpokeSection = {
  badge: string;
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  specId: string;
  destId?: string;
  notes?: string;
};

export type PoleSpoke = {
  slug: string;
  locale: PoleSpokeLocale;
  sku: string;
  mpn: string;
  metaTitle: string; // ZORUNLU <= 60 karakter
  metaDescription: string; // 120–158 karakter
  ogLocale: string;
  areaServed: string[];
  hubTag: string;
  hubSummary: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  heroTrust: [string, string, string];
  heroWaText: string;
  geoCapsuleLabel: string;
  geoCapsuleAnswer: string;
  tableEyebrow: string;
  tableTitle: string;
  tableLead: string;
  tableHeaders: string[];
  tableRows: PoleSpokeTableRow[];
  sections: PoleSpokeSection[];
  defaultSpecId: string;
  defaultDestId: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  crossAlternates?: Partial<Record<PoleSpokeLocale, string>>; // Karşılık gelen dilin tam yolu (örn. "/en/fr/wooden-utility-poles/senegal-senelec")
  regionalAlternates?: Record<string, string>; // Bölgesel BCP-47 etiketleri (örn. "ar-LY", "en-LY", "ar-JO", "en-JO")
};

export function buildPoleSpokeLanguages(spoke: PoleSpoke, siteUrl = "https://bdimexport.com"): Record<string, string> {
  const prefix =
    spoke.locale === "ar"
      ? "/en/ar/wooden-utility-poles"
      : spoke.locale === "fr"
        ? "/en/fr/wooden-utility-poles"
        : "/en/wooden-utility-poles";
  const selfUrl = `${siteUrl}${prefix}/${spoke.slug}`;
  const languages: Record<string, string> = { [spoke.locale]: selfUrl };

  if (spoke.crossAlternates?.en) {
    const enUrl = `${siteUrl}${spoke.crossAlternates.en}`;
    languages.en = enUrl;
    languages["x-default"] = enUrl;
  } else if (spoke.locale === "en") {
    languages["x-default"] = selfUrl;
  } else if (spoke.crossAlternates?.ar) {
    languages["x-default"] = `${siteUrl}${spoke.crossAlternates.ar}`;
  } else {
    languages["x-default"] = selfUrl;
  }

  if (spoke.crossAlternates?.ar) languages.ar = `${siteUrl}${spoke.crossAlternates.ar}`;
  if (spoke.crossAlternates?.fr) languages.fr = `${siteUrl}${spoke.crossAlternates.fr}`;

  for (const [tag, relPath] of Object.entries(spoke.regionalAlternates ?? {})) {
    languages[tag] = `${siteUrl}${relPath}`;
  }

  return languages;
}

export type MetalLocale =
  | "tr"
  | "en"
  | "de"
  | "fr"
  | "ar"
  | "fi"
  | "sv"
  | "no"
  | "hu"
  | "nl"
  | "pl"
  | "it"
  | "ro"
  | "da"
  | "cs";

export type MetalTrack = "metal" | "tools";

export type MetalPageKey =
  | "metal-hub"
  | "fiber-laser"
  | "tube-laser"
  | "press-brake"
  | "welding"
  | "custom-machinery"
  | "saw-blade-bodies"
  | "tools-hub"
  | "pcd-dia-tools"
  | "tct-saw-blades"
  | "carbide-bits-holders";

export type MetalSpecTableKind =
  | "metal-overview"
  | "fiber-laser"
  | "tube-laser"
  | "press-brake"
  | "welding"
  | "custom-machinery"
  | "saw-blade-bodies"
  | "tools-overview"
  | "pcd-dia"
  | "tct-saws"
  | "beam-saws"
  | "carbide-holders";

export type MetalFaqItem = {
  q: string;
  a: string;
};

export type MetalPageData = {
  locale: MetalLocale;
  track: MetalTrack;
  key: MetalPageKey;
  slug: string; // "" for hub pages, or spoke slug
  fullPath: string; // leading slash, no trailing slash (e.g. "/metal-isleme" or "/en/metal-fabrication/fiber-laser-cutting")
  dir: "ltr" | "rtl";
  ogLocale: string;
  metaTitle: string; // strictly <= 60 chars
  metaDescription: string; // 120-158 chars
  eyebrow: string;
  h1: string;
  subtitle: string;
  geoCapsule: string;
  cardTitle: string;
  cardDesc: string;
  areaServed: string[];
  specTables: readonly MetalSpecTableKind[];
  defaultCalcTab: "sheet" | "tube" | "saw";
  defaultRfqOption: MetalPageKey;
  faq: MetalFaqItem[];
};

export type MetalLocaleUi = {
  locale: MetalLocale;
  dir: "ltr" | "rtl";
  channelMode: "whatsapp_first" | "email_first";
  homeName: string;
  homeUrl: string;
  metalHubTitle: string;
  metalHubPath: string;
  toolsHubTitle: string;
  toolsHubPath: string;
  factoryBanner: string;
  backToHub: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  trustChips: string[];
  capsuleTitle: string;
  specsEyebrow: string;
  specsTitle: string;
  specsLead: string;
  decisionEyebrow: string;
  decisionTitle: string;
  decisionHeaders: [string, string, string, string];
  decisionRows: [string, string, string, string][];
  calcEyebrow: string;
  calcTitle: string;
  calcLead: string;
  calcTabs: { sheet: string; tube: string; saw: string };
  calcFields: {
    material: string;
    widthMm: string;
    lengthMm: string;
    thicknessMm: string;
    qty: string;
    profileType: string;
    roundOpt: string;
    boxOpt: string;
    outerMm: string;
    sideBMm: string;
    wallMm: string;
    bladeDiaMm: string;
    rpm: string;
    totalWeightKg: string;
    unitWeightKg: string;
    estPallets: string;
    bars6m: string;
    cuttingSpeedMs: string;
    speedZone: string;
    zoneOptimal: string;
    zoneCheck: string;
    transferBtn: string;
  };
  rfqEyebrow: string;
  rfqTitle: string;
  rfqLead: string;
  rfqSteps: {
    step1: string;
    step2: string;
    step3: string;
    materialLabel: string;
    seriesLabel: string;
    incotermLabel: string;
    countryLabel: string;
    companyLabel: string;
    emailLabel: string;
    cadLabel: string;
    ndaLabel: string;
    notesLabel: string;
    submitBtn: string;
    copyBtn: string;
    copiedLabel: string;
    emailBtn: string;
    waBtn: string;
    refPrefix: string;
    deckTitle: string;
    deckBtn: string;
    deckSent: string;
    materials: string[];
    series: string[];
    incoterms: string[];
  };
  clusterEyebrow: string;
  clusterTitle: string;
  faqEyebrow: string;
  faqTitle: string;
  tableLabels: Record<MetalSpecTableKind, { title: string; headers: string[] }>;
};

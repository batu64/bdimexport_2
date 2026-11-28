// Çok Dilli (TR / EN / DE / ZH) Ticaret Radarı Kataloğu — 8 Doğrulanmış Veritabanı Aracı + 4 Dil Hub Metinleri
// KURAL: Tüm metaTitle değerleri <= 60 karakterdir (seo-geo-audit.mjs zorunlu kuralı).
import type { RadarLocale, RadarToolId } from "./types";

export interface RadarFaqItem {
  q: string;
  a: string;
}

export interface RadarRelatedLink {
  label: string;
  href: string;
}

export interface RadarLocalizedToolCopy {
  slug: string;
  badge: string;
  shortTitle: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lead: string;
  geoCapsule: string;
  authorityLabel: string;
  ctaServiceLabel: string;
  ctaServiceHref: string;
  relatedLinks: RadarRelatedLink[];
  faq: RadarFaqItem[];
}

export interface RadarToolDefinition {
  id: RadarToolId;
  order: number;
  moduleCode: string;
  recordCount: number;
  collections: string[];
  locales: Record<RadarLocale, RadarLocalizedToolCopy>;
}

export const RADAR_HUB_PATHS: Record<RadarLocale, string> = {
  tr: "/araclar",
  en: "/en/tools",
  de: "/de/tools",
  zh: "/zh/tools",
};

export interface RadarHubLocaleCopy {
  navLabel: string;
  metaTitle: string;
  metaDesc: string;
  eyebrow: string;
  h1: string;
  lead: string;
  liveBadge: string;
  recordsLabel: string;
  openToolLabel: string;
  extraCalcTitle: string;
  extraCalcDesc: string;
  extraCalcHref: string;
  ctaTitle: string;
  ctaLead: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
  faqTitle: string;
  faq: RadarFaqItem[];
}

export const RADAR_HUB_COPY: Record<RadarLocale, RadarHubLocaleCopy> = {
  tr: {
    navLabel: "Araçlar",
    metaTitle: "Ticaret Radarı: 8 Ücretsiz İthalat & İhracat Aracı",
    metaDesc:
      "ISO 668 konteyner/AQL, Çin USCC/IBAN doğrulama, REACH CAS kimyasal sorgu, AB CBAM karbon, DG SANTE MRL, TAREKS/CE, STA tarife ve Resmi Gazete GTİP radarı.",
    eyebrow: "Canlı Ticaret İstihbarat Portalı · 8 Doğrulanmış Resmi Veritabanı · 995 Kayıt",
    h1: "Dış Ticaret Radarı: Canlı İthalat, İhracat ve Mevzuat Araçları",
    lead: "Kapora göndermeden veya konteyner mühürlemeden önce resmi hükümet API'leri (AB TARIC, DG SANTE, UK Tariff, USITC, ECHA, ISO ve T.C. Ticaret Bakanlığı tebliğleri) ile doğrulanmış 8 canlı veritabanı üzerinde ücretsiz sorgulama ve simülasyon yapın.",
    liveBadge: "Canlı Veri Havuzu: radar-api.bdimexport.com",
    recordsLabel: "doğrulanmış kayıt",
    openToolLabel: "Aracı Aç ve Sorgula",
    extraCalcTitle: "Çin Gümrük Vergisi, İGV ve Gözetim Hesaplayıcı",
    extraCalcDesc: "CIF matrahı, İlave Gümrük Vergisi (İGV), gözetim kıymet farkı ve indirilemeyecek KDV maliyet simülatörü.",
    extraCalcHref: "/ithalat/cin-gumruk-vergisi-hesaplama",
    ctaTitle: "Araç Çıktısını Sahada Doğrulamamız İçin 24 Saatte Teklif Alın",
    ctaLead: "Çin veya Türkiye'de fabrika sicil doğrulaması, ISO 2859-1 AQL yükleme denetimi veya GTİP maliyet raporu için ekibimiz sahada.",
    ctaPrimaryLabel: "Akıllı RFQ Başlat (24s)",
    ctaPrimaryHref: "/rfq",
    ctaSecondaryLabel: "Ticari İstihbarat Hizmeti",
    ctaSecondaryHref: "/ticari-istihbarat",
    faqTitle: "Ticaret Radarı Veritabanları Hakkında Sık Sorulan Sorular",
    faq: [
      {
        q: "Ticaret Radarı araçlarındaki veriler hangi resmi kaynaklardan besleniyor?",
        a: "Tüm 8 modül; Avrupa Komisyonu DG SANTE v3.0, AB Kuzey İrlanda TARIC (XI) API, İngiltere UK Global Tariff API, ABD USITC HTS & openFDA, ECHA REACH SVHC, ISO 668 / ISO 2859-1 / ISO 13616, Çin GB 32100-2015 ve T.C. Ticaret Bakanlığı ÜGD / Resmi Gazete kaynaklarından matematiksel sağlama testleriyle (4.769 kontrol) doğrulanarak PocketBase (radar-api.bdimexport.com) üzerinde sunulur.",
      },
      {
        q: "GTİP, CAS numarası veya pestisit limiti değiştiğinde bildirim alabilir miyim?",
        a: "Evet. Her aracın altındaki KVKK uyumlu Radar Alarm kutusuna izlediğiniz GTİP kodunu, CAS numarasını veya tarım ürününü bırakarak e-posta ya da WhatsApp üzerinden resmi değişiklik uyarısı talep edebilirsiniz.",
      },
      {
        q: "Neden 12 haneli bağlayıcı vergi beyannamesi yerine ön fizibilite ve arbitraj sunuluyor?",
        a: "Resmi gümrük tahakkuku tescil günündeki döviz kuru, menşe şahadetnamesi ve gümrük müşaviri beyanıyla kesinleşir. Portalımız sipariş öncesi %99 doğrulukla riskleri, TAREKS şartlarını, CBAM karbon yükünü ve Çin-Türkiye tarife farkını görmenizi sağlar.",
      },
    ],
  },
  en: {
    navLabel: "Tools",
    metaTitle: "Trade Intelligence Tools: 8 Live B2B Calculators",
    metaDesc:
      "Free B2B trade intelligence tools: ISO 668 container & AQL calculator, China USCC/IBAN verifier, REACH SVHC CAS checker, EU CBAM, Pesticide MRL & Tariff Radar.",
    eyebrow: "Live Trade Intelligence Portal · 8 Verified Government & ISO Databases · 995 Records",
    h1: "B2B Trade Intelligence Tools, Verifiers & Tariff Calculators",
    lead: "Run instant pre-shipment checks powered by live EU TARIC, UK Global Tariff, USITC HTS, EC DG SANTE, ECHA SVHC, China GB 32100-2015, and ISO standards before wiring a deposit or sealing a container.",
    liveBadge: "Live API Connected: radar-api.bdimexport.com",
    recordsLabel: "verified records",
    openToolLabel: "Launch Interactive Tool",
    extraCalcTitle: "US Division Dual-Hub Tariff & Landed Cost Desk",
    extraCalcDesc: "Side-by-side US Section 301 (China) vs. Türkiye MFN 10-digit HTS procurement modeling by BDIMEXPORT LLC.",
    extraCalcHref: "/en/us/customs-hts-landed-cost-and-supplier-verification",
    ctaTitle: "Need On-Site Verification in Türkiye or China Within 24–48 Hours?",
    ctaLead: "Turn your calculator result into an on-ground factory audit, ISO 2859-1 AQL inspection, or 72h supplier due diligence brief.",
    ctaPrimaryLabel: "Start Smart RFQ (24h)",
    ctaPrimaryHref: "/en/rfq",
    ctaSecondaryLabel: "Container Loading QC",
    ctaSecondaryHref: "/en/services/container-loading",
    faqTitle: "Frequently Asked Questions About Our Trade Intelligence Databases",
    faq: [
      {
        q: "Where does Bdimexport source the data behind these 8 tools?",
        a: "Every dataset is deterministically verified (4,769 automated checks) against primary sources: EU TARIC (XI API v2), UK Trade Tariff API v2, USITC REST API, EC DG SANTE Pesticide Data Lake v3.0, US openFDA, ECHA Candidate List, ISO 668 / 2859-1 / 13616, China GB 32100-2015, and Turkish Ministry of Trade Communiqués.",
      },
      {
        q: "Are checksum verifications for China USCC, IBAN, and CAS numbers executed mathematically?",
        a: "Yes. China 18-character USCC codes run full Mod-31 validation, IBANs run ISO 13616 Mod-97 validation with cross-country beneficiary mismatch detection, Turkish VKNs run Mod-10, and CAS/EC chemical identifiers run ACS Mod-10 and EINECS Mod-11 checks.",
      },
      {
        q: "Can I book an inspector or due diligence report directly from a tool result?",
        a: "Yes. Each tool lets you subscribe to regulatory alerts for specific HS/CAS codes or transfer your parameters directly into our 24-hour Smart RFQ and WhatsApp operations desk.",
      },
    ],
  },
  de: {
    navLabel: "Tools & Rechner",
    metaTitle: "Außenhandels-Tools: 8 Live-Zoll- & QC-Rechner",
    metaDesc:
      "Kostenlose B2B-Import-Tools für DACH: Container- & AQL-Rechner, China-USCC/IBAN-Prüfung, REACH-CAS-Check, EU-CBAM-Rechner, Pestizid-MRL & A.TR-Zoll-Radar.",
    eyebrow: "Live-Handelsintelligenz · 8 Verifizierte Behörden- & ISO-Datenbanken · 995 Datensätze",
    h1: "Interaktive Außenhandels-, Zoll- und Qualitätskontroll-Tools",
    lead: "Prüfen Sie Containerladung, AQL-Stichproben nach ISO 2859-1, Lieferanten-Handelsregister (China USCC / IBAN), REACH-SVHC-Stoffe, EU-CBAM-Kosten und A.TR-Zollvorteile live vor Ihrer Bestellung.",
    liveBadge: "Live-Datenbank aktiv: radar-api.bdimexport.com",
    recordsLabel: "geprüfte Einträge",
    openToolLabel: "Tool öffnen",
    extraCalcTitle: "DACH Zoll- & A.TR-Ratgeber (Türkei vs. China)",
    extraCalcDesc: "Praxisleitfaden zu A.TR-Warenverkehrsbescheinigung, Einfuhrumsatzsteuer, Antidumping und CBAM.",
    extraCalcHref: "/de/ratgeber/import-tuerkei-zoll-atr",
    ctaTitle: "Wünschen Sie eine unabhängige Werksprüfung vor Ort in 24–48 Stunden?",
    ctaLead: "Unsere Ingenieure in der Türkei und China prüfen Lieferanten, AQL-Qualität und Containerverladung mit Fotoprotokoll.",
    ctaPrimaryLabel: "Angebot in 24 h anfordern",
    ctaPrimaryHref: "/de/anfrage",
    ctaSecondaryLabel: "Werksprüfung Türkei & China",
    ctaSecondaryHref: "/de/leistungen/werkspruefung",
    faqTitle: "Häufig gestellte Fragen zu den Bdimexport Außenhandels-Tools",
    faq: [
      {
        q: "Aus welchen Quellen stammen die Zollsätze, MRL-Werte und CBAM-Faktoren?",
        a: "Alle 8 Module basieren auf amtlichen Primärquellen (EU TARIC XI API, EC DG SANTE v3.0, ECHA REACH-Kandidatenliste, EU-Verordnung 2023/956 & 2025/2083 sowie ISO 668 / 2859-1 / 13616) und werden über unsere PocketBase-Instanz live bereitgestellt.",
      },
      {
        q: "Sind die Tools für Einkäufer in Deutschland, Österreich und der Schweiz kostenlos?",
        a: "Ja. Sämtliche Berechnungen und Prüfsummentests stehen Einkäufern im DACH-Raum kostenlos und ohne Registrierungspflicht zur Verfügung.",
      },
    ],
  },
  zh: {
    navLabel: "外贸工具箱",
    metaTitle: "外贸智能工具箱：8大海关与验货在线查询系统｜Bdimexport",
    metaDesc:
      "免费B2B外贸合规与计算工具：土耳其TAREKS/CE认证向导、集装箱CBM与AQL抽样计算器、18位统一信用代码与IBAN核验、欧盟CBAM碳关税、REACH查询与关税雷达。",
    eyebrow: "实时外贸合规与数据雷达 · 8大官方验证数据库 · 995条权威记录",
    h1: "中土双枢纽外贸合规、清关与装柜在线工具箱",
    lead: "发货前免费核查：出口土耳其 TAREKS/ÜGD 检验与中英文工厂装柜清单、ISO 668 集装箱排柜与 AQL 验货抽样、欧盟 CBAM 碳税、REACH 限用化学物质及中土欧美关税对比。",
    liveBadge: "实时数据库已连接：radar-api.bdimexport.com",
    recordsLabel: "条验证数据",
    openToolLabel: "立即打开工具",
    extraCalcTitle: "中国企业出口土耳其清关、TAREKS认证与本地获客指南",
    extraCalcDesc: "详解土耳其海关流程、CE/TSE测试、本地客户实地拜访促单与合规代收货款方案。",
    extraCalcHref: "/zh/insights/tuerqi-chukou-qingguan-zhinan",
    ctaTitle: "需要土耳其81省本土团队协助清关、TAREKS认证或登门拜访买家？",
    ctaLead: "添加官方微信（bdimexport），中文沟通，24小时内获取一对一落地方案与报价。",
    ctaPrimaryLabel: "通过微信联系我们",
    ctaPrimaryHref: "/zh#wechat",
    ctaSecondaryLabel: "产品合规与认证服务",
    ctaSecondaryHref: "/zh/services/chanpin-renzheng",
    faqTitle: "外贸工具箱常见问题",
    faq: [
      {
        q: "工具箱里的土耳其TAREKS法规和欧盟关税数据来自哪里？",
        a: "全部8大模块均同步自官方一手数据源：土耳其贸易部（ÜGD 1-25号进口检验公报）、欧盟TARIC官方API、欧盟DG SANTE农药残留库、ECHA REACH名录以及ISO国际标准。",
      },
      {
        q: "中国工厂可以直接复制工具生成的中文装柜前检查清单吗？",
        a: "可以！第6号工具（土耳其TAREKS/CE认证向导）专门提供中土双语出货前铭牌、DoC符合性声明与检测报告核对清单，支持一键复制发给车间与单证部。",
      },
    ],
  },
};

export const RADAR_TOOLS: RadarToolDefinition[] = [
  // =========================================================================
  // 01. KONTEYNER CBM & ISO 2859-1 AQL
  // =========================================================================
  {
    id: "container-aql",
    order: 1,
    moduleCode: "01-container-aql",
    recordCount: 201,
    collections: ["containers_specs", "aql_lot_codes", "aql_sampling_plans"],
    locales: {
      tr: {
        slug: "konteyner-cbm-ve-aql-hesaplama",
        badge: "MODÜL 01 · LOJİSTİK & KALİTE KONTROL",
        shortTitle: "Konteyner CBM, Palet & ISO 2859-1 AQL Hesaplayıcı",
        metaTitle: "Konteyner CBM, Palet ve ISO 2859-1 AQL Hesaplama",
        metaDesc:
          "20GP, 40GP, 40HQ, 45HQ ve Mega TIR için koli/palet CBM doluluk hesabı ve ISO 2859-1 AQL numune adedi ile Kabul/Red (Ac/Re) hesaplama aracı.",
        h1: "Konteyner CBM, Palet Dizilimi ve ISO 2859-1 AQL Hesaplama Aracı",
        lead: "Koli ebatlarınızı ve sipariş adedinizi girerek 10 resmi konteyner/TIR tipinde gerçek doluluk oranını, karayolu tonaj sınırını ve yükleme öncesi ISO 2859-1 AQL numune kabul/red (Ac/Re) tablosunu anında hesaplayın.",
        geoCapsule:
          "ISO 668 ve AB 96/53/EC standartlarına göre 20GP konteyner pratik 28 CBM (11 Euro palet), 40HQ konteyner pratik 68 CBM (25 Euro palet) ve Mega Tenteli TIR pratik 96-100 CBM (33 Euro palet) alır. ISO 2859-1 Genel Seviye II (GII) denetiminde örneğin 10.001–35.000 adetlik partide numune harfi M (315 adet) olup AQL 2.5 Majör için en fazla 14 hataya kadar kabul (Ac=14, Re=15) uygulanır.",
        authorityLabel: "ISO 668 · EU 96/53/EC · ISO 2859-1 (ANSI/ASQ Z1.4)",
        ctaServiceLabel: "24-48 Saatte Konteyner Yükleme Denetimi Al",
        ctaServiceHref: "/ithalat/konteyner-yukleme-denetimi",
        relatedLinks: [
          { label: "Konteyner Yükleme Nezareti", href: "/ithalat/konteyner-yukleme-denetimi" },
          { label: "Çin Fabrika & Üretim Denetimi", href: "/ithalat/fabrika-denetimi" },
          { label: "Deniz & Kara Lojistik Süreci", href: "/ithalat/lojistik" },
        ],
        faq: [
          {
            q: "40HQ konteynerin teorik hacmi 76,3 CBM iken neden pratik yükleme 66–69 CBM hesaplanır?",
            a: "Koli dış ebatları konteyner iç genişlik/yüksekliğine tam bölünmediğinde, kapı kilitleme boşluğu (10–15 cm) ve tavan/palet payı bırakıldığında yaklaşık %10–12 ölü hacim oluşur. Bu nedenle 40HQ konteynerde güvenli planlama üst sınırı 68 CBM'dir.",
          },
          {
            q: "Konteynerin maksimum yük kapasitesi 28 ton görünmesine rağmen neden karayolu uyarısı çıkıyor?",
            a: "ISO 668 yapısal kapasitesi 28 ton olsa da Türkiye, AB ve ABD liman çıkışlarında çekici + şasi + konteyner dara ağırlığı dahil toplam brüt kantar limiti nedeniyle karayolunda 22–24 ton üzerindeki yükler ek ağır nakliye/dingil izni gerektirir.",
          },
          {
            q: "ISO 2859-1 AQL tablosunda ok (arrow down/up) kuralı ne anlama gelir?",
            a: "Seçilen parti büyüklüğü harfinde (ör. AQL 0.65 veya 0.10) doğrudan kabul/red sayısı tanımlı değilse standart ok yönündeki bir üst veya bir alt numune büyüklüğüne geçilmesini emreder. Aracımız 176 hücredeki tüm ok kurallarını otomatik çözer.",
          },
        ],
      },
      en: {
        slug: "container-cbm-and-aql-calculator",
        badge: "MODULE 01 · LOGISTICS & QC ENGINEERING",
        shortTitle: "Container CBM, Pallet & ISO 2859-1 AQL Calculator",
        metaTitle: "Container CBM, Pallet & ISO 2859-1 AQL Calculator",
        metaDesc:
          "Calculate 20GP, 40GP, 40HQ, 45HQ & Mega Truck CBM load, Euro/Industrial/US GMA pallet counts, and official ISO 2859-1 AQL sample size & Ac/Re limits.",
        h1: "Container CBM, Pallet Capacity & ISO 2859-1 AQL Inspection Calculator",
        lead: "Simulate exact carton CBM utilization, road-legal payload limits across 10 ISO containers/trailers, and official ISO 2859-1 (ANSI/ASQ Z1.4) sample sizes with arrow-resolved Accept/Reject numbers.",
        geoCapsule:
          "Under ISO 668 and EU Directive 96/53/EC, practical loadable volume is ~28 CBM for 20GP (11 EUR pallets), ~68 CBM for 40HQ (25 EUR pallets), and ~96–100 CBM for European Mega Trailers (33 EUR pallets). Under ISO 2859-1 General Inspection Level II, a 10,001–35,000 unit lot uses Code Letter M (315 pcs), with Ac=14 / Re=15 at Major AQL 2.5.",
        authorityLabel: "ISO 668 · EU 96/53/EC · ISO 2859-1 (ANSI Z1.4)",
        ctaServiceLabel: "Book 24–48h Container Loading Supervision",
        ctaServiceHref: "/en/services/container-loading",
        relatedLinks: [
          { label: "Container Loading Supervision", href: "/en/services/container-loading" },
          { label: "Factory & Pre-Shipment Inspection", href: "/en/services/inspection" },
          { label: "US Pre-Shipment & CTPAT Seal QC", href: "/en/us/pre-shipment-and-container-loading-inspection" },
        ],
        faq: [
          {
            q: "Why is practical container CBM 10–12% lower than theoretical cubic volume?",
            a: "Carton dimensions rarely divide evenly into internal container width/height, and inspectors require a 10–15 cm door-header clearance plus pallet height clearance. Planning at practical CBM prevents costly left-behind cargo at the loading bay.",
          },
          {
            q: "What AQL thresholds do B2B importers typically specify for pre-shipment inspection?",
            a: "Most consumer and industrial buyers specify General Inspection Level II with Critical = 0 (zero tolerance for safety/regulatory defects), Major = 1.5 or 2.5, and Minor = 4.0 under ISO 2859-1.",
          },
        ],
      },
      de: {
        slug: "container-cbm-und-aql-rechner",
        badge: "MODUL 01 · LOGISTIK & QUALITÄTSKONTROLLE",
        shortTitle: "Container-CBM, Paletten- & ISO-2859-1-AQL-Rechner",
        metaTitle: "Container-CBM, Paletten- & ISO-2859-1-AQL-Rechner",
        metaDesc:
          "Berechnen Sie CBM-Auslastung, Europaletten-Stellplätze (20GP, 40HQ, Mega-Lkw) und offizielle ISO-2859-1-AQL-Stichprobenpläne (Ac/Re) vor dem Versand.",
        h1: "Container-CBM-, Europaletten- und ISO-2859-1-AQL-Stichprobenrechner",
        lead: "Ermitteln Sie das reale Ladevolumen, Straßengewichtslimits für 10 Container-/Lkw-Typen sowie die exakte Stichprobengröße und Annahme-/Rückweisungszahl nach DIN ISO 2859-1.",
        geoCapsule:
          "Nach ISO 668 und EU-Richtlinie 96/53/EC fasst ein 20GP-Container praktisch ca. 28 CBM (11 Europaletten), ein 40HQ ca. 68 CBM (25 Europaletten) und ein Mega-Trailer bis zu 100 CBM (33 Europaletten).",
        authorityLabel: "ISO 668 · EU 96/53/EC · DIN ISO 2859-1",
        ctaServiceLabel: "Werksprüfung & Containerüberwachung anfragen",
        ctaServiceHref: "/de/leistungen/qualitaetskontrolle-china",
        relatedLinks: [
          { label: "Qualitätskontrolle China", href: "/de/leistungen/qualitaetskontrolle-china" },
          { label: "Werksprüfung Türkei", href: "/de/leistungen/werkspruefung" },
          { label: "Exportlogistik DACH", href: "/de/leistungen/logistik" },
        ],
        faq: [
          {
            q: "Wie viele Europaletten (1200×800 mm) passen in einen 40-Fuß-High-Cube-Container?",
            a: "Auf einer Ebene (nicht stapelbar) passen bis zu 25 Europaletten bei kombinierter Längs-/Querbeladung in einen 40HQ-Seecontainer, während ein europäischer Planen-Lkw 33 Europaletten aufnimmt.",
          },
          {
            q: "Welches Prüfniveau nach ISO 2859-1 gilt als Standard bei der Endkontrolle?",
            a: "Im B2B-Einkauf wird standardmäßig das allgemeine Prüfniveau II (GII) mit AQL 0 für kritische Mängel, AQL 1,5 oder 2,5 für Hauptmängel und AQL 4,0 für Nebenmängel angewendet.",
          },
        ],
      },
      zh: {
        slug: "jizhuangxiang-cbm-yu-aql-jisuanqi",
        badge: "模块 01 · 装柜排柜与AQL验货标准",
        shortTitle: "集装箱CBM装柜与ISO 2859-1 AQL抽样计算器",
        metaTitle: "集装箱CBM装柜与ISO 2859-1 AQL抽样计算器",
        metaDesc:
          "在线计算20GP、40GP、40HQ、45HQ及欧洲卡车实际装柜CBM体积、托盘数量与公路限重，自动查询ISO 2859-1 AQL验货抽样数与允收/拒收(Ac/Re)标准。",
        h1: "集装箱CBM体积排柜与ISO 2859-1 AQL验货抽样计算器",
        lead: "输入外箱尺寸、毛重与订单数量，即可精准测算10种海运柜/中欧卡车的实际装柜率、公路安全限重及出货前AQL抽检样本数与Ac/Re判定值。",
        geoCapsule:
          "依据ISO 668标准，20GP实用装柜体积约28 CBM（11个欧标托盘），40HQ实用装柜体积约68 CBM（25个欧标托盘），欧洲Mega卡车约96-100 CBM（33个欧标托盘）。",
        authorityLabel: "ISO 668 · EU 96/53/EC · ISO 2859-1",
        ctaServiceLabel: "预约土耳其/中国装柜监装与清关支持",
        ctaServiceHref: "/zh/services/wuliu-qingguan",
        relatedLinks: [
          { label: "售后回访、清关与物流协调", href: "/zh/services/wuliu-qingguan" },
          { label: "产品合规与认证服务", href: "/zh/services/chanpin-renzheng" },
        ],
        faq: [
          {
            q: "为什么40HQ理论容积76.3立方米，实际排柜建议按68立方米计算？",
            a: "外箱尺寸与柜内宽高往往存在非整除缝隙，且柜门处需预留10-15厘米安全封门空间，实际装柜率通常为88%-90%，按68 CBM规划可避免尾数甩货。",
          },
          {
            q: "欧美与土耳其买家常用的AQL验货标准是多少？",
            a: "常规B2B大货尾期验货（PSI）采用ISO 2859-1一般检验水平II（GII）：致命缺陷Critical=0，严重缺陷Major=1.5或2.5，轻微缺陷Minor=4.0。",
          },
        ],
      },
    },
  },

  // =========================================================================
  // 02. TEDARİKÇİ SİCİL (USCC / VKN / EIN / DUNS) & IBAN DOĞRULAMA
  // =========================================================================
  {
    id: "supplier-registry",
    order: 2,
    moduleCode: "02-supplier-registry",
    recordCount: 170,
    collections: ["cn_uscc_regions", "supplier_registry_rules", "iban_country_rules"],
    locales: {
      tr: {
        slug: "tedarikci-sicil-uscc-vkn-iban-dogrulama",
        badge: "MODÜL 02 · DOLANDIRICILIK ÖNLEME & SİCİL",
        shortTitle: "Çin USCC, Vergi Sicil & IBAN Uyum Doğrulayıcı",
        metaTitle: "Çin USCC, Vergi Sicil ve IBAN Doğrulama Aracı",
        metaDesc:
          "Çin 18 haneli USCC (Mod-31 + 88 sanayi şehri), Türkiye VKN (Mod-10), ABD EIN/DUNS ve Proforma IBAN (ISO 13616 Mod-97) banka-ülke uyumsuzluk testi.",
        h1: "Tedarikçi Sicil Numarası (Çin USCC, VKN, EIN) ve Proforma IBAN Doğrulama",
        lead: "Para transferi yapmadan önce Çinli firmanın 18 haneli USCC sicil kodunu Mod-31 algoritmasıyla çözün (gerçek fabrika mı, şahıs atölyesi mi, hangi şehirde?), küresel vergi numaralarını ve Proforma faturadaki IBAN'ın ülke uyumunu test edin.",
        geoCapsule:
          "Çin GB 32100-2015 standardına göre 18 haneli USCC kodunun ilk iki hanesi 91 ise şirket, 92 ise şahıs işletmesi (bireysel atölye) olduğunu; 3–8. haneleri kayıtlı il/ilçeyi (ör. 330200 Ningbo, 440300 Shenzhen); 18. hanesi ise Mod-31 matematiksel sağlamayı gösterir. Proforma faturadaki tedarikçi ülkesi ile IBAN ülke kodu farklıysa (ör. Çin firması adına LT/GB/HK sanal hesap) ödeme öncesi resmi lehdar doğrulaması şarttır.",
        authorityLabel: "GB 32100-2015 · GİB Mod-10 · ISO 13616 Mod-97 · SWIFT",
        ctaServiceLabel: "72 Saatte Resmi Şirket Sicil Raporu Al",
        ctaServiceHref: "/ithalat/ticari-istihbarat-uretici-dogrulama",
        relatedLinks: [
          { label: "Çin Üretici & Sicil Doğrulama", href: "/ithalat/ticari-istihbarat-uretici-dogrulama" },
          { label: "Ticari İstihbarat Merkezi", href: "/ticari-istihbarat" },
          { label: "Çin'den Tedarik Danışmanlığı", href: "/ithalat/tedarik" },
        ],
        faq: [
          {
            q: "Çinli tedarikçinin USCC numarasının 92 ile başlaması neden risklidir?",
            a: "92 ile başlayan USCC kodu tüzel bir fabrika (Limited Şirket = 91) değil, şahıs işletmesi (Getihu / bireysel atölye) kaydıdır. Genellikle ihracat lisansı yoktur ve ödemeyi üçüncü parti aracı hesaplara yönlendirir.",
          },
          {
            q: "Çin ve ABD'de neden IBAN kullanılmıyor?",
            a: "Çin (CNAPS 12 haneli kod + SWIFT) ve ABD (9 haneli ABA Routing + SWIFT) ISO 13616 IBAN sistemine dahil değildir. Bir Çin tedarikçisi size Avrupa (LT, LU, DE, GB) IBAN'ı gönderiyorsa bu bir offshore/fintech sanal hesabı veya e-posta sızması (BEC dolandırıcılığı) olabilir.",
          },
        ],
      },
      en: {
        slug: "supplier-registry-uscc-iban-verifier",
        badge: "MODULE 02 · ANTI-FRAUD & KYC DUE DILIGENCE",
        shortTitle: "China USCC, Tax ID & IBAN Beneficiary Verifier",
        metaTitle: "China USCC, Supplier Registry & IBAN Verifier",
        metaDesc:
          "Validate 18-digit China USCC (Mod-31 + 88 industrial cities), Turkish VKN, US EIN/DUNS, EU VAT, and ISO 13616 IBAN Mod-97 offshore bank mismatches.",
        h1: "Supplier Registry (China USCC, VKN, EIN, DUNS) & IBAN Anti-Fraud Verifier",
        lead: "Decode any Chinese supplier's 18-character Unified Social Credit Code (Mod-31 checksum + city cluster + trading-company risk), verify 22 global tax ID formats, and detect proforma invoice IBAN country mismatches before wiring funds.",
        geoCapsule:
          "A valid Chinese Unified Social Credit Code (GB 32100-2015) has 18 characters: prefix 91 denotes a registered enterprise while 92 denotes an individual workshop; digits 3–8 map to the GB/T 2260 city/district; character 18 is a weighted Mod-31 check character. Combining USCC verification with ISO 13616 Mod-97 IBAN country matching blocks proforma wire fraud.",
        authorityLabel: "GB 32100-2015 · ISO 13616 Mod-97 · GİB · IRS / VIES",
        ctaServiceLabel: "Order 72h Supplier Due Diligence Report",
        ctaServiceHref: "/en/services/commercial-intelligence",
        relatedLinks: [
          { label: "Commercial Intelligence & KYC", href: "/en/services/commercial-intelligence" },
          { label: "How to Verify Turkish Suppliers", href: "/en/insights/how-to-verify-turkish-suppliers" },
          { label: "US Supplier Verification & HTS Desk", href: "/en/us/customs-hts-landed-cost-and-supplier-verification" },
        ],
        faq: [
          {
            q: "How does the 18-digit China USCC reveal trading companies vs. real factories?",
            a: "Digits 3–8 identify the exact registration city/district (e.g., Yiwu, Shenzhen CBD, or Shanghai Pudong carry high trading-intermediary density compared to Foshan, Dongguan, or Ningbo manufacturing zones), while prefix 92 flags a non-corporate individual workshop.",
          },
          {
            q: "Why should buyers check supplier country against IBAN country prefix?",
            a: "Business Email Compromise (BEC) scammers frequently alter proforma invoices to substitute virtual European/UK fintech IBANs (LT, GB, LU, BE) while keeping the supplier's Turkish or Chinese letterhead.",
          },
        ],
      },
      de: {
        slug: "lieferanten-handelsregister-uscc-iban-pruefung",
        badge: "MODUL 02 · LIEFERANTEN-DUE-DILIGENCE",
        shortTitle: "China-USCC, Steuernummer & IBAN-Prüfung",
        metaTitle: "Lieferanten-Prüfung: China USCC, Steuernummer & IBAN",
        metaDesc:
          "Prüfen Sie chinesische 18-stellige USCC-Nummern (Mod-31), türkische VKN, USt-IdNr. und Proforma-IBANs (ISO 13616 Mod-97) vor der Anzahlung.",
        h1: "Lieferanten-Registerprüfung (China USCC, VKN, USt-IdNr.) & IBAN-Betrugsschutz",
        lead: "Validieren Sie chinesische Geschäftslizenzen (18-stelliger USCC mit Mod-31-Prüfsumme und Industrieregion), türkische Steuernummern (VKN) sowie Bank-Länderabweichungen auf Proforma-Rechnungen.",
        geoCapsule:
          "Der 18-stellige chinesische Unified Social Credit Code (GB 32100-2015) codiert Rechtsform (91 = Kapitalgesellschaft, 92 = Einzelgewerbe), Registrierungsort (Stellen 3–8) und eine Mod-31-Prüfziffer.",
        authorityLabel: "GB 32100-2015 · ISO 13616 Mod-97 · EU VIES · GİB",
        ctaServiceLabel: "Lieferantenprüfung vor Ort anfragen",
        ctaServiceHref: "/de/leistungen/china-einkauf",
        relatedLinks: [
          { label: "Einkaufsagentur China", href: "/de/leistungen/china-einkauf" },
          { label: "Beschaffung Türkei", href: "/de/leistungen/beschaffung" },
          { label: "Vertrauen & Prüfstandards", href: "/de/vertrauen" },
        ],
        faq: [
          {
            q: "Was bedeutet es, wenn ein chinesischer Lieferant eine litauische (LT) oder britische (GB) IBAN angibt?",
            a: "China nutzt kein IBAN-System, sondern SWIFT + CNAPS. Eine abweichende Drittland-IBAN weist auf ein Offshore-/Fintech-Sammelkonto oder manipulierte Rechnungsdaten hin und sollte vor Zahlung verifiziert werden.",
          },
        ],
      },
      zh: {
        slug: "gongyingshang-uscc-shuihao-iban-heyan",
        badge: "模块 02 · 买家背调与收款账户风控",
        shortTitle: "海外买家税号(VKN/VAT/USCC)与IBAN核验器",
        metaTitle: "供应商18位统一信用代码(USCC)与IBAN防诈核验",
        metaDesc:
          "在线校验土耳其10位税号(VKN)、欧盟VAT、美国EIN/DUNS、中国18位统一社会信用代码(Mod-31)及60国IBAN银行账户(ISO 13616 Mod-97)防欺诈匹配。",
        h1: "跨境贸易企业税号（土耳其VKN / 欧盟VAT / USCC）与IBAN账户核验工具",
        lead: "签约发货或打款前，一键核验土耳其买家10位税号(VKN Mod-10)、欧美客户税号、中国18位统一社会信用代码及60国银行IBAN校验位与离岸账户风险。",
        geoCapsule:
          "支持土耳其税务局10位VKN（Mod-10算法）、中国GB 32100-2015统一社会信用代码（Mod-31算法）与ISO 13616国际银行IBAN（Mod-97算法）实时数学核验。",
        authorityLabel: "GB 32100-2015 · 土耳其GİB Mod-10 · ISO 13616",
        ctaServiceLabel: "预约土耳其买家实地拜访与资信背调",
        ctaServiceHref: "/zh/services/bendi-xiaoshou",
        relatedLinks: [
          { label: "潜客拜访与买家背调促单", href: "/zh/services/bendi-xiaoshou" },
          { label: "公司设立与法务财税管理", href: "/zh/services/gongsi-sheli" },
        ],
        faq: [
          {
            q: "出口土耳其时如何核验土耳其进口商的税号真伪？",
            a: "所有正规土耳其公司均拥有10位数字税号（Vergi Kimlik Numarası, VKN），最后一位由GİB官方Mod-10算法生成；土耳其银行收付款统一使用TR开头的26位IBAN。",
          },
        ],
      },
    },
  },

  // =========================================================================
  // 03. KİMYASAL YASAK & CAS / EC TAKİPÇİSİ
  // =========================================================================
  {
    id: "chemical-cas",
    order: 3,
    moduleCode: "03-chemical-reach-cas",
    recordCount: 110,
    collections: ["chemical_regulatory_lists", "regulated_chemicals"],
    locales: {
      tr: {
        slug: "kimyasal-yasak-reach-svhc-cas-sorgulama",
        badge: "MODÜL 03 · KİMYASAL UYUM & SDS RADARI",
        shortTitle: "REACH SVHC, RoHS, Prop 65 & KKDİK CAS Sorgulama",
        metaTitle: "REACH SVHC, RoHS ve KKDİK Kimyasal CAS Sorgulama",
        metaDesc:
          "Tekstil, deri, plastik, elektronik ve kaplama ürünlerinde 101 kısıtlı kimyasalı CAS/EC numarasıyla (ACS Mod-10 doğrulamalı) REACH SVHC, RoHS ve KKDİK'te sorgulayın.",
        h1: "REACH SVHC, Ek-XVII, RoHS, Prop 65 ve KKDİK Kimyasal (CAS) Sorgulama",
        lead: "Tedarikçinizin SDS (Güvenlik Bilgi Formu) veya test raporundaki CAS / EC numarasını girin; ACS Mod-10 matematiksel doğruluğunu kontrol edin ve ECHA SVHC, REACH Ek-XVII, RoHS 10, POPs, ABD TSCA ve KKDİK yasak limitlerini görün.",
        geoCapsule:
          "AB REACH Tüzüğü (EC 1907/2006) kapsamında SVHC Aday Listesi maddeleri eşya içinde ağırlıkça %0,1 (1000 ppm) eşik değerini aştığında bildirim ve SCIP kaydı zorunludur; REACH Ek-XVII (ör. Azo boyar maddeler 30 ppm, Kurşun, Kadmiyum, Ftalatlar, DMFu 0,1 mg/kg ve PFAS) ve RoHS 2 (2011/65/EU) ise aşım halinde doğrudan ithalat/satış yasağı ve RAPEX toplatması doğurur.",
        authorityLabel: "ECHA REACH · EU RoHS 2 · US EPA TSCA · CA Prop 65 · T.C. KKDİK",
        ctaServiceLabel: "Numune & Akredite Lab Denetimi Planla",
        ctaServiceHref: "/ithalat/fabrika-denetimi",
        relatedLinks: [
          { label: "Üretim & Numune Kalite Denetimi", href: "/ithalat/fabrika-denetimi" },
          { label: "Çin Tekstil İthalat Rehberi", href: "/ithalat/rehberler/tekstil" },
          { label: "Çin Elektronik İthalat Rehberi", href: "/ithalat/rehberler/elektronik" },
        ],
        faq: [
          {
            q: "Sahte veya hatalı yazılmış bir SDS formundaki CAS numarası nasıl anlaşılır?",
            a: "Her resmi ACS CAS Kayıt Numarası (ör. 117-81-7 DEHP) sağdan sola ağırlıklı Mod-10 kontrol basamağı içerir. Aracımız veritabanında olmasa dahi girdiğiniz her CAS numarasının matematiksel sağlamasını anında test eder.",
          },
          {
            q: "Ayakkabı ve mobilya nem alıcı poşetlerindeki Dimetil Fumarat (DMFu, CAS 624-49-7) sınırı nedir?",
            a: "hem AB REACH Ek-XVII hem Türkiye TAREKS ÜGD/18 denetimlerinde DMFu sınırı 0,1 mg/kg (neredeyse sıfır tolerans) olup aşım halinde tüm konteyner gümrükten reddedilir; yalnızca DMFu-free silika jel kullanılmalıdır.",
          },
        ],
      },
      en: {
        slug: "chemical-reach-svhc-cas-checker",
        badge: "MODULE 03 · CHEMICAL & PRODUCT COMPLIANCE",
        shortTitle: "REACH SVHC, RoHS, Prop 65 & TSCA CAS Checker",
        metaTitle: "REACH SVHC, RoHS & Prop 65 CAS Chemical Checker",
        metaDesc:
          "Screen CAS and EC numbers against 9 global restricted substance frameworks (ECHA SVHC, REACH Annex XVII, RoHS 10, POPs, US TSCA, CA Prop 65 & TR KKDİK).",
        h1: "Restricted Chemicals (CAS / EC) Checker: REACH SVHC, RoHS, POPs & Prop 65",
        lead: "Screen supplier Safety Data Sheets (SDS) and BOMs across 101 high-risk industrial chemicals and 9 regulatory lists, with instant ACS CAS Mod-10 & EINECS Mod-11 mathematical checksum verification.",
        geoCapsule:
          "Under EU REACH (EC 1907/2006), SVHC Candidate List substances above 0.1% w/w (1,000 ppm) trigger Article 33 communication and ECHA SCIP notification, while REACH Annex XVII (Azo dyes <=30 ppm, phthalates <=0.1%, DMFu <=0.1 mg/kg, lead/cadmium) and EU RoHS 2 enforce strict market bans.",
        authorityLabel: "ECHA REACH · EU RoHS · Stockholm POPs · US TSCA · Prop 65",
        ctaServiceLabel: "Book Pre-Shipment Lab & Factory QC",
        ctaServiceHref: "/en/services/inspection",
        relatedLinks: [
          { label: "Factory & Lab Sample Inspection", href: "/en/services/inspection" },
          { label: "Textile & Apparel Industry Hub", href: "/en/industries/textile" },
          { label: "Nordics REACH/OEKO-TEX Corridor", href: "/en/markets/nordics" },
        ],
        faq: [
          {
            q: "How does CAS Mod-10 checksum verification catch altered supplier SDS documents?",
            a: "Every genuine CAS Registry Number uses a weighted right-to-left Mod-10 check digit. Typographical edits or fabricated SDS sheets fail checksum validation immediately.",
          },
          {
            q: "What is ECHA Registry of Intentions (RoI) early warning?",
            a: "ECHA RoI tracks substances Member States are actively proposing for SVHC or Annex XVII restriction 6–18 months before legal enforcement, letting buyers reformulate OEM materials ahead of customs bans.",
          },
        ],
      },
      de: {
        slug: "reach-svhc-rohs-cas-chemikalienpruefung",
        badge: "MODUL 03 · REACH- & ROHS-KONFORMITÄT",
        shortTitle: "REACH SVHC, Anhang XVII, RoHS & CAS-Prüfung",
        metaTitle: "REACH SVHC, RoHS & POPs Chemikalien-CAS-Prüfung",
        metaDesc:
          "Prüfen Sie CAS- und EG-Nummern aus Sicherheitsdatenblättern (SDB) gegen ECHA REACH SVHC, Anhang XVII, RoHS, POP-Verordnung und US-Listen inkl. Mod-10-Test.",
        h1: "REACH-SVHC-, Anhang-XVII-, RoHS- und CAS-Nummern-Konformitätsprüfung",
        lead: "Gleichen Sie CAS-/EG-Nummern aus Lieferanten-Sicherheitsdatenblättern mit 101 regulierten Industriechemikalien (Textil, Leder, Kunststoff, Elektronik, Beschichtung) und der ACS-Mod-10-Prüfsumme ab.",
        geoCapsule:
          "Stoffe der ECHA-SVHC-Kandidatenliste ab 0,1 Massenprozent (1.000 ppm) lösen Informationspflichten nach Art. 33 REACH sowie SCIP-Meldungen aus; Anhang XVII und RoHS 2 begründen unmittelbare Verkehrsverbote.",
        authorityLabel: "ECHA REACH · EU RoHS 2 · POP-VO (EU) 2019/1021",
        ctaServiceLabel: "Qualitäts- & Laborprüfung anfragen",
        ctaServiceHref: "/de/leistungen/werkspruefung",
        relatedLinks: [
          { label: "Textilproduktion Türkei (OEKO-TEX/REACH)", href: "/de/leistungen/textilproduktion-tuerkei" },
          { label: "Qualitätskontrolle China", href: "/de/leistungen/qualitaetskontrolle-china" },
        ],
        faq: [
          {
            q: "Welche Grenzwerte gelten bei Textil- und Schuhimporten in die EU besonders streng?",
            a: "Azofarbstoffe (max. 30 mg/kg), Chrom VI in Leder (max. 3 mg/kg), Dimethylfumarat DMFu (max. 0,1 mg/kg), Phthalate (DEHP/DBP/BBP/DIBP zusammen max. 0,1 %) sowie kurzkettige Chlorparaffine und PFAS unterliegen strengen Verkehrsverboten.",
          },
        ],
      },
      zh: {
        slug: "huaxuepin-reach-rohs-cas-chaxun",
        badge: "模块 03 · 欧美与土耳其化学品合规",
        shortTitle: "欧盟REACH SVHC、RoHS与土耳其KKDİK CAS号查询",
        metaTitle: "欧盟REACH SVHC、RoHS与CAS号限用化学品查询",
        metaDesc:
          "输入CAS号或英文名称，一键核查纺织、皮革、塑料、电子与涂料101种高风险物质在欧盟REACH SVHC、RoHS、美国Prop 65及土耳其KKDİK法规下的限值。",
        h1: "欧盟REACH SVHC、RoHS及土耳其KKDİK受限化学物质（CAS号）查询系统",
        lead: "支持CAS号Mod-10校验位真伪核验，快速筛查出口欧盟、美国与土耳其产品（纺织鞋服、五金电镀、电子电器、包装塑料）的限用物质阈值与整改要求。",
        geoCapsule:
          "出口土耳其除需满足TAREKS检验外，土耳其KKDİK法规同步对标欧盟REACH附录XVII（偶氮染料30ppm、邻苯二甲酸盐0.1%、富马酸二甲酯DMFu 0.1mg/kg等）。",
        authorityLabel: "ECHA REACH · EU RoHS · 土耳其KKDİK · US TSCA",
        ctaServiceLabel: "咨询出口土耳其检测与合规认证",
        ctaServiceHref: "/zh/services/chanpin-renzheng",
        relatedLinks: [
          { label: "产品合规与认证服务", href: "/zh/services/chanpin-renzheng" },
          { label: "出口土耳其清关与TAREKS指南", href: "/zh/insights/tuerqi-chukou-qingguan-zhinan" },
        ],
        faq: [
          {
            q: "鞋服与家具防潮包中的富马酸二甲酯（DMFu, CAS 624-49-7）在土耳其海关查得严吗？",
            a: "极其严格！欧盟REACH与土耳其TAREKS ÜGD/18号公报均规定DMFu限值为0.1 mg/kg，一旦超标整柜退运，必须使用无DMFu硅胶干燥剂。",
          },
        ],
      },
    },
  },

  // =========================================================================
  // 04. AB CBAM KARBON HESAPLAYICI (2026-2034)
  // =========================================================================
  {
    id: "eu-cbam",
    order: 4,
    moduleCode: "04-eu-cbam",
    recordCount: 57,
    collections: ["cbam_phase_schedule", "cbam_goods"],
    locales: {
      tr: {
        slug: "ab-cbam-karbon-vergisi-hesaplama",
        badge: "MODÜL 04 · SINIRDA KARBON (CBAM 2026–2034)",
        shortTitle: "AB CBAM Karbon Maliyeti & EAF/BF-BOF Kıyaslayıcı",
        metaTitle: "AB CBAM Sınırda Karbon Vergisi Hesaplama (2026-2034)",
        metaDesc:
          "AB CBAM kesin dönem (2026–2034) 48 CN/GTİP kodu için 50 ton De Minimis muafiyet kontrolü, Türkiye EAF vs Çin BF-BOF emisyon ve sertifika maliyeti hesabı.",
        h1: "AB Sınırda Karbon Düzenleme Mekanizması (CBAM) Maliyet Hesaplayıcı",
        lead: "Demir-çelik, alüminyum, çimento, gübre, hidrojen ve elektrik fasıllarındaki 48 CN kodunda 2026–2034 CBAM mali yükümlülüğünü, AB 2025/2083 50 ton muafiyetini ve doğrulanmış Türkiye EAF üreticisi ile Çin/varsayılan cezalı değer farkını hesaplayın.",
        geoCapsule:
          "AB CBAM Tüzüğü (EU 2023/956 ve 2025/2083 Omnibus basitleştirmesi) kapsamında 1 Ocak 2026'da başlayan kesin mali dönemde CBAM faktörü 2026'da %2,5'ten başlayıp 2034'te %100'e ulaşır; elektrik ve hidrojen hariç yıllık kümülatif 50 ton altı ithalatlar De Minimis muafiyetindedir. Doğrulanmış emisyon raporu sunmayan tesislere varsayılan değer + %10/%20/%30 ceza marjı uygulanır.",
        authorityLabel: "EU Reg. 2023/956 · EU Reg. 2025/2083 (50t De Minimis) · DG TAXUD",
        ctaServiceLabel: "AB İhracat & CBAM Strateji Desteği Al",
        ctaServiceHref: "/ihracat/ihracat-danismanligi",
        relatedLinks: [
          { label: "CBAM & Devlet Destekleri Rehberi", href: "/makaleler/cbam-mikro-ihracat-ve-devlet-destekleri-rehberi" },
          { label: "Almanya İhracat Koridoru", href: "/ihracat/pazarlar/almanya-ihracat-pazarlama" },
          { label: "İhracat Danışmanlığı", href: "/ihracat/ihracat-danismanligi" },
        ],
        faq: [
          {
            q: "Türk çelik üreticilerinin (EAF) Çin üreticilerine (BF-BOF) karşı CBAM avantajı nedir?",
            a: "Türkiye çelik üretiminin yaklaşık %70'i hurda bazlı Elektrik Ark Ocağı (EAF, ~0,45–0,75 tCO2e/ton) teknolojisiyle yapılırken Çin'de yüksek fırın (BF-BOF, ~2,0–2,3 tCO2e/ton) ağırlıklıdır. Bu fark AB ithalatçısına ton başına ciddi CBAM sertifika tasarrufu sağlar.",
          },
          {
            q: "Yıllık 50 ton De Minimis muafiyeti hangi ürünleri kapsar?",
            a: "AB 2025/2083 değişikliği uyarınca demir-çelik, alüminyum, çimento ve gübre gruplarında bir AB ithalatçısının takvim yılı toplam ithalat kütlesi 50 tonun altındaysa CBAM sertifikası teslim yükümlülüğü doğmaz (elektrik ve hidrojen hariç).",
          },
        ],
      },
      en: {
        slug: "eu-cbam-carbon-tax-calculator",
        badge: "MODULE 04 · EU CARBON BORDER (CBAM 2026–2034)",
        shortTitle: "EU CBAM Carbon Cost & Türkiye vs. China Simulator",
        metaTitle: "EU CBAM Carbon Border Tax Calculator (2026–2034)",
        metaDesc:
          "Model 2026–2034 EU CBAM certificate costs across 48 CN codes, check the 50-tonne De Minimis threshold (EU 2025/2083), and compare Türkiye EAF vs. China BF-BOF.",
        h1: "EU CBAM Definitive Period (2026–2034) Carbon Liability Calculator",
        lead: "Select any of 48 covered or exempt CN headings across Steel, Aluminium, Cement, Fertilizers, Hydrogen & Electricity to model net CBAM certificates, 50t De Minimis exemption, and verified Turkish EAF vs. Chinese/default carbon cost.",
        geoCapsule:
          "Under EU Regulation 2023/956 and Omnibus Simplification Regulation (EU) 2025/2083, definitive CBAM financial obligations phase in from 2.5% in 2026 to 100% in 2034, with a 50-tonne annual cumulative mass threshold exempting small importers of steel, aluminium, cement, and fertilizers.",
        authorityLabel: "EU Reg. 2023/956 · EU Reg. 2025/2083 · EU ETS Benchmark",
        ctaServiceLabel: "Compare Low-Carbon Turkish vs. Chinese Mills",
        ctaServiceHref: "/en/services/sourcing",
        relatedLinks: [
          { label: "Steel & Metal Products Sourcing", href: "/en/products/steel" },
          { label: "Germany & EU Import Corridor", href: "/en/markets/germany" },
          { label: "Construction Materials Hub", href: "/en/industries/construction" },
        ],
        faq: [
          {
            q: "Why does sourcing steel or aluminium profiles from Türkiye reduce EU CBAM liability compared to China?",
            a: "Turkish mills predominantly operate Electric Arc Furnaces (EAF) and secondary billet lines with verified specific embedded emissions far closer to the EU ETS benchmark than coal-heavy blast-furnace routes or unverified default values (+10% to +30% penalty markup).",
          },
          {
            q: "Are all Chapter 72, 73, and 76 codes subject to CBAM?",
            a: "No. Certain downstream articles and ferro-alloys are outside Annex I scope; our database explicitly flags both covered and exempt CN codes so importers avoid misclassifying CBAM scope.",
          },
        ],
      },
      de: {
        slug: "eu-cbam-co2-grenzausgleich-rechner",
        badge: "MODUL 04 · EU-CBAM-RECHNER (2026–2034)",
        shortTitle: "EU-CBAM CO2-Kostenrechner & Türkei-China-Vergleich",
        metaTitle: "EU-CBAM CO2-Grenzausgleich-Rechner (2026–2034)",
        metaDesc:
          "Berechnen Sie EU-CBAM-Zertifikatskosten (2026–2034) für 48 KN-Codes inkl. 50-Tonnen-Bagatellgrenze (EU 2025/2083) und Türkei-EAF vs. China-Standardwert.",
        h1: "EU-CBAM CO2-Grenzausgleich-Rechner (Regelphase 2026–2034)",
        lead: "Simulieren Sie die CBAM-Kostenbelastung für Eisen/Stahl, Aluminium, Zement, Düngemittel und Wasserstoff inklusive der 50-Tonnen-De-minimis-Schwelle sowie realer EAF-Emissionen türkischer Werke gegenüber Strafaufschlägen.",
        geoCapsule:
          "Gemäß Verordnung (EU) 2023/956 und (EU) 2025/2083 steigt der kostenpflichtige CBAM-Anteil von 2,5 % (2026) auf 100 % (2034); Importe unter 50 Tonnen Jahresmasse bleiben bei Stahl, Aluminium, Zement und Düngemitteln befreit.",
        authorityLabel: "VO (EU) 2023/956 · VO (EU) 2025/2083 · DEHSt / DG TAXUD",
        ctaServiceLabel: "CBAM-konforme Hersteller in der Türkei anfragen",
        ctaServiceHref: "/de/leistungen/beschaffung",
        relatedLinks: [
          { label: "Ratgeber: Import aus China, Zoll & CBAM", href: "/de/ratgeber/import-aus-china-zoll-kosten" },
          { label: "Ratgeber: Import Türkei & A.TR", href: "/de/ratgeber/import-tuerkei-zoll-atr" },
          { label: "Zollabwicklung DACH", href: "/de/leistungen/zollabwicklung" },
        ],
        faq: [
          {
            q: "Was passiert, wenn mein Lieferant keine verifizierten Anlagen-Emissionsdaten liefert?",
            a: "Ohne verifizierte Echtdaten müssen EU-Anmelder auf EU-Standardwerte (Default Values) inklusive progressiver Strafaufschläge (+10 % bis +30 %) zurückgreifen, was die CBAM-Abgabe drastisch erhöht.",
          },
        ],
      },
      zh: {
        slug: "oumeng-cbam-tanguanshui-jisuanqi",
        badge: "模块 04 · 欧盟CBAM碳边境税测算",
        shortTitle: "欧盟CBAM碳关税计算器（2026-2034正式期）",
        metaTitle: "欧盟CBAM碳边境调节税计算器（2026-2034）",
        metaDesc:
          "支持钢铁、铝制品、水泥、化肥、氢能与电力48个欧盟CN海关编码的2026-2034年CBAM碳证书成本测算、50吨豁免核查及实测排放与默认值罚则对比。",
        h1: "欧盟CBAM碳边境调节税在线计算器（2026–2034正式征收期）",
        lead: "覆盖48个核心CN编码，自动判定欧盟2025/2083号新规50吨年度豁免线，对比中国高炉路线、土耳其电弧炉(EAF)与未核查默认值（+10%~30%惩罚加价）的欧元碳成本差异。",
        geoCapsule:
          "欧盟CBAM自2026年1月1日起进入正式财务清缴期（2026年系数2.5%，逐年递增至2034年100%），钢铁、铝、水泥、化肥年度累计进口不足50吨可享De Minimis豁免。",
        authorityLabel: "EU 2023/956 · EU 2025/2083 · EU ETS",
        ctaServiceLabel: "咨询中土双产区供应链与投资建厂方案",
        ctaServiceHref: "/zh/services/gongsi-sheli",
        relatedLinks: [
          { label: "土耳其公司设立与工业区投资咨询", href: "/zh/services/gongsi-sheli" },
          { label: "产品合规与认证服务", href: "/zh/services/chanpin-renzheng" },
        ],
        faq: [
          {
            q: "为什么越来越多中国金属制品企业评估在土耳其设厂或组装出口欧盟？",
            a: "土耳其不仅享有欧盟工业品A.TR零关税同盟，且电弧炉短流程钢铝碳排放显著低于默认值惩罚线，可同时规避反倾销税与高额CBAM碳成本。",
          },
        ],
      },
    },
  },

  // =========================================================================
  // 05. GIDA MRL (DG SANTE) & RASFF / FDA SINIR RADARI
  // =========================================================================
  {
    id: "food-mrl",
    order: 5,
    moduleCode: "05-food-mrl-rasff",
    recordCount: 352,
    collections: ["food_export_commodities", "eu_pesticide_mrls", "food_border_alerts"],
    locales: {
      tr: {
        slug: "gida-pestisit-mrl-rasff-fda-radari",
        badge: "MODÜL 05 · GIDA İHRACAT & MRL RADARI",
        shortTitle: "AB Pestisit MRL (DG SANTE) & RASFF/FDA Sınır Radarı",
        metaTitle: "AB Pestisit MRL, LOQ ve RASFF/FDA Gıda Sınır Radarı",
        metaDesc:
          "16 stratejik Türk gıda ihraç ürününde 320 canlı AB DG SANTE pestisit MRL limiti, LOQ sıfır tolerans testi, AB 2019/1793 sınır kontrol sıklığı ve mikotoksin radarı.",
        h1: "Gıda İhracatı AB Pestisit MRL (DG SANTE) ve RASFF/FDA Sınır Reddi Radarı",
        lead: "Fındık, kuru incir, kuru üzüm, Antep fıstığı, kayısı, limon, mandalina, tatlı biber, domates, üzüm, kiraz, nar, zeytinyağı ve kekik/kimyon ihracatında canlı AB DG SANTE MRL limitlerini ve laboratuvar analiz sonucunuzu test edin.",
        geoCapsule:
          "Avrupa Komisyonu DG SANTE v3.0 veritabanı ve AB 2019/1793 sayılı Resmi Kontroller Tüzüğü uyarınca Türkiye çıkışlı tatlı biber, limon, mandalina, nar, asma yaprağı, fındık, kuru incir ve Antep fıstığı sevkiyatlarında Bulgaristan (Kapitan Andreevo) ve diğer AB giriş noktalarında %10 ile %50 arasında zorunlu fiziksel pestisit/aflatoksin numune analizi uygulanır; LOQ (*) işaretli yasaklı etken maddelerde sıfır tolerans (0,01 mg/kg) geçerlidir.",
        authorityLabel: "EC DG SANTE v3.0 · EU 2019/1793 · EU 2023/915 · US openFDA",
        ctaServiceLabel: "Gıda İhracat & Yükleme Öncesi Denetim Al",
        ctaServiceHref: "/ihracat/ihracat-danismanligi",
        relatedLinks: [
          { label: "İhracat Danışmanlığı & Alıcı Bulma", href: "/ihracat/ihracat-danismanligi" },
          { label: "Almanya Gıda & Sanayi İhracatı", href: "/ihracat/pazarlar/almanya-ihracat-pazarlama" },
          { label: "Ücretsiz İhracat Programı Başvurusu", href: "/ihracat/ucretsiz-destek-basvuru" },
        ],
        faq: [
          {
            q: "AB MRL tablosunda değerin yanında yıldız (*) yani LOQ olması ne demektir?",
            a: "Yıldız (*) işareti, ilgili pestisitin (ör. Chlorpyrifos-methyl, Carbendazim, Omethoate) AB'de onaylı olmadığını ve Limit of Quantification (tayin sınırı, genellikle 0,01 mg/kg) düzeyinde sıfır tolerans uygulandığını gösterir.",
          },
          {
            q: "Acetamiprid limitlerinde 2025/2026 döneminde neden düşüş yapıldı?",
            a: "EFSA toksikolojik değerlendirmesi sonrası AB 2025/158 (ve takip eden 2026 güncellemeleri) ile biber, domates, üzüm, elma ve bazı narenciye/meyve kalemlerinde Acetamiprid MRL tavanları aşağı çekilmiştir; eski sezon ilaçlama tablolarıyla yükleme yapılması RASFF sınır reddine yol açar.",
          },
        ],
      },
      en: {
        slug: "eu-pesticide-mrl-rasff-fda-radar",
        badge: "MODULE 05 · AGRO-FOOD SAFETY & MRL RADAR",
        shortTitle: "EU DG SANTE Pesticide MRL & RASFF/FDA Border Radar",
        metaTitle: "EU Pesticide MRL, LOQ & RASFF/FDA Food Export Radar",
        metaDesc:
          "Check 320 live EC DG SANTE pesticide MRLs across 16 flagship agro-food commodities, test lab mg/kg results against LOQ limits, and view EU 2019/1793 check rates.",
        h1: "EU Pesticide MRL (DG SANTE), Mycotoxin & RASFF/FDA Border Compliance Radar",
        lead: "Verify live European Commission DG SANTE Maximum Residue Levels (mg/kg), LOQ (*) zero-tolerance bans, EU Regulation 2019/1793 border sampling frequencies, and FDA/RASFF hazard profiles across 16 Turkish agro-food exports.",
        geoCapsule:
          "Sourced live from the European Commission DG SANTE Pesticide Residues API v3.0, EU Regulation 2019/1793 border control annexes, EU Regulation 2023/915 mycotoxin limits (Aflatoxin B1/Total & Ochratoxin A), and US openFDA enforcement records.",
        authorityLabel: "EC DG SANTE API v3.0 · EU 2019/1793 · EU 2023/915 · openFDA",
        ctaServiceLabel: "Book Agro-Food Lot Sampling & Export QC",
        ctaServiceHref: "/en/industries/food",
        relatedLinks: [
          { label: "Food & Agriculture Sourcing Hub", href: "/en/industries/food" },
          { label: "Turkish Hazelnuts Sourcing", href: "/en/products/hazelnuts" },
          { label: "Dried Fruits & Olive Oil", href: "/en/products/dried-fruits" },
        ],
        faq: [
          {
            q: "How can food buyers prevent EU RASFF border rejections when sourcing from Türkiye?",
            a: "Require ISO/IEC 17025 multi-residue LC-MS/MS + GC-MS lab testing on the exact sealed export lot (not generic orchard certificates), and verify results against current DG SANTE MRLs including recent Acetamiprid and LOQ reductions.",
          },
        ],
      },
      de: {
        slug: "eu-pestizid-mrl-und-rasff-radar",
        badge: "MODUL 05 · LEBENSMITTELSICHERHEIT & MRL",
        shortTitle: "EU-Pestizid-MRL (DG SANTE) & RASFF-Grenzradar",
        metaTitle: "EU-Pestizid-MRL, LOQ & RASFF-Grenzkontroll-Radar",
        metaDesc:
          "320 aktuelle EU-Pestizid-Rückstandshöchstgehalte (DG SANTE v3.0), LOQ-Nulltoleranz-Prüfung, Mykotoxin-Grenzwerte und Kontrollquoten nach VO (EU) 2019/1793.",
        h1: "EU-Pestizid-Rückstandshöchstgehalte (MRL) & RASFF-Grenzkontroll-Radar",
        lead: "Prüfen Sie Laborbefunde (mg/kg) für Haselnüsse, Trockenfeigen, Sultaninen, Pistazien, Aprikosen, Zitrusfrüchte, Paprika und Olivenöl direkt gegen die aktuellen EU-DG-SANTE-Grenzwerte.",
        geoCapsule:
          "Live-Datenbankabgleich mit der Europäischen Kommission (DG SANTE API v3.0), den Einfuhrkontrollquoten der Durchführungsverordnung (EU) 2019/1793 sowie den Mykotoxin-Höchstgehalten nach Verordnung (EU) 2023/915.",
        authorityLabel: "EC DG SANTE v3.0 · VO (EU) 2019/1793 · VO (EU) 2023/915",
        ctaServiceLabel: "Chargenmusterung & Vor-Ort-Kontrolle buchen",
        ctaServiceHref: "/de/leistungen/werkspruefung",
        relatedLinks: [
          { label: "Werks- & Chargenprüfung Türkei", href: "/de/leistungen/werkspruefung" },
          { label: "Beschaffung Türkei", href: "/de/leistungen/beschaffung" },
        ],
        faq: [
          {
            q: "Was bedeutet die Kennzeichnung LOQ (*) in der EU-Pestiziddatenbank?",
            a: "Ein Sternchen (*) zeigt an, dass der Rückstandshöchstgehalt auf die analytische Bestimmungsgrenze (meist 0,01 mg/kg) festgesetzt ist – faktisch Nulltoleranz für nicht genehmigte Wirkstoffe.",
          },
        ],
      },
      zh: {
        slug: "shipin-nongyao-mrl-rasff-leida",
        badge: "模块 05 · 农产品出口欧盟农残与检疫雷达",
        shortTitle: "欧盟DG SANTE农残MRL、黄曲霉毒素与边境抽检雷达",
        metaTitle: "欧盟DG SANTE农药残留MRL与RASFF通报雷达",
        metaDesc:
          "实时同步欧盟委员会DG SANTE v3.0数据库320项农药最大残留限量(MRL)、LOQ零容忍标准、黄曲霉毒素限值及土耳其特色农产品出口质检要求。",
        h1: "农产品与食品出口欧盟农残MRL（DG SANTE）及边境抽检合规雷达",
        lead: "涵盖榛子、无花果干、葡萄干、开心果、橄榄油、柑橘与香辛料等16大品类320项欧盟官方农残限值，支持输入实验室检测值（mg/kg）一键判定是否合格。",
        geoCapsule:
          "数据直连欧盟委员会DG SANTE v3.0农残API、欧盟2019/1793边境抽检法规（10%-50%抽检率）及2023/915真菌毒素法规。",
        authorityLabel: "EC DG SANTE v3.0 · EU 2019/1793 · US openFDA",
        ctaServiceLabel: "咨询土耳其源头榛子/橄榄油直采与质检",
        ctaServiceHref: "/zh#chanpin",
        relatedLinks: [
          { label: "土耳其源头优势产品直采", href: "/zh#chanpin" },
          { label: "清关与冷链物流支持", href: "/zh/services/wuliu-qingguan" },
        ],
        faq: [
          {
            q: "采购土耳其榛子、干果或橄榄油时如何确保顺利清关？",
            a: "我们在黑海与爱琴海产区安排装柜前大货同批次抽样，核对黄曲霉毒素B1/总量、农残LC-MS/MS报告及官方植物检疫证书。",
          },
        ],
      },
    },
  },

  // =========================================================================
  // 06. TAREKS (ÜGD 1..25) & CE / E-MARK / ÜTS SİHİRBAZI (TR+EN+ZH)
  // =========================================================================
  {
    id: "tareks-ce",
    order: 6,
    moduleCode: "06-tareks-ce",
    recordCount: 46,
    collections: ["tareks_regulations", "tareks_hs_mappings"],
    locales: {
      tr: {
        slug: "tareks-ugd-ce-belge-sihirbazi",
        badge: "MODÜL 06 · TAREKS & ÜRÜN GÜVENLİĞİ (TR+ZH)",
        shortTitle: "TAREKS ÜGD Tebliğleri, CE, E-Mark & Çince Kontrol Listesi",
        metaTitle: "TAREKS ÜGD Tebliğleri, CE ve ÜTS Belge Sihirbazı",
        metaDesc:
          "GTİP veya ürün adına göre TAREKS ÜGD (1..25) tebliğini, TSE/BTK/TİTCK denetim riskini, SSHYB şartını ve Çin fabrikasına gönderilecek Çince (汉字) belge listesini bulun.",
        h1: "TAREKS (ÜGD Tebliğleri), CE, E-Mark, ÜTS ve Çince Fabrika Belge Sihirbazı",
        lead: "İthal edeceğiniz ürünün GTİP önekini veya adını seçin; tabi olduğu ÜGD Tebliğini (TSE, BTK RED, Oyuncak, KKD, Pil, Tıbbi Cihaz ÜTS, Otomotiv E-Mark), SSHYB şartını ve Çinli üreticiye tek tıkla kopyalayıp gönderebileceğiniz Çince (汉字) yükleme öncesi kontrol listesini alın.",
        geoCapsule:
          "T.C. Ticaret Bakanlığı TAREKS sistemi kapsamında Çin ve üçüncü ülkelerden yapılan ithalatlarda ÜGD/9 (CE: LVD, EMC, Makina), ÜGD/8 (BTK Telsiz/Wi-Fi RED), ÜGD/1 (TSE Standart), ÜGD/10 (Oyuncak), ÜGD/11 (KKD), ÜGD/15 (Pil/Batarya), ÜGD/16 (TİTCK ÜTS ön kaydı) ve ÜGD/25 (Otomotiv E-Mark) denetimleri gümrük beyannamesi tescilinden önce tamamlanır; ürün üzerindeki metal etiket modeli ile AT Uygunluk Beyanı (DoC) ve EN test raporu birebir eşleşmelidir.",
        authorityLabel: "T.C. Ticaret Bakanlığı ÜGD (1..25) · TSE · BTK · TİTCK ÜTS",
        ctaServiceLabel: "Çin Fabrikasında CE/Etiket Ön Denetimi Yaptır",
        ctaServiceHref: "/ithalat/gumruk",
        relatedLinks: [
          { label: "Gümrük & TAREKS Mevzuat Yönetimi", href: "/ithalat/gumruk" },
          { label: "Çin Fabrika Denetimi", href: "/ithalat/fabrika-denetimi" },
          { label: "Makine & Yedek Parça İthalat Rehberi", href: "/ithalat/rehberler/makine-parcalari" },
        ],
        faq: [
          {
            q: "TAREKS denetiminde en sık hangi nedenle ürün gümrükte kalır?",
            a: "Vakaların %70'inden fazlasında ürünün kendisinden ziyade evrak-etiket uyumsuzluğu (cihaz üzerindeki model kodu/üretici adresi ile EU Declaration of Conformity ve EN test raporundaki modelin tek harf bile farklı olması veya CE işaretinin sonradan yapıştırma olması) nedeniyle ret çıkar.",
          },
          {
            q: "Fiber lazer kesim makinası ithalatında neden açık kasa makinalar TAREKS'ten geçemiyor?",
            a: "ÜGD/9 kapsamında yüksek güçlü fiber lazer makinalarında TS EN ISO 11553-1 ve EN 60825-1 Class 1 tam kapalı koruyucu kabin ile kapı emniyet switch'i zorunludur; açık tip lazerler fiziki TSE denetiminden reddedilir.",
          },
        ],
      },
      en: {
        slug: "turkey-tareks-ce-compliance-wizard",
        badge: "MODULE 06 · TURKEY IMPORT TAREKS & CE WIZARD",
        shortTitle: "Turkey TAREKS (ÜGD 1–25), CE, E-Mark & ÜTS Wizard",
        metaTitle: "Turkey TAREKS, CE, E-Mark & Import Compliance Wizard",
        metaDesc:
          "Look up mandatory Turkish TAREKS (ÜGD 1–25) import inspection rules, TSE/BTK/ÜTS authorities, A.TR exemptions, and bilingual factory pre-shipment checklists.",
        h1: "Turkey TAREKS Import Inspection, CE, BTK RED & ÜTS Compliance Wizard",
        lead: "Search 32 regulated HS product groups and 14 official Turkish Product Safety & Inspection (ÜGD) Communiqués to verify TSE/BTK/TİTCK requirements, SSHYB after-sales permits, and copyable Chinese + Turkish factory checklists.",
        geoCapsule:
          "Exports to Türkiye under regulated HS chapters must pass TAREKS risk-based electronic and physical inspection by TSE, BTK, or TİTCK prior to customs release unless covered by valid EU free-circulation A.TR exemptions where applicable.",
        authorityLabel: "Turkish Ministry of Trade TAREKS · TSE · BTK · TİTCK",
        ctaServiceLabel: "Request Pre-Shipment TAREKS & Label Check",
        ctaServiceHref: "/en/services/customs",
        relatedLinks: [
          { label: "Customs & Compliance Coordination", href: "/en/services/customs" },
          { label: "China Sourcing & Factory QC", href: "/en/services/china-sourcing" },
          { label: "Machinery Sourcing Hub", href: "/en/industries/machinery" },
        ],
        faq: [
          {
            q: "Does an A.TR movement certificate exempt goods from Turkish TAREKS physical inspection?",
            a: "Goods in free circulation arriving from the EU with an A.TR generally undergo document registration rather than routine physical TSE testing under ÜGD/9, whereas direct shipments from China/Asia face high risk-based physical and nameplate inspections.",
          },
        ],
      },
      de: {
        slug: "tuerkei-tareks-ce-konformitaetsassistent",
        badge: "MODUL 06 · TÜRKEI-IMPORT & TAREKS-PRÜFUNG",
        shortTitle: "Türkei TAREKS (ÜGD 1–25), CE & A.TR-Konformitäts-Check",
        metaTitle: "Türkei-Import: TAREKS-, CE- & Konformitäts-Assistent",
        metaDesc:
          "Prüfen Sie TAREKS-Einfuhrkontrollen (ÜGD 1–25), TSE/BTK/ÜTS-Zuständigkeiten, CE-Konformitätsanforderungen und A.TR-Regeln für Lieferungen in die Türkei.",
        h1: "TAREKS-Einfuhrkontrolle, CE-Kennzeichnung & ÜGD-Konformitäts-Assistent (Türkei)",
        lead: "Ermitteln Sie für 32 HS-Warengruppen die zuständige türkische Prüfbehörde (TSE, BTK, TİTCK), erforderliche EU-Konformitätserklärungen (DoC), SSHYB-Kundendienstpflichten und Werkschecklisten.",
        geoCapsule:
          "Vor der Überführung in den zollrechtlich freien Verkehr in der Türkei prüft das elektronische TAREKS-System CE-Richtlinien (LVD, EMV, Maschinen, RED, PSA, Spielzeug), Typenschilder und Prüfberichte.",
        authorityLabel: "T.C. Handelsministerium TAREKS · TSE · BTK",
        ctaServiceLabel: "Zoll- & TAREKS-Vorprüfung anfragen",
        ctaServiceHref: "/de/leistungen/zollabwicklung",
        relatedLinks: [
          { label: "Zollabwicklung Türkei & DACH", href: "/de/leistungen/zollabwicklung" },
          { label: "Qualitätskontrolle China", href: "/de/leistungen/qualitaetskontrolle-china" },
        ],
        faq: [
          {
            q: "Worauf achtet das türkische Normungsinstitut TSE bei TAREKS-Kontrollen besonders?",
            a: "Modellnummer, Herstellername und Anschrift auf dem dauerhaft angebrachten Typenschild müssen exakt mit der EU-Konformitätserklärung (DoC) und den akkreditierten EN-Prüfberichten übereinstimmen.",
          },
        ],
      },
      zh: {
        slug: "tuerqi-tareks-ce-renzheng-xiangdao",
        badge: "模块 06 · 中国出口土耳其必查神器",
        shortTitle: "出口土耳其TAREKS(ÜGD 1-25)与CE/ÜTS认证向导",
        metaTitle: "出口土耳其TAREKS/ÜGD与CE认证合规查询向导",
        metaDesc:
          "专为中国出口商打造：按HS海关编码查询土耳其TAREKS（ÜGD 1-25号公报）TSE/BTK/ÜTS查验风险、SSHYB售后证书要求及中文装柜前核对清单。",
        h1: "中国企业出口土耳其TAREKS检验、CE认证与工厂装柜前中文核查向导",
        lead: "输入4位HS编码或产品名称（激光切割机、数控机床、LED灯具、锂电池、Wi-Fi设备、医疗器械、汽配、玩具纺织等），立即查看对应的土耳其ÜGD公报编号、查验机构及可一键复制的中文车间核对清单。",
        geoCapsule:
          "中国直发土耳其的机电、无线通信、玩具、劳保、建材、电池、医疗器械与汽配产品清关前必须通过TAREKS系统申报；铭牌型号、欧盟DoC符合性声明与EN测试报告一字不差是免于港口退运的关键。",
        authorityLabel: "土耳其贸易部 TAREKS (ÜGD 1..25) · TSE · BTK · TİTCK",
        ctaServiceLabel: "添加微信获取TAREKS清关与认证协助",
        ctaServiceHref: "/zh/services/chanpin-renzheng",
        relatedLinks: [
          { label: "产品合规、TAREKS与CE认证服务", href: "/zh/services/chanpin-renzheng" },
          { label: "中国企业出口土耳其清关完整指南", href: "/zh/insights/tuerqi-chukou-qingguan-zhinan" },
          { label: "清关与本地物流协调", href: "/zh/services/wuliu-qingguan" },
        ],
        faq: [
          {
            q: "中国光纤激光切割机出口土耳其为什么经常在TSE查验中受阻？",
            a: "根据土耳其ÜGD/9号机械公报，高功率激光切割机必须符合EN ISO 11553-1与EN 60825-1 Class 1全封闭防护外罩及安全联锁开关标准，敞开式机身无法通过现场TSE检验。",
          },
          {
            q: "什么是土耳其SSHYB售后服务资格证书？",
            a: "部分机电、空调、家电及电动工具进口时，土耳其进口商须持有贸易部签发的SSHYB售后维修服务网点证书；我们可协助中国品牌在土耳其合规落地售后体系。",
          },
        ],
      },
    },
  },

  // =========================================================================
  // 07. STA / MENŞE & ÇİN-TÜRKİYE TARİFE ARBİTRAJ RADARI
  // =========================================================================
  {
    id: "fta-tariff",
    order: 7,
    moduleCode: "07-fta-tariff-corridors",
    recordCount: 33,
    collections: ["trade_agreements", "corridor_tariff_benchmarks"],
    locales: {
      tr: {
        slug: "sta-mense-ve-gumruk-tarife-radari",
        badge: "MODÜL 07 · STA MENŞE & TARİFE ARBİTRAJI",
        shortTitle: "STA Menşe (A.TR / EUR.1) & Çin-Türkiye Tarife Radarı",
        metaTitle: "STA Menşe (A.TR/EUR.1) ve Gümrük Tarife Radarı",
        metaDesc:
          "AB TARIC, İngiltere UK Tariff ve ABD USITC canlı verileriyle 18 stratejik üründe Çin vs Türkiye gümrük vergisi tasarrufunu ve 15 STA/Gümrük Birliği kuralını hesaplayın.",
        h1: "STA / Menşe Avantajı (A.TR, EUR.1, UK-TR) ve Çin-Türkiye Tarife Arbitraj Radarı",
        lead: "Sipariş değerinizi ve hedef pazarı (AB, İngiltere veya ABD) seçin; canlı hükümet API'lerinden çekilen gerçek gümrük vergileriyle Türkiye tedariğinin Çin'e (MFN + Anti-Damping + ABD Section 301) karşı sağladığı net vergi avantajını ve zorunlu dolaşım/menşe belgesini görün.",
        geoCapsule:
          "Türkiye, AB Gümrük Birliği (sanayi ürünlerinde A.TR ile %0 vergi), İngiltere STA (menşe beyanıyla sanayide %0), EFTA, Güney Kore ve BAE CEPA dahil geniş tercihli ticaret ağına sahiptir. ABD pazarında ise Çin menşeli ürünlere MFN vergisine ek %7,5–%25+ Section 301 ek tarifesi uygulanırken Türkiye MFN oranından işlem görür.",
        authorityLabel: "EU TARIC (XI API v2) · UK Tariff API v2 · USITC HTS · T.C. STA",
        ctaServiceLabel: "Hedef Pazar & GTİP Alıcı İstihbaratı Al",
        ctaServiceHref: "/ihracat/pazar-arastirmasi-musteri-bulma",
        relatedLinks: [
          { label: "Hedef İhracat Pazarları (8 Koridor)", href: "/ihracat/pazarlar" },
          { label: "ABD İhracat & Section 301 Avantajı", href: "/ihracat/pazarlar/abd-ihracat-ve-sirketlesme" },
          { label: "İngiltere İhracat & UK-TR STA", href: "/ihracat/pazarlar/ingiltere-ihracat-rehberi" },
        ],
        faq: [
          {
            q: "İngiltere'ye (UK) ihracatta A.TR belgesi geçerli midir?",
            a: "Hayır! Brexit sonrasında İngiltere'ye A.TR düzenlenmez. Türkiye-Birleşik Krallık STA kapsamında %0 tercihli vergiden yararlanmak için ürünün Türkiye tercihli menşeli olması ve fatura üzerinde resmi 'Origin Declaration' beyanı bulunması gerekir.",
          },
          {
            q: "AB'ye çelik (AKÇT) ve tarım ürünleri gönderirken A.TR mi yoksa EUR.1 mi kullanılır?",
            a: "Sanayi ürünlerinde serbest dolaşım esasıyla A.TR kullanılırken; AKÇT kapsamı demir-çelik kalemleri ve tarım ürünlerinde Gümrük Birliği değil STA rejimi çalıştığından EUR.1 Dolaşım Sertifikası zorunludur.",
          },
        ],
      },
      en: {
        slug: "fta-origin-and-tariff-arbitrage-radar",
        badge: "MODULE 07 · DUAL-HUB TARIFF ARBITRAGE",
        shortTitle: "China vs. Türkiye Tariff Arbitrage & FTA Origin Radar",
        metaTitle: "FTA Origin (A.TR/UK-TR) & China-Turkey Tariff Radar",
        metaDesc:
          "Compare live EU TARIC, UK Global Tariff & USITC + Section 301 import duties between China and Türkiye across 18 10-digit HS commodities and 15 Turkish FTAs.",
        h1: "China vs. Türkiye Customs Tariff Arbitrage & FTA Origin Proof Calculator",
        lead: "Enter your PO value and destination (EU, UK, or USA) to calculate exact customs duty savings from Türkiye's EU A.TR 0% Customs Union, UK-Türkiye FTA, and US Section 301 avoidance—backed by live TARIC, UK Tariff, and USITC API data.",
        geoCapsule:
          "Industrial imports from Türkiye enter the EU at 0% duty with an A.TR movement certificate and the UK at 0% duty with a UK-TR FTA Origin Declaration, whereas Chinese imports face MFN duties (up to 12% on apparel/ceramics) plus EU anti-dumping or US Section 301 surcharges (+7.5% to +25%+).",
        authorityLabel: "EU TARIC API · UK Tariff API · USITC HTS · USTR Sec. 301",
        ctaServiceLabel: "Request Dual-Hub (TR vs. CN) Landed-Cost Quote",
        ctaServiceHref: "/en/rfq",
        relatedLinks: [
          { label: "US tariffs: Türkiye vs. China Sec. 301", href: "/en/insights/import-from-turkey-to-usa-tariffs" },
          { label: "UK-Türkiye FTA vs. EU A.TR Guide", href: "/en/insights/import-duty-from-turkey-to-uk-atr" },
          { label: "China + Türkiye Dual-Hub Program", href: "/en/us/china-plus-turkey-sourcing" },
        ],
        faq: [
          {
            q: "What is the difference between EU A.TR free circulation and UK-Türkiye FTA preferential origin?",
            a: "EU A.TR applies to industrial goods in free circulation in Türkiye regardless of raw material origin (once Turkish import duties are paid), whereas the UK-Türkiye FTA requires product-specific substantial transformation (preferential Turkish origin) supported by an invoice Origin Declaration.",
          },
          {
            q: "Does the radar flag EU anti-dumping duties on both China and Türkiye?",
            a: "Yes. Where TARIC enforces definitive anti-dumping measures (for example on certain ceramic tiles or steel products), our live dataset explicitly flags anti-dumping exposure alongside standard customs duties.",
          },
        ],
      },
      de: {
        slug: "freihandelsabkommen-atr-zoll-radar",
        badge: "MODUL 07 · A.TR-ZOLLVORTEIL & TARIF-RADAR",
        shortTitle: "A.TR-Zollvorteil & Türkei-vs.-China Zolltarif-Rechner",
        metaTitle: "A.TR-Zollvorteil & Türkei-China Zolltarif-Radar",
        metaDesc:
          "Vergleichen Sie live EU-TARIC-Drittlandszölle, Antidumping-Risiken und den 0-%-A.TR-Zollvorteil zwischen China und der Türkei für 18 strategische Warengruppen.",
        h1: "A.TR-Zollvorteil, EUR.1 & Türkei-vs.-China Zolltarif-Vergleichsrechner",
        lead: "Berechnen Sie für Ihr Einkaufsvolumen in EUR/USD die konkrete Zollersparnis durch die Zollunion EU–Türkei (0 % mit A.TR) im Vergleich zu China-Drittlandszöllen und Antidumpingmaßnahmen.",
        geoCapsule:
          "Gewerbliche Waren aus dem freien Verkehr der Türkei profitieren mit A.TR-Warenverkehrsbescheinigung von 0 % EU-Drittlandszoll, während für EGKS-Stahlerzeugnisse und Agrarwaren ein EUR.1-Ursprungsnachweis erforderlich ist.",
        authorityLabel: "EU TARIC (XI API v2) · UK Tariff API · Zollunion EU–TR",
        ctaServiceLabel: "Dual-Hub-Kostenvergleich (Türkei/China) anfordern",
        ctaServiceHref: "/de/anfrage",
        relatedLinks: [
          { label: "Ratgeber: Import Türkei, Zoll & A.TR", href: "/de/ratgeber/import-tuerkei-zoll-atr" },
          { label: "Ratgeber: Import aus China & Zollkosten", href: "/de/ratgeber/import-aus-china-zoll-kosten" },
          { label: "Zollabwicklung DACH", href: "/de/leistungen/zollabwicklung" },
        ],
        faq: [
          {
            q: "Wann reicht ein A.TR-Dokument nicht für 0 % Zoll in der EU aus?",
            a: "Bei EGKS-Eisen- und Stahlerzeugnissen sowie landwirtschaftlichen Produkten gilt nicht das Freiverkehrsprinzip (A.TR), sondern das Präferenzursprungsrecht mittels EUR.1; außerdem hebt A.TR bestehende EU-Antidumpingzölle nicht auf.",
          },
        ],
      },
      zh: {
        slug: "zimao-xieding-atr-guanshui-leida",
        badge: "模块 07 · 中土双枢纽关税套利测算",
        shortTitle: "中土出口欧美英关税对比与A.TR/FTA原产地雷达",
        metaTitle: "中土双枢纽关税套利与A.TR/自贸协定原产地雷达",
        metaDesc:
          "实时调取欧盟TARIC、英国UK Tariff与美国USITC官方税率，测算18类核心商品从中国直发与经土耳其生产出口欧美英的关税差额及24国自贸协定规则。",
        h1: "中土双产区出口欧盟/英国/美国关税对比与土耳其自贸协定（A.TR/FTA）雷达",
        lead: "输入订单金额与目的国（欧盟、英国、美国），直观测算中国直发（MFN + 反倾销 + 美国301关税）与土耳其本地制造/加工（欧盟A.TR零关税、英土FTA零关税、美国MFN税率）的关税节省空间。",
        geoCapsule:
          "土耳其与欧盟建有关税同盟（工业品凭A.TR享0%关税），并与英国、欧洲自由贸易联盟、韩国、阿联酋等签署自贸协定；评估在土耳其合资或委外加工需严格区分A.TR自由流通与EUR.1实质性改变原产地规则。",
        authorityLabel: "EU TARIC API · UK Tariff API · USITC · 土耳其贸易部FTA",
        ctaServiceLabel: "咨询土耳其投资设厂与合资加工测算",
        ctaServiceHref: "/zh/services/gongsi-sheli",
        relatedLinks: [
          { label: "土耳其公司设立与投资落地咨询", href: "/zh/services/gongsi-sheli" },
          { label: "清关与物流协调服务", href: "/zh/services/wuliu-qingguan" },
        ],
        faq: [
          {
            q: "半成品从中国运到土耳其组装再出口欧盟，能拿A.TR零关税吗？",
            a: "欧盟-土耳其关税同盟对普通工业品按“自由流通原则”签发A.TR（在土耳其完税进口清关后工业品可凭A.TR免欧盟普通关税），但注意欧盟针对中国原产产品的反规避与反倾销调查要求具备真实工业加工增值。",
          },
        ],
      },
    },
  },

  // =========================================================================
  // 08. GTİP RESMİ GAZETE / EUR-LEX / UK / US DEĞİŞİKLİK ALARMI
  // =========================================================================
  {
    id: "gtip-alerts",
    order: 8,
    moduleCode: "08-gtip-gazette-alerts",
    recordCount: 18,
    collections: ["gazette_monitor_sources", "regulatory_alerts"],
    locales: {
      tr: {
        slug: "gtip-resmi-gazete-mevzuat-alarmi",
        badge: "MODÜL 08 · CANLI MEVZUAT & GTİP ALARMI",
        shortTitle: "GTİP Resmi Gazete, Anti-Damping & İGV Alarm Motoru",
        metaTitle: "GTİP Resmi Gazete, Anti-Damping ve İGV Alarm Radarı",
        metaDesc:
          "T.C. Resmi Gazete, AB EUR-Lex, İngiltere UK Tariff ve ABD Federal Register üzerindeki GTİP bazlı İGV, gözetim, anti-damping ve kota kararlarını izleyin.",
        h1: "GTİP Bazlı Resmi Gazete, Anti-Damping, Gözetim ve Küresel Tarife Alarm Radarı",
        lead: "Türkiye Resmi Gazete, AB EUR-Lex, İngiltere UK Trade Tariff ve ABD Federal Register bültenlerinde yayınlanan ve uzman onayından geçen İGV, gözetim kıymeti, anti-damping ve tarife kontenjanı kararlarını GTİP kodunuza göre filtreleyin ve ücretsiz alarm kurun.",
        geoCapsule:
          "Otomatik resmi gazete tarayıcımız (T.C. Resmi Gazete, EUR-Lex, UK Tariff Notices ve US Federal Register API) gümrük tebliğlerini günlük tarar; sıfır halüsinasyon kuralı gereği yalnızca yönetici onayından (`approval_status = approved`) geçen doğrulanmış kararlar canlı akışta yayınlanır.",
        authorityLabel: "T.C. Resmi Gazete · AB EUR-Lex · UK HMRC · US Federal Register",
        ctaServiceLabel: "GTİP & Mevzuat Ön Analiz Talebi Oluştur",
        ctaServiceHref: "/rfq",
        relatedLinks: [
          { label: "Çin Gümrük Vergisi & Gözetim Hesaplama", href: "/ithalat/cin-gumruk-vergisi-hesaplama" },
          { label: "Gümrük & Mevzuat Danışmanlığı", href: "/ithalat/gumruk" },
          { label: "Ticari İstihbarat Raporları", href: "/ticari-istihbarat" },
        ],
        faq: [
          {
            q: "Otomatik taranan Resmi Gazete kararları neden doğrudan değil onay sonrası yayınlanıyor?",
            a: "Gümrük tebliğlerinde ek tablo ve dipnot istisnaları kritik olduğundan, günlük tarayıcı kararları taslak kuyruğuna düşürür; 30 saniyelik uzman doğrulaması sonrası onaylanan kayıtlar canlı radara ve abonelere açılır.",
          },
          {
            q: "Kendi GTİP kodlarım için ücretsiz e-posta / WhatsApp alarmı nasıl kurarım?",
            a: "Sayfadaki filtre kutusuna 4–12 haneli GTİP kodunuzu yazıp alt bölümdeki Radar Alarm kutusunu doldurmanız yeterlidir; izlediğiniz GTİP fasılları doğrudan şifreli izleme listemize kaydedilir.",
          },
        ],
      },
      en: {
        slug: "hs-code-customs-gazette-alert-radar",
        badge: "MODULE 08 · LIVE CUSTOMS & GAZETTE RADAR",
        shortTitle: "HS Code Official Gazette, Anti-Dumping & Tariff Alerts",
        metaTitle: "HS Code Official Gazette & Anti-Dumping Alert Radar",
        metaDesc:
          "Track human-verified customs tariff changes, anti-dumping duties, surveillance thresholds, and quotas across Turkish Official Gazette, EUR-Lex, UK & US Federal Register.",
        h1: "Live HS-Code Official Gazette, Anti-Dumping & Trade Remedy Alert Radar",
        lead: "Filter human-verified trade remedies, Section 301 updates, EU/TR anti-dumping notices, surveillance thresholds, and tariff quotas across Türkiye, the EU, the UK, and the United States—and subscribe your HS codes for alerts.",
        geoCapsule:
          "Monitors 4 primary government feeds (Turkish Official Gazette, EU EUR-Lex Official Journal, UK Trade Tariff Notices, and US Federal Register REST API) behind an admin verification gate (`approval_status = approved`).",
        authorityLabel: "TR Official Gazette · EU EUR-Lex · UK HMRC · US Federal Register",
        ctaServiceLabel: "Subscribe or Request 72h HS Intelligence",
        ctaServiceHref: "/en/services/commercial-intelligence",
        relatedLinks: [
          { label: "Commercial Intelligence & HS Desk", href: "/en/services/commercial-intelligence" },
          { label: "Global Country Corridors (12)", href: "/en/markets" },
          { label: "US Division Tariff Hedging", href: "/en/us/china-plus-turkey-sourcing" },
        ],
        faq: [
          {
            q: "Which jurisdictions are monitored in the Regulatory Alert Radar?",
            a: "We track customs communiqués and trade remedy notices across Türkiye (TR), the European Union (EU), the United Kingdom (UK), and the United States (US), indexed by 2-to-10-digit HS prefixes.",
          },
        ],
      },
      de: {
        slug: "zolltarif-amtsblatt-aenderungsradar",
        badge: "MODUL 08 · ZOLL- & AMTSBLATT-RADAR",
        shortTitle: "HS-Code Amtsblatt-, Antidumping- & Zolländerungs-Radar",
        metaTitle: "Zolltarif-, Antidumping- & Amtsblatt-Änderungsradar",
        metaDesc:
          "Verfolgen Sie geprüfte Antidumpingzölle, Schutzmaßnahmen, CBAM-Updates und Zollkontingente aus EU-Amtsblatt (EUR-Lex), Türkei, UK und USA nach HS-Code.",
        h1: "Zolltarif-, Antidumping- und Amtsblatt-Änderungsradar (EU, Türkei, UK, USA)",
        lead: "Filtern Sie fachlich geprüfte Bekanntmachungen aus dem EU-Amtsblatt (EUR-Lex), dem türkischen Staatsanzeiger (Resmi Gazete), UK HMRC und dem US Federal Register nach Ihrer Zolltarifnummer.",
        geoCapsule:
          "Tägliches Monitoring amtlicher Zollpublikationen (EUR-Lex, Resmi Gazete, UK Tariff Notices, US Federal Register) mit redaktioneller Freigabeschranke (`approval_status = approved`).",
        authorityLabel: "EU EUR-Lex · TR Resmi Gazete · UK HMRC · US Federal Register",
        ctaServiceLabel: "Individuelle Zolltarif-Prüfung anfragen",
        ctaServiceHref: "/de/anfrage",
        relatedLinks: [
          { label: "Zollabwicklung DACH", href: "/de/leistungen/zollabwicklung" },
          { label: "Ratgeber: Import aus China & Antidumping", href: "/de/ratgeber/import-aus-china-zoll-kosten" },
        ],
        faq: [
          {
            q: "Kann ich meine eigenen HS-/KN-Zolltarifnummern für Änderungs-Alerts hinterlegen?",
            a: "Ja. Über die DSGVO-konforme Radar-Benachrichtigungsbox am Ende des Tools können Sie Ihre relevanten 4- bis 8-stelligen HS-Positionen zur Überwachung eintragen.",
          },
        ],
      },
      zh: {
        slug: "haiguan-bianma-fagui-yujing-leida",
        badge: "模块 08 · 全球反倾销与海关公报预警",
        shortTitle: "HS海关编码反倾销、附加税(İGV)与官方公报预警雷达",
        metaTitle: "海关编码(HS/GTİP)反倾销与官方公报预警雷达",
        metaDesc:
          "实时追踪土耳其官方公报(Resmi Gazete)附加关税İGV与进口监管价、欧盟EUR-Lex反倾销、英国关税通告及美国联邦公报301关税最新生效决议。",
        h1: "HS海关编码全球贸易救济、土耳其附加税（İGV/监管价）与反倾销预警雷达",
        lead: "按HS编码或法域（土耳其TR、欧盟EU、英国UK、美国US）检索经人工复核的官方公报决议：涵盖土耳其进口监管最低限价（Gözetim）、附加关税（İGV）、欧盟反倾销及美国301条款动态。",
        geoCapsule:
          "每日扫描土耳其官方公报、欧盟EUR-Lex、英国HMRC关税通告及美国Federal Register API，所有预警均经人工核验后发布，杜绝AI误报。",
        authorityLabel: "土耳其官方公报 · 欧盟EUR-Lex · 英国HMRC · 美国联邦公报",
        ctaServiceLabel: "订阅HS编码预警或微信咨询应对方案",
        ctaServiceHref: "/zh#wechat",
        relatedLinks: [
          { label: "中国企业出口土耳其清关指南", href: "/zh/insights/tuerqi-chukou-qingguan-zhinan" },
          { label: "产品合规与法务风控服务", href: "/zh/services/chanpin-renzheng" },
        ],
        faq: [
          {
            q: "什么是土耳其进口常见的“监管价（Gözetim）”与“附加关税（İGV）”？",
            a: "土耳其对部分进口工业品设定按公斤或件数计算的最低海关完税监管价（Gözetim）及5%-40%不等的附加关税（İGV）。提前查询公报动态可帮助买卖双方合理规划产品规格与贸易条款。",
          },
        ],
      },
    },
  },
];

export function getToolBySlug(locale: RadarLocale, slug: string): RadarToolDefinition | undefined {
  return RADAR_TOOLS.find((t) => t.locales[locale].slug === slug);
}

export function getToolPath(locale: RadarLocale, toolId: RadarToolId): string {
  const tool = RADAR_TOOLS.find((t) => t.id === toolId);
  if (!tool) return RADAR_HUB_PATHS[locale];
  return `${RADAR_HUB_PATHS[locale]}/${tool.locales[locale].slug}`;
}

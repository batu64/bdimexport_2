/* eslint-disable @next/next/no-img-element */
// Ortak 6 Katmanlı B2B Endüstriyel Metal İşleme & Kesici Takımlar Dönüşüm Sayfası Şablonu (15 Dil).
import Link from "next/link";
import { Factory, Globe, ShieldCheck } from "lucide-react";
import Hero from "@/lib/ui/Hero";
import LoopVideo from "@/lib/ui/motion/LoopVideo";
import { Section, SectionHeader } from "@/lib/ui/Section";
import { CORPORATE_ENTITIES, SAP_ARIBA_ID, US_DUNS_NUMBER } from "@/lib/ui/entities";
import { ORG_ID, SeoJsonLd, SITE_URL, WEBSITE_ID, masterOrganizationNodes } from "@/lib/seo/schema";
import { getSpecRows } from "@/lib/seo/metal/catalog-specs";
import { FLAGSHIP_TOOL_PRODUCTS, getPageMediaBundle } from "@/lib/seo/metal/media";
import type { MetalLocaleUi, MetalPageData } from "@/lib/seo/metal/types";
import MetalCalculators from "./MetalCalculators";
import MetalRfqFunnel, { type RfqOptionItem } from "./MetalRfqFunnel";
import s from "./metal.module.css";

export default function MetalPageTemplate({
  page,
  ui,
  siblings,
  crossSwitchers,
}: {
  page: MetalPageData;
  ui: MetalLocaleUi;
  siblings: MetalPageData[];
  crossSwitchers: { label: string; href: string; lang: string }[];
}) {
  const pageUrl = `${SITE_URL}${page.fullPath}`;
  const hubPath = page.track === "metal" ? ui.metalHubPath : ui.toolsHubPath;
  const hubTitle = page.track === "metal" ? ui.metalHubTitle : ui.toolsHubTitle;
  const mediaBundle = getPageMediaBundle(page);
  const heroImageUrl = `${SITE_URL}${mediaBundle.heroImage.src}`;
  const showFlagshipProducts = page.track === "tools" || page.key === "metal-hub" || page.key === "saw-blade-bodies";

  const findTargetHref = (rfqKey: MetalPageData["key"]) => {
    const match = siblings.find((sb) => sb.key === rfqKey);
    return match ? `${match.fullPath}#metal-rfq` : "#metal-rfq";
  };

  const crumbs =
    page.slug === ""
      ? [
          { name: ui.homeName, url: ui.homeUrl },
          { name: page.cardTitle, url: pageUrl },
        ]
      : [
          { name: ui.homeName, url: ui.homeUrl },
          { name: hubTitle, url: `${SITE_URL}${hubPath}` },
          { name: page.cardTitle, url: pageUrl },
        ];

  const rfqOptions: RfqOptionItem[] = siblings.map((sb) => ({
    key: sb.key,
    label: sb.cardTitle,
  }));

  const graph: object[] = [
    ...masterOrganizationNodes(),
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.metaTitle,
      description: page.metaDescription,
      inLanguage: page.locale,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${pageUrl}#service` },
      primaryImageOfPage: { "@id": `${pageUrl}#hero-image` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".lead", "main h2", "main h3"],
      },
    },
    {
      "@type": page.track === "tools" ? "Product" : "Service",
      "@id": `${pageUrl}#service`,
      name: page.h1,
      description: page.geoCapsule,
      image: mediaBundle.gallery.map((g) => `${SITE_URL}${g.src}`),
      ...(page.track === "tools"
        ? {
            brand: { "@type": "Brand", name: "bdimexport" },
            manufacturer: { "@id": ORG_ID },
            countryOfOrigin: "TR",
            sku: `BDX-${page.locale.toUpperCase()}-${page.key.toUpperCase()}`,
          }
        : {
            serviceType: page.h1,
            provider: { "@id": ORG_ID },
          }),
      url: pageUrl,
      areaServed: page.areaServed.map((c) => ({ "@type": "Country", name: c })),
      offers: {
        "@type": "Offer",
        url: `${pageUrl}#metal-rfq`,
        availability: "https://schema.org/InStock",
        priceCurrency: "EUR",
        seller: { "@id": ORG_ID },
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${pageUrl}#hero-image`,
      contentUrl: heroImageUrl,
      url: heroImageUrl,
      width: mediaBundle.heroImage.width,
      height: mediaBundle.heroImage.height,
      caption: mediaBundle.heroImage.alt,
      representativeOfPage: true,
      creator: { "@id": ORG_ID },
    },
    ...mediaBundle.gallery.map((g, idx) => ({
      "@type": "ImageObject",
      "@id": `${pageUrl}#gallery-${idx + 1}`,
      contentUrl: `${SITE_URL}${g.src}`,
      url: `${SITE_URL}${g.src}`,
      width: g.width,
      height: g.height,
      caption: g.alt,
      creator: { "@id": ORG_ID },
    })),
    {
      "@type": "VideoObject",
      "@id": `${pageUrl}#ambient-motion`,
      name: mediaBundle.videoTitle,
      description: mediaBundle.videoDescription,
      thumbnailUrl: `${SITE_URL}${mediaBundle.video.posterUrl}`,
      contentUrl: `${SITE_URL}${mediaBundle.video.contentUrl}`,
      uploadDate: mediaBundle.video.uploadDate,
      duration: mediaBundle.video.duration,
      publisher: { "@id": ORG_ID },
    },
    ...(showFlagshipProducts
      ? [
          {
            "@type": "ItemList",
            "@id": `${pageUrl}#flagship-products`,
            name: mediaBundle.ui.productsTitle,
            itemListElement: FLAGSHIP_TOOL_PRODUCTS.map((fp, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              item: {
                "@type": "Product",
                name: fp.title[page.locale],
                description: fp.summary[page.locale],
                sku: fp.sku,
                image: `${SITE_URL}${fp.imageSrc}`,
                brand: { "@type": "Brand", name: "bdimexport" },
                manufacturer: { "@id": ORG_ID },
                countryOfOrigin: "TR",
              },
            })),
          },
        ]
      : []),
    {
      "@type": "OfferCatalog",
      "@id": `${pageUrl}#catalog`,
      name: page.h1,
      itemListElement: siblings.map((sb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Service",
          name: sb.cardTitle,
          url: `${SITE_URL}${sb.fullPath}`,
          provider: { "@id": ORG_ID },
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: crumbs.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: c.name,
        item: c.url,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <main>
      <SeoJsonLd graph={graph} />

      <div className={s.langBar}>
        <div className={`container ${s.langBarInner}`}>
          <span className={s.factoryBadge}>
            <Factory aria-hidden="true" className={s.badgeIcon} />
            <span>{ui.factoryBanner}</span>
          </span>
          <div className={s.langLinks}>
            {page.slug !== "" && (
              <Link href={hubPath} className={s.langSwitchLink} data-clarity-event={`metal_${page.locale}_back_hub`}>
                <span>{ui.backToHub}</span>
              </Link>
            )}
            <Link
              href={page.track === "metal" ? ui.toolsHubPath : ui.metalHubPath}
              className={s.langSwitchLink}
              data-clarity-event={`metal_${page.locale}_switch_track`}
            >
              <span>{page.track === "metal" ? ui.toolsHubTitle : ui.metalHubTitle}</span>
            </Link>
            {crossSwitchers.map((sw) => (
              <Link
                key={sw.lang}
                href={sw.href}
                lang={sw.lang}
                hrefLang={sw.lang}
                className={s.langSwitchLink}
                data-clarity-event={`metal_${page.locale}_lang_${sw.lang}`}
              >
                <Globe aria-hidden="true" className={s.badgeIcon} />
                <span>{sw.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Hero
        id={`metal-${page.locale}-${page.key}`}
        eyebrow={page.eyebrow}
        title={page.h1}
        subtitle={page.subtitle}
        media={<LoopVideo name={mediaBundle.video.id} desktopOnly />}
        visual={
          <figure className={s.heroVisualFrame}>
            <img
              src={mediaBundle.heroImage.src}
              alt={mediaBundle.heroImage.alt}
              width={mediaBundle.heroImage.width}
              height={mediaBundle.heroImage.height}
              className={s.heroVisualImg}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <figcaption className={s.heroVisualCaption}>
              <span>{mediaBundle.heroImage.caption}</span>
              <span className={s.heroSpecPill}>{mediaBundle.heroImage.specBadge}</span>
            </figcaption>
          </figure>
        }
        primary={{
          id: `cta-metal-${page.locale}-rfq`,
          label: ui.heroPrimaryCta,
          href: "#metal-rfq",
          clarityEvent: `metal_${page.locale}_${page.key}_hero_rfq`,
        }}
        secondary={{
          id: `cta-metal-${page.locale}-specs`,
          label: ui.heroSecondaryCta,
          href: "#technical-specs",
          clarityEvent: `metal_${page.locale}_${page.key}_hero_specs`,
        }}
        trust={[
          ...ui.trustChips,
          `${CORPORATE_ENTITIES[1].name} · D-U-N-S #${US_DUNS_NUMBER} · SAP Ariba ${SAP_ARIBA_ID}`,
        ]}
      />

      <Section id="geo-summary">
        <div className={s.capsuleCard}>
          <p className={s.capsuleEyebrow}>{ui.capsuleTitle}</p>
          <p className={s.capsuleText}>{page.geoCapsule}</p>
        </div>
      </Section>

      <Section id="visual-showcase" tone="alt">
        <SectionHeader
          id="visual-showcase"
          eyebrow={mediaBundle.ui.galleryEyebrow}
          title={mediaBundle.ui.galleryTitle}
          lead={mediaBundle.ui.galleryLead}
        />
        <div className={s.galleryGrid}>
          {mediaBundle.gallery.map((item) => (
            <figure key={item.id} className={s.galleryFigure}>
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                className={s.galleryImg}
                loading="lazy"
                decoding="async"
              />
              <figcaption className={s.galleryCaption}>
                <div className={s.galleryMetaRow}>
                  <span className={s.galleryKind}>{item.kindLabel}</span>
                  <span className={s.gallerySpec}>{item.specBadge}</span>
                </div>
                <p className={s.galleryText}>{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {showFlagshipProducts && (
        <Section id="flagship-products">
          <SectionHeader
            id="flagship-products"
            eyebrow={mediaBundle.ui.productsEyebrow}
            title={mediaBundle.ui.productsTitle}
            lead={mediaBundle.ui.productsLead}
          />
          <div className={s.productGrid}>
            {FLAGSHIP_TOOL_PRODUCTS.map((fp) => (
              <article key={fp.sku} className={s.productCard}>
                <img
                  src={fp.imageSrc}
                  alt={`${fp.title[page.locale]} (${fp.specChip}) · bdimexport`}
                  width={fp.width}
                  height={fp.height}
                  className={s.productImg}
                  loading="lazy"
                  decoding="async"
                />
                <div className={s.productBody}>
                  <span className={s.productSku}>{fp.sku}</span>
                  <h3 className={s.productTitle}>{fp.title[page.locale]}</h3>
                  <p className={s.productSpecChip}>{fp.specChip}</p>
                  <p className={s.productSummary}>{fp.summary[page.locale]}</p>
                  <Link
                    href={findTargetHref(fp.rfqKey)}
                    className={s.productCta}
                    data-clarity-event={`metal_${page.locale}_sku_${fp.sku}`}
                  >
                    {mediaBundle.ui.quoteBtn}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      <Section id="technical-specs" tone="alt">
        <SectionHeader
          id="technical-specs"
          eyebrow={ui.specsEyebrow}
          title={ui.specsTitle}
          lead={ui.specsLead}
        />
        {page.specTables.map((tableKind) => {
          const meta = ui.tableLabels[tableKind];
          const rows = getSpecRows(tableKind);
          return (
            <div key={tableKind} style={{ marginBlockStart: "var(--s-6)" }}>
              <h3>{meta.title}</h3>
              <div className={s.tableWrap}>
                <table className={s.table}>
                  <thead>
                    <tr>
                      {meta.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, idx) => (
                      <tr key={`${tableKind}-${idx}`}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={cIdx === 0 ? s.highlightCell : undefined}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </Section>

      <Section id="decision-matrix">
        <SectionHeader
          id="decision-matrix"
          eyebrow={ui.decisionEyebrow}
          title={ui.decisionTitle}
        />
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                {ui.decisionHeaders.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ui.decisionRows.map((row, idx) => (
                <tr key={idx}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td className={s.highlightCell}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="calculator-section" tone="alt">
        <SectionHeader
          id="calculator-section"
          eyebrow={ui.calcEyebrow}
          title={ui.calcTitle}
          lead={ui.calcLead}
        />
        <MetalCalculators ui={ui} defaultTab={page.defaultCalcTab} />
      </Section>

      <Section id="rfq-section">
        <SectionHeader
          id="rfq-section"
          eyebrow={ui.rfqEyebrow}
          title={ui.rfqTitle}
          lead={ui.rfqLead}
        />
        <MetalRfqFunnel
          ui={ui}
          options={rfqOptions}
          defaultOption={page.defaultRfqOption}
          pagePath={page.fullPath}
        />
      </Section>

      <Section id="related-cluster" tone="alt">
        <SectionHeader
          id="related-cluster"
          eyebrow={ui.clusterEyebrow}
          title={ui.clusterTitle}
        />
        <div className={s.hubGrid}>
          {siblings.map((sb) => (
            <Link
              key={sb.key}
              href={sb.fullPath}
              className={s.hubCard}
              data-clarity-event={`metal_${page.locale}_cluster_${sb.key}`}
            >
              <span className={s.hubCardTitle}>{sb.cardTitle}</span>
              <span className={s.hubCardDesc}>{sb.cardDesc}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="faq">
        <SectionHeader
          id="faq"
          eyebrow={ui.faqEyebrow}
          title={ui.faqTitle}
        />
        <div className={s.faqList}>
          {page.faq.map((item, idx) => (
            <div key={idx} className={s.faqItem}>
              <h3 className={s.faqQ}>{item.q}</h3>
              <p className={s.faqA}>{item.a}</p>
            </div>
          ))}
        </div>
        <p className="chip" style={{ marginBlockStart: "var(--s-6)" }}>
          <ShieldCheck aria-hidden="true" className="chip-icon" />
          <span>
            {CORPORATE_ENTITIES[1].name} (D-U-N-S® #{US_DUNS_NUMBER} · SAP Ariba® {SAP_ARIBA_ID}) &amp; {CORPORATE_ENTITIES[0].name}
          </span>
        </p>
      </Section>
    </main>
  );
}

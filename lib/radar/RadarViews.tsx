// Ortak Sunucu Görünümü (Server Component) — 4 Dil Hub + 32 Dedike Araç Sayfası = 36 SEO/GEO Optimize Rota
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, Boxes, Database, FileCheck2, Flame, FlaskConical, Scale, ShieldCheck, Sprout } from "lucide-react";
import PageHeader from "@/lib/ui/PageHeader";
import { Section, SectionHeader } from "@/lib/ui/Section";
import CtaBand from "@/lib/ui/CtaBand";
import Button from "@/lib/ui/Button";
import { crossClusterAlternates, toMetadataAlternates } from "@/lib/hreflang";
import { ORG_ID, SITE_URL, SeoJsonLd, WEBSITE_ID, defaultOpenGraph, masterOrganizationNodes } from "@/lib/seo/schema";
import ps from "@/lib/seo/proposal.module.css";
import { RADAR_API_BASE } from "./api";
import {
  RADAR_HUB_COPY,
  RADAR_HUB_PATHS,
  RADAR_TOOLS,
  getToolBySlug,
  getToolPath,
} from "./catalog";
import { loadRegistrySummary, loadToolInitialData } from "./server-data";
import { ToolContainerAql, ToolSupplierRegistry } from "./tools/ToolsLogisticsAndKyc";
import { ToolChemicalCas, ToolEuCbam } from "./tools/ToolsChemAndCbam";
import { ToolFoodMrl, ToolTareksCe } from "./tools/ToolsFoodAndTareks";
import { ToolFtaTariff, ToolGtipAlerts } from "./tools/ToolsTariffAndAlerts";
import type { RadarLocale, RadarToolId } from "./types";
import s from "./radar.module.css";

const LOCALE_HOME: Record<RadarLocale, { href: string; label: string; crumbsLabel: string; inLang: string; ogLocale: string }> = {
  tr: { href: "/", label: "Ana Sayfa", crumbsLabel: "Sayfa yolu", inLang: "tr-TR", ogLocale: "tr_TR" },
  en: { href: "/en", label: "Home", crumbsLabel: "Breadcrumb", inLang: "en", ogLocale: "en_US" },
  de: { href: "/de", label: "Startseite", crumbsLabel: "Brotkrümelnavigation", inLang: "de-DE", ogLocale: "de_DE" },
  zh: { href: "/zh", label: "首页", crumbsLabel: "页面路径", inLang: "zh-CN", ogLocale: "zh_CN" },
};

function toolIcon(id: RadarToolId) {
  switch (id) {
    case "container-aql":
      return Boxes;
    case "supplier-registry":
      return ShieldCheck;
    case "chemical-cas":
      return FlaskConical;
    case "eu-cbam":
      return Flame;
    case "food-mrl":
      return Sprout;
    case "tareks-ce":
      return FileCheck2;
    case "fta-tariff":
      return Scale;
    case "gtip-alerts":
      return Bell;
  }
}

export function radarToolSlugs(locale: RadarLocale): { slug: string }[] {
  return RADAR_TOOLS.map((t) => ({ slug: t.locales[locale].slug }));
}

export function radarHubMetadata(locale: RadarLocale): Metadata {
  const hubPath = RADAR_HUB_PATHS[locale];
  const canonical = `${SITE_URL}${hubPath}`;
  const c = RADAR_HUB_COPY[locale];
  const cross = crossClusterAlternates(hubPath);
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDesc,
    alternates: cross ? { canonical, ...toMetadataAlternates(cross) } : { canonical },
    ...defaultOpenGraph({
      title: c.metaTitle,
      description: c.metaDesc,
      url: canonical,
      locale: LOCALE_HOME[locale].ogLocale,
    }),
  };
}

export function radarToolMetadata(locale: RadarLocale, slug: string): Metadata {
  const tool = getToolBySlug(locale, slug);
  if (!tool) return { robots: { index: false, follow: false } };
  const copy = tool.locales[locale];
  const routePath = `${RADAR_HUB_PATHS[locale]}/${copy.slug}`;
  const canonical = `${SITE_URL}${routePath}`;
  const cross = crossClusterAlternates(routePath);
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDesc,
    alternates: cross ? { canonical, ...toMetadataAlternates(cross) } : { canonical },
    ...defaultOpenGraph({
      title: copy.metaTitle,
      description: copy.metaDesc,
      url: canonical,
      locale: LOCALE_HOME[locale].ogLocale,
    }),
  };
}

export function RadarHubPage({ locale }: { locale: RadarLocale }) {
  const c = RADAR_HUB_COPY[locale];
  const home = LOCALE_HOME[locale];
  const hubPath = RADAR_HUB_PATHS[locale];
  const url = `${SITE_URL}${hubPath}`;
  const registry = loadRegistrySummary();

  const graph: object[] = [
    ...masterOrganizationNodes(),
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: c.h1,
      description: c.metaDesc,
      inLanguage: home.inLang,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#tools-list`,
      name: c.h1,
      numberOfItems: RADAR_TOOLS.length,
      itemListElement: RADAR_TOOLS.map((t, idx) => {
        const tc = t.locales[locale];
        return {
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "WebApplication",
            name: tc.shortTitle,
            url: `${SITE_URL}${hubPath}/${tc.slug}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "All",
            description: tc.metaDesc,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
        };
      }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: home.label, item: `${SITE_URL}${home.href === "/" ? "" : home.href}` },
        { "@type": "ListItem", position: 2, name: c.navLabel, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: c.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <main>
      <SeoJsonLd graph={graph} />
      <PageHeader
        crumbs={[{ label: home.label, href: home.href }, { label: c.navLabel }]}
        crumbsLabel={home.crumbsLabel}
        eyebrow={c.eyebrow}
        title={c.h1}
        lead={c.lead}
        meta={
          <span className="chip">
            <Database aria-hidden="true" className="chip-icon" />
            {c.liveBadge} · {registry.totalRecords} {c.recordsLabel}
          </span>
        }
        actions={
          <>
            <Button href={c.ctaPrimaryHref} variant="primary" size="lg" arrow>
              {c.ctaPrimaryLabel}
            </Button>
            <Button href={c.ctaSecondaryHref} variant="secondary" tone="brand" size="lg">
              {c.ctaSecondaryLabel}
            </Button>
          </>
        }
      />

      <Section id="radar-tools">
        <div className={`${s.hubGrid} ${locale === "zh" ? s.hubGrid3 : ""}`}>
          {RADAR_TOOLS.map((tool) => {
            const tc = tool.locales[locale];
            const Icon = toolIcon(tool.id);
            const href = `${hubPath}/${tc.slug}`;
            return (
              <article key={tool.id} className={s.toolCard}>
                <div className={s.toolCardTop}>
                  <span className={s.pill}>
                    <Icon aria-hidden="true" className={s.iconSm} />
                    <span>{tc.badge}</span>
                  </span>
                  <h2 className={s.toolCardTitle}>
                    <Link href={href}>{tc.shortTitle}</Link>
                  </h2>
                  <p className={s.toolCardDesc}>{tc.metaDesc}</p>
                </div>
                <div>
                  <div className={s.toolCardMeta}>
                    <span>{tc.authorityLabel}</span>
                    <strong>
                      {tool.recordCount} {c.recordsLabel}
                    </strong>
                  </div>
                  <div style={{ marginBlockStart: "var(--s-3)" }}>
                    <Link href={href} className={s.primaryBtn} data-clarity-event={`radar_hub_open_${tool.id}_${locale}`}>
                      <span>{c.openToolLabel}</span>
                      <ArrowRight aria-hidden="true" className={s.iconSm} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className={s.verdictOk} style={{ marginBlockStart: "var(--s-6)" }}>
          <strong>{c.extraCalcTitle}:</strong> {c.extraCalcDesc}{" "}
          <Link href={c.extraCalcHref}>
            <strong>{c.openToolLabel} →</strong>
          </Link>
        </div>
      </Section>

      <Section id="radar-faq" tone="alt">
        <SectionHeader id="radar-faq" title={c.faqTitle} />
        <div className={ps.faqStack}>
          {c.faq.map((f, idx) => (
            <details key={f.q} className={ps.faqDetails} open={idx === 0}>
              <summary className={ps.faqSummary}>{f.q}</summary>
              <p className={ps.faqBody}>{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand
        title={c.ctaTitle}
        lead={c.ctaLead}
        primary={{ label: c.ctaPrimaryLabel, href: c.ctaPrimaryHref }}
        secondary={{ label: c.ctaSecondaryLabel, href: c.ctaSecondaryHref }}
      />
    </main>
  );
}

export function RadarToolPage({ locale, slug }: { locale: RadarLocale; slug: string }) {
  const tool = getToolBySlug(locale, slug);
  const home = LOCALE_HOME[locale];
  const hubCopy = RADAR_HUB_COPY[locale];
  const hubPath = RADAR_HUB_PATHS[locale];

  if (!tool) {
    return (
      <main>
        <PageHeader
          crumbs={[{ label: home.label, href: home.href }, { label: hubCopy.navLabel, href: hubPath }]}
          crumbsLabel={home.crumbsLabel}
          title="404"
        />
      </main>
    );
  }

  const copy = tool.locales[locale];
  const url = `${SITE_URL}${hubPath}/${copy.slug}`;

  const graph: object[] = [
    ...masterOrganizationNodes(),
    {
      "@type": "WebApplication",
      "@id": `${url}#webapp`,
      name: copy.h1,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "All",
      inLanguage: home.inLang,
      description: copy.metaDesc,
      provider: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "Dataset",
      "@id": `${url}#dataset`,
      name: `${copy.shortTitle} — Verified Dataset (${tool.moduleCode})`,
      description: copy.geoCapsule,
      url,
      inLanguage: home.inLang,
      creator: { "@id": ORG_ID },
      distribution: {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${RADAR_API_BASE}/api/collections/${tool.collections[0]}/records`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: home.label, item: `${SITE_URL}${home.href === "/" ? "" : home.href}` },
        { "@type": "ListItem", position: 2, name: hubCopy.navLabel, item: `${SITE_URL}${hubPath}` },
        { "@type": "ListItem", position: 3, name: copy.shortTitle, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: copy.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const siblingTools = RADAR_TOOLS.filter((t) => t.id !== tool.id);

  function renderEngine() {
    switch (tool!.id) {
      case "container-aql":
        return <ToolContainerAql locale={locale} toolSlug={copy.slug} initial={loadToolInitialData("container-aql")} />;
      case "supplier-registry":
        return <ToolSupplierRegistry locale={locale} toolSlug={copy.slug} initial={loadToolInitialData("supplier-registry")} />;
      case "chemical-cas":
        return <ToolChemicalCas locale={locale} toolSlug={copy.slug} initial={loadToolInitialData("chemical-cas")} />;
      case "eu-cbam":
        return <ToolEuCbam locale={locale} toolSlug={copy.slug} initial={loadToolInitialData("eu-cbam")} />;
      case "food-mrl":
        return <ToolFoodMrl locale={locale} toolSlug={copy.slug} initial={loadToolInitialData("food-mrl")} />;
      case "tareks-ce":
        return <ToolTareksCe locale={locale} toolSlug={copy.slug} initial={loadToolInitialData("tareks-ce")} />;
      case "fta-tariff":
        return <ToolFtaTariff locale={locale} toolSlug={copy.slug} initial={loadToolInitialData("fta-tariff")} />;
      case "gtip-alerts":
        return <ToolGtipAlerts locale={locale} toolSlug={copy.slug} initial={loadToolInitialData("gtip-alerts")} />;
    }
  }

  return (
    <main>
      <SeoJsonLd graph={graph} />
      <PageHeader
        crumbs={[
          { label: home.label, href: home.href },
          { label: hubCopy.navLabel, href: hubPath },
          { label: copy.shortTitle },
        ]}
        crumbsLabel={home.crumbsLabel}
        eyebrow={`${copy.badge} · ${copy.authorityLabel}`}
        title={copy.h1}
        lead={copy.lead}
        actions={
          <>
            <Button href={copy.ctaServiceHref} variant="primary" size="lg" arrow>
              {copy.ctaServiceLabel}
            </Button>
            <Button href={hubPath} variant="secondary" tone="brand" size="lg">
              {hubCopy.navLabel} (8/8)
            </Button>
          </>
        }
      />

      <Section id="interactive-tool">{renderEngine()}</Section>

      <Section id="methodology" tone="alt">
        <div className={s.geoCapsule}>
          <h2 className={s.toolCardTitle} style={{ marginBlockEnd: "var(--s-2)" }}>
            {copy.shortTitle} — {copy.authorityLabel}
          </h2>
          <p style={{ margin: 0 }}>{copy.geoCapsule}</p>
          {copy.relatedLinks.length > 0 && (
            <p style={{ marginBlockStart: "var(--s-4)", marginBlockEnd: 0 }}>
              <strong>
                {locale === "tr"
                  ? "İlgili Saha Hizmetlerimiz & Rehberler:"
                  : locale === "de"
                    ? "Passende Leistungen & Ratgeber:"
                    : locale === "zh"
                      ? "相关本土服务与实操指南："
                      : "Related Field Services & Guides:"}
              </strong>{" "}
              {copy.relatedLinks.map((rl, idx) => (
                <span key={rl.href}>
                  {idx > 0 ? " · " : ""}
                  <Link href={rl.href}>{rl.label}</Link>
                </span>
              ))}
            </p>
          )}
        </div>
      </Section>

      <Section id="faq">
        <SectionHeader id="faq" title={hubCopy.faqTitle} />
        <div className={ps.faqStack}>
          {copy.faq.map((f, idx) => (
            <details key={f.q} className={ps.faqDetails} open={idx === 0}>
              <summary className={ps.faqSummary}>{f.q}</summary>
              <p className={ps.faqBody}>{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="other-tools" tone="alt">
        <SectionHeader
          id="other-tools"
          title={
            locale === "tr"
              ? "Diğer Canlı Dış Ticaret Radarı Araçları"
              : locale === "de"
                ? "Weitere Live-Außenhandels-Tools"
                : locale === "zh"
                  ? "其他外贸合规与计算工具"
                  : "Other Live Trade Intelligence Tools"
          }
        />
        <div className={`${s.hubGrid} ${s.hubGrid3}`}>
          {siblingTools.slice(0, 6).map((st) => {
            const stc = st.locales[locale];
            const Icon = toolIcon(st.id);
            return (
              <article key={st.id} className={s.toolCard}>
                <div className={s.toolCardTop}>
                  <span className={s.pill}>
                    <Icon aria-hidden="true" className={s.iconSm} />
                    <span>{stc.badge}</span>
                  </span>
                  <h3 className={s.toolCardTitle}>
                    <Link href={getToolPath(locale, st.id)}>{stc.shortTitle}</Link>
                  </h3>
                  <p className={s.toolCardDesc}>{stc.metaDesc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <CtaBand
        title={hubCopy.ctaTitle}
        lead={hubCopy.ctaLead}
        primary={{ label: copy.ctaServiceLabel, href: copy.ctaServiceHref }}
        secondary={{ label: hubCopy.ctaPrimaryLabel, href: hubCopy.ctaPrimaryHref }}
      />
    </main>
  );
}

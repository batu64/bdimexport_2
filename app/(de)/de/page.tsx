// /de Hub — OPUS_TASARIM D6: onaylı kalıp, "sakin-güven" (data-locale=de: ölçülü altın, yalnız primary CTA'da).
// Metin lib/messages/de.json (hero = design/hero-copy.md DE TASLAK; final dil pass'i FAZ 5.4). Rakamlar: SLA + doğrulanmış UN Comtrade.
// Leistungen kartları → /de/leistungen/{slug} (FAZ_5 5.4; DE_SERVICES sırası = EN SERVICES sırası).
import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, ClipboardCheck, Factory, FileSearch, FileText, PackageSearch, Receipt, Ship } from "lucide-react";
import dict from "@/lib/messages/de.json";
import { homeAlternates } from "@/lib/hreflang";
import { SeoJsonLd, SITE_URL, buildHubGraph, defaultOpenGraph } from "@/lib/seo/schema";
import Hero from "@/lib/ui/Hero";
import StatBand from "@/lib/ui/StatBand";
import { Section, SectionHeader } from "@/lib/ui/Section";
import Card from "@/lib/ui/Card";
import Button from "@/lib/ui/Button";
import Steps from "@/lib/ui/Steps";
import LoopVideo from "@/lib/ui/motion/LoopVideo";
import PartnerBand from "@/lib/ui/PartnerBand";
import CtaBand from "@/lib/ui/CtaBand";
import Reveal from "@/lib/ui/motion/Reveal";
import grid from "@/lib/ui/cardgrid.module.css";
import { industryCards } from "@/app/(en)/en/industries/_lib/industries";
import { quoteHref, whatsappHref } from "./_lib/chrome";
import { DE_SERVICES } from "./_lib/services";
import s from "./de.module.css";

const STEP_ICON = [FileSearch, PackageSearch, Factory, ClipboardCheck, Ship];
const TRUST_ICON = [Factory, FileText, Receipt];

// 5.8: canonical + ANA SAYFA tam karşılıklı hreflang (tr/en/de/zh + en-XX, x-default=tr); başlık/açıklama (de) layout'tan
export const metadata: Metadata = {
  alternates: homeAlternates("de"),
  ...defaultOpenGraph({
    title: "B2B-Beschaffung & Werkspruefung Tuerkei & China | Bdimexport",
    description: dict.home.hero.sub,
    url: `${SITE_URL}/de`,
    locale: "de_DE",
  }),
};

export default function DeHomePage() {
  const h = dict.home;
  const bn = industryCards().reduce((a, c) => a + c.bn, 0);
  const stats = [
    { value: 24, unit: h.stats.quote.unit, label: h.stats.quote.label },
    { value: 48, unit: h.stats.report.unit, label: h.stats.report.label },
    { value: Math.round(bn * 10) / 10, decimals: 1, unit: h.stats.exports.unit, label: h.stats.exports.label },
    { value: DE_SERVICES.length, label: h.stats.services.label },
  ];
  const hubGraph = buildHubGraph({
    url: `${SITE_URL}/de`,
    inLanguage: "de",
    name: dict.home.hero.h1,
    description: dict.home.hero.sub,
    services: DE_SERVICES.map((sv) => ({
      name: h.services.items[sv.key],
      url: `${SITE_URL}/de/leistungen/${sv.slug}`,
    })),
  });
  return (
    <main>
      <SeoJsonLd graph={hubGraph} />
      <Hero
        media={<LoopVideo name="hero-loop" desktopOnly />}
        eyebrow={h.hero.eyebrow}
        title={h.hero.h1}
        subtitle={h.hero.sub}
        primary={{ label: h.hero.ctaPrimary, href: quoteHref }}
        secondary={{ label: h.hero.ctaSecondary, href: "#leistungen" }}
        trust={h.hero.trust}
        trustLabel={h.stats.label}
      />
      <StatBand items={stats} label={h.stats.label} locale="de" />

      <Section id="leistungen">
        <Reveal><SectionHeader id="leistungen" eyebrow={h.services.eyebrow} title={h.services.title} lead={h.services.lead} /></Reveal>
        <ul role="list" className={grid.grid}>
          {DE_SERVICES.map((sv, i) => (
            <Reveal as="li" key={sv.slug} index={i % 3}>
              <Card title={h.services.items[sv.key]} href={`/de/leistungen/${sv.slug}`} icon={<sv.Icon />} more={h.services.more} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="vertrauen" tone="alt">
        <Reveal>
          <SectionHeader id="vertrauen" eyebrow={h.trust.eyebrow} title={h.trust.title} lead={h.trust.lead}
            action={<Button href="/de/vertrauen" variant="ghost">{h.trust.more}</Button>} />
        </Reveal>
        <ul role="list" className={s.trust}>
          {h.trust.items.map((t, i) => {
            const Icon = TRUST_ICON[i];
            return (
              <Reveal as="li" key={t.title} index={i} className={s.trustItem}>
                <Link href={i === 2 ? quoteHref : "/de/vertrauen"} className={s.trustLink}>
                  <span className={s.trustBadge}><BadgeCheck aria-hidden="true" className={s.badgeIcon} /></span>
                  <Icon aria-hidden="true" className={s.trustIcon} />
                  <h3 className={s.trustTitle}>{t.title}</h3>
                  <p className={s.trustText}>{t.text}</p>
                  <span className={s.trustMore}>{i === 2 ? h.hero.ctaPrimary : h.trust.more} →</span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <Section id="ablauf">
        <Reveal><SectionHeader id="ablauf" eyebrow={h.process.eyebrow} title={h.process.title} align="center" /></Reveal>
        <Steps steps={h.process.steps} icons={STEP_ICON} media={<LoopVideo name="process-flow" lazy />} />
      </Section>

      <Section id="tools" tone="alt">
        <Reveal>
          <SectionHeader
            id="tools"
            eyebrow="Live-Außenhandelsdatenbanken"
            title="Kostenlose Zoll-, CBAM- und Qualitätskontroll-Rechner"
            lead="Prüfen Sie vor Ihrer Bestellung EU-CBAM-Kosten, A.TR-Zollvorteile, ISO-2859-1-Stichproben und chinesische USCC-/IBAN-Daten."
            action={<Button href="/de/tools" variant="ghost">Alle 8 Tools öffnen</Button>}
          />
        </Reveal>
        <ul role="list" className={grid.grid}>
          {[
            { title: "EU-CBAM CO2-Rechner (2026–2034)", href: "/de/tools/eu-cbam-co2-grenzausgleich-rechner", desc: "50-Tonnen-De-minimis-Prüfung & Türkei-EAF vs. China-Standardwerte.", Icon: Factory },
            { title: "A.TR-Zollvorteil & Tarif-Radar", href: "/de/tools/freihandelsabkommen-atr-zoll-radar", desc: "Live EU-TARIC-Zölle: 0 % Zollunion Türkei vs. China-Drittlandszoll.", Icon: Receipt },
            { title: "Container-CBM & ISO-2859-1-AQL", href: "/de/tools/container-cbm-und-aql-rechner", desc: "Europaletten-Auslastung & offizielle AQL-Annahme-/Rückweisungszahlen.", Icon: ClipboardCheck },
          ].map((tl, i) => (
            <Reveal as="li" key={tl.href} index={i}>
              <Card title={tl.title} href={tl.href} description={tl.desc} icon={<tl.Icon />} more="Tool starten" />
            </Reveal>
          ))}
        </ul>
      </Section>

      <PartnerBand id="partner" badge={h.partners.badge} title={h.partners.title} empty={h.partners.empty} />
      <CtaBand
        title={h.cta.title}
        lead={h.cta.lead}
        primary={{ label: h.hero.ctaPrimary, href: quoteHref }}
        secondary={{ label: dict.anfrage.whatsappCta, href: whatsappHref }}
      />
    </main>
  );
}

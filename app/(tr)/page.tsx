// TR ana sayfa — Bdimexport v3.0: Çift Yönlü İthalat/İhracat + Ticari İstihbarat + Remotion Video + İnteraktif Stage.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardCheck, Factory, FileSearch, Globe2, Handshake, Landmark, Package, PackageSearch, Rocket, Ship } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { homeAlternates } from "@/lib/hreflang";
import { SeoJsonLd, SITE_URL, buildHubGraph, defaultOpenGraph } from "@/lib/seo/schema";
import dict from "@/lib/messages/tr.json";
import Hero from "@/lib/ui/Hero";
import ProcessTracker from "@/lib/ui/ProcessTracker";
import StatBand from "@/lib/ui/StatBand";
import { Section, SectionHeader } from "@/lib/ui/Section";
import Card from "@/lib/ui/Card";
import Button from "@/lib/ui/Button";
import CtaBand from "@/lib/ui/CtaBand";
import Steps from "@/lib/ui/Steps";
import LoopVideo from "@/lib/ui/motion/LoopVideo";
import PartnerBand from "@/lib/ui/PartnerBand";
import Reveal from "@/lib/ui/motion/Reveal";
import TradeIntelligenceStage, { type StageTab } from "@/lib/ui/motion/TradeIntelligenceStage";
import { listSlugs, readDoc } from "./_lib/content";
import { quoteHref, services } from "./_lib/chrome";
import { GUIDE_ICON, SERVICE_ICON } from "./_lib/icons";
import { APPLY_PATH as APPLY, INTELLIGENCE_PATH } from "./_lib/links";
import s from "./home.module.css";

const TR_HOME_TITLE = "İthalat, İhracat & Ticari İstihbarat | Bdimexport";
const TR_HOME_DESC =
  "Çin'den ithalatta tedarik, konteyner yükleme denetimi, gümrük; ihracatta yurt dışı pazarlama sistemi kurulumu, pazar araştırması ve ticari istihbarat.";

export const metadata: Metadata = {
  title: { absolute: TR_HOME_TITLE },
  description: TR_HOME_DESC,
  alternates: homeAlternates(""),
  ...defaultOpenGraph({ title: TR_HOME_TITLE, description: TR_HOME_DESC, url: SITE_URL, locale: "tr_TR" }),
};

const STEP_ICON: LucideIcon[] = [FileSearch, PackageSearch, Factory, ClipboardCheck, Ship, Landmark];

export default function TrHomePage() {
  const h = dict.home;
  const imports = services("ithalat");
  const exports = services("ihracat");
  const guides = listSlugs("rehber").flatMap((slug) => {
    const d = readDoc("rehber", slug);
    return d ? [{ slug, title: d.title, desc: d.desc ?? "" }] : [];
  });
  const counts: Record<string, number> = { importServices: imports.length, guides: guides.length };
  const stats = h.stats.items.map((it) => ({
    value: typeof it.value === "number" ? it.value : (counts[it.key ?? ""] ?? 0),
    unit: it.unit,
    label: it.label,
  }));
  const stageTabs = h.stage.tabs as [StageTab, StageTab, StageTab];

  const hubGraph = buildHubGraph({
    url: SITE_URL,
    inLanguage: "tr-TR",
    name: TR_HOME_TITLE,
    description: TR_HOME_DESC,
    services: [...imports, ...exports].map((sv) => ({
      name: sv.title,
      url: `${SITE_URL}${sv.href}`,
      description: sv.desc,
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
        secondary={{ label: h.hero.ctaSecondary, href: APPLY }}
        trust={h.hero.trust}
        trustLabel={h.stats.label}
        visual={
          <ProcessTracker
            title={h.hero.visual.title}
            caption={h.hero.visual.caption}
            route={h.hero.visual.route}
            steps={h.hero.visual.steps}
            labels={{ done: h.hero.visual.done, active: h.hero.visual.active, next: h.hero.visual.next }}
            doneCount={2}
            badge={h.hero.visual.badge}
          />
        }
      />

      <StatBand items={stats} label={h.stats.label} locale="tr" />

      {/* ── Remotion Fizikli 3 Katmanlı İnteraktif Operasyon Vitrini */}
      <Section id="yetenekler" tone="alt">
        <Reveal>
          <SectionHeader
            id="yetenekler"
            eyebrow={h.stage.eyebrow}
            title={h.stage.title}
            lead={h.stage.lead}
            align="center"
            action={<Button href={INTELLIGENCE_PATH} variant="ghost">{dict.content.intelligence}</Button>}
          />
        </Reveal>
        <TradeIntelligenceStage tabs={stageTabs} />
      </Section>

      {/* ── Hizmetler: iki yön (İthalat/Denetim & İhracat/Pazarlama/İstihbarat) */}
      <Section id="hizmetler">
        <Reveal><SectionHeader id="hizmetler" eyebrow={h.services.eyebrow} title={h.services.title} lead={h.services.lead} /></Reveal>
        <div className={s.split}>
          {[
            { key: "import", t: h.services.import, intro: dict.indexes.ithalat.intro, items: imports, href: "/ithalat", Icon: Globe2 },
            { key: "export", t: h.services.export, intro: dict.indexes.ihracat.intro, items: exports, href: "/ihracat", Icon: Rocket },
          ].map((p, i) => (
            <Reveal key={p.key} index={i} className={s.panelWrap}>
              <article className={s.panel} data-kind={p.key}>
                <div className={s.panelHead}>
                  <span className={s.panelIcon} aria-hidden="true"><p.Icon /></span>
                  <h3 className={s.panelTitle}><Link href={p.href}>{p.t.title}</Link></h3>
                  <p className={s.panelIntro}>{p.intro.replace(/:$/, ".")}</p>
                </div>
                <ul role="list" className={s.serviceList}>
                  {p.items.map((it) => {
                    const Icon = SERVICE_ICON[it.slug] ?? ArrowRight;
                    return (
                      <li key={it.slug}>
                        <Link href={it.href} className={s.serviceRow}>
                          <Icon aria-hidden="true" className={s.rowIcon} />
                          <span className={s.rowText}>
                            <span className={s.rowTitle}>{it.title}</span>
                            <span className={s.rowDesc}>{it.desc}</span>
                          </span>
                          <ArrowRight aria-hidden="true" className={s.rowArrow} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Button href={p.href} variant="ghost">{p.t.more}</Button>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── Süreç: 5 adım + Remotion process-flow */}
      <Section id="surec" tone="alt">
        <Reveal><SectionHeader id="surec" eyebrow={h.process.eyebrow} title={h.process.title} align="center" /></Reveal>
        <Steps steps={h.process.steps} icons={STEP_ICON} media={<LoopVideo name="process-flow" lazy />} />
      </Section>

      {/* ── İhracat Hızlandırma Programı (flywheel) */}
      <Section id="program" tone="brand" className={s.program}>
        <div className={s.programGrid}>
          <Reveal className={s.programCopy}>
            <SectionHeader id="program" eyebrow={h.program.eyebrow} title={h.program.title} lead={h.program.lead} />
            <Button href="/ihracat/program-tanitim" variant="secondary" tone="brand" arrow>{h.program.more}</Button>
          </Reveal>
          <div className={s.flywheel}>
            <span className={s.flyLine} aria-hidden="true" />
            <ol className={s.flyList}>
            {h.program.steps.map((st, i) => {
              const Icon = [Handshake, BadgeCheck, Globe2][i];
              return (
                <Reveal as="li" key={st.title} index={i} className={s.flyStep}>
                  <span className={s.flyIcon} aria-hidden="true"><Icon /></span>
                  <div>
                    <h3 className={s.flyTitle}>{st.title}</h3>
                    <p className={s.flyText}>{st.text}</p>
                  </div>
                </Reveal>
              );
            })}
            </ol>
          </div>
        </div>
      </Section>

      {/* ── Rehberler */}
      <Section id="rehberler">
        <Reveal>
          <SectionHeader
            id="rehberler"
            eyebrow={h.guides.eyebrow}
            title={h.guides.title}
            lead={h.guides.lead}
            action={<Button href="/ithalat/rehberler" variant="ghost">{h.guides.more}</Button>}
          />
        </Reveal>
        <ul role="list" className={s.cards}>
          {guides.map((g, i) => {
            const Icon = GUIDE_ICON[g.slug] ?? Package;
            return (
              <Reveal as="li" key={g.slug} index={i % 3}>
                <Card title={g.title} href={`/ithalat/rehberler/${g.slug}`} description={g.desc} icon={<Icon />} more={h.guides.read} />
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* ── Canlı Dış Ticaret Radarı (8 Doğrulanmış Veritabanı Aracı) */}
      <Section id="ticaret-radari" tone="alt">
        <Reveal>
          <SectionHeader
            id="ticaret-radari"
            eyebrow="Canlı Mevzuat & Mühendislik Veri Havuzu"
            title="Ücretsiz Dış Ticaret Radarı ve Hesaplama Araçları"
            lead="Sipariş vermeden önce resmi hükümet veritabanlarıyla (AB TARIC, DG SANTE, ECHA, ISO ve T.C. ÜGD Tebliğleri) doğrulanmış 8 canlı aracımızı kullanın."
            action={<Button href="/araclar" variant="ghost">Tüm 8 Aracı Aç</Button>}
          />
        </Reveal>
        <ul role="list" className={s.cards}>
          {[
            { title: "TAREKS, CE & Çince Belge Sihirbazı", href: "/araclar/tareks-ugd-ce-belge-sihirbazi", desc: "GTİP'e göre ÜGD tebliği, TSE/BTK denetimi ve Çin fabrikası için tek tıkla Çince kontrol listesi.", Icon: FileSearch },
            { title: "Çin USCC Sicil & IBAN Doğrulama", href: "/araclar/tedarikci-sicil-uscc-vkn-iban-dogrulama", desc: "18 haneli Çin USCC Mod-31, VKN Mod-10 ve Proforma fatura IBAN ülke uyumsuzluk testi.", Icon: BadgeCheck },
            { title: "Konteyner CBM & ISO 2859-1 AQL", href: "/araclar/konteyner-cbm-ve-aql-hesaplama", desc: "20GP/40HQ/Mega TIR pratik doluluk hesabı ve resmi AQL numune Kabul/Red (Ac/Re) tablosu.", Icon: ClipboardCheck },
            { title: "AB CBAM Karbon Maliyeti (2026–2034)", href: "/araclar/ab-cbam-karbon-vergisi-hesaplama", desc: "48 CN kodunda 50 ton muafiyeti ve Türkiye EAF vs Çin/varsayılan karbon vergisi simülasyonu.", Icon: Factory },
            { title: "AB Pestisit MRL & RASFF Radarı", href: "/araclar/gida-pestisit-mrl-rasff-fda-radari", desc: "16 Türk ihraç ürününde 320 canlı DG SANTE pestisit MRL limiti ve LOQ sıfır tolerans testi.", Icon: PackageSearch },
            { title: "STA Menşe & Tarife Arbitraj Radarı", href: "/araclar/sta-mense-ve-gumruk-tarife-radari", desc: "Canlı AB TARIC, UK ve ABD USITC verileriyle Çin vs Türkiye gümrük vergisi avantajı.", Icon: Landmark },
          ].map((tool, i) => (
            <Reveal as="li" key={tool.href} index={i % 3}>
              <Card title={tool.title} href={tool.href} description={tool.desc} icon={<tool.Icon />} more="Aracı Aç" />
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ── Onaylı Türk İş Ortakları */}
      <PartnerBand id="ortaklar" badge={h.partners.badge} title={h.partners.title} empty={h.partners.empty} />

      {/* ── Kapanış CTA */}
      <CtaBand
        title={h.cta.title}
        lead={h.cta.lead}
        primary={{ label: h.hero.ctaPrimary, href: quoteHref }}
        secondary={{ label: h.hero.ctaSecondary, href: APPLY }}
      />
    </main>
  );
}

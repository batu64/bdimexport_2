"use client";
// Modül 07 (STA Menşe A.TR / EUR.1 & Çin-Türkiye Canlı Tarife Arbitrajı) & Modül 08 (GTİP Resmi Gazete / EUR-Lex / UK / US Alarm Motoru)
import { useEffect, useId, useMemo, useState } from "react";
import { AlertTriangle, Bell, ExternalLink, Landmark, Scale } from "lucide-react";
import { fetchRadarCollection } from "../api";
import RadarSubscribeCard from "../RadarSubscribeCard";
import type {
  CorridorTariffBenchmark,
  GazetteMonitorSource,
  RadarLocale,
  RadarToolDataMap,
  RegulatoryAlert,
  TradeAgreement,
} from "../types";
import s from "../radar.module.css";

function t4<T>(locale: RadarLocale, tr: T, en: T, de: T, zh: T): T {
  if (locale === "tr") return tr;
  if (locale === "de") return de;
  if (locale === "zh") return zh;
  return en;
}

// ============================================================================
// TOOL 07: STA / MENŞE & ÇİN-TÜRKİYE GÜMRÜK TARİFE ARBİTRAJ RADARI
// ============================================================================
export function ToolFtaTariff({
  locale,
  toolSlug,
  initial,
}: {
  locale: RadarLocale;
  toolSlug: string;
  initial: RadarToolDataMap["fta-tariff"];
}) {
  const uid = useId();
  const [agreements, setAgreements] = useState<TradeAgreement[]>(initial.agreements);
  const [benchmarks, setBenchmarks] = useState<CorridorTariffBenchmark[]>(initial.benchmarks);
  const [liveSynced, setLiveSynced] = useState(false);

  const [tab, setTab] = useState<"arbitrage" | "fta">("arbitrage");
  const [selectedBench, setSelectedBench] = useState(initial.benchmarks[0]?.benchmark_key ?? "knitted_cotton_tshirt");
  const [destMarket, setDestMarket] = useState<"EU" | "UK" | "US">("EU");
  const [poValueUsd, setPoValueUsd] = useState(100000);
  const [ftaSearch, setFtaSearch] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchRadarCollection<TradeAgreement>("trade_agreements", { perPage: 50 }),
      fetchRadarCollection<CorridorTariffBenchmark>("corridor_tariff_benchmarks", { perPage: 50 }),
    ]).then(([ag, bm]) => {
      if (!active) return;
      if (ag && ag.length > 0) setAgreements(ag);
      if (bm && bm.length > 0) setBenchmarks(bm);
      if (ag || bm) setLiveSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const arbCalc = useMemo(() => {
    const b = benchmarks.find((x) => x.benchmark_key === selectedBench) ?? benchmarks[0];
    if (!b) return null;
    const val = Math.max(1000, poValueUsd);
    let cnPct = b.eu_mfn_cn_duty_pct;
    let trPct = b.eu_tr_duty_pct;
    let cnDisplay = b.eu_mfn_cn_duty_display;
    let trDisplay = b.eu_tr_duty_display;
    let docRequired = b.eu_required_doc;
    let adWarning = b.eu_cn_has_antidumping;

    if (destMarket === "UK") {
      cnPct = b.uk_mfn_cn_duty_pct;
      trPct = b.uk_tr_fta_duty_pct;
      cnDisplay = b.uk_mfn_cn_duty_display;
      trDisplay = b.uk_tr_fta_duty_display;
      docRequired = b.uk_required_doc;
      adWarning = false;
    } else if (destMarket === "US") {
      cnPct = b.us_cn_effective_duty_pct;
      trPct = b.us_mfn_tr_duty_pct;
      cnDisplay = `${b.us_mfn_tr_duty_display} + Sec.301 %${b.us_cn_sec301_surcharge_pct} (=${b.us_cn_effective_duty_pct.toFixed(1)}%)`;
      trDisplay = `${b.us_mfn_tr_duty_display} (MFN)`;
      docRequired = "Certificate of Origin (Substantial Transformation TR)";
      adWarning = false;
    }

    const cnDutyUsd = (val * cnPct) / 100;
    const trDutyUsd = (val * trPct) / 100;
    const netSavingsUsd = cnDutyUsd - trDutyUsd;

    return {
      b,
      cnPct,
      trPct,
      cnDisplay,
      trDisplay,
      cnDutyUsd,
      trDutyUsd,
      netSavingsUsd,
      docRequired,
      adWarning,
    };
  }, [benchmarks, selectedBench, destMarket, poValueUsd]);

  const filteredFtas = useMemo(() => {
    const q = ftaSearch.trim().toLowerCase();
    if (!q) return agreements;
    return agreements.filter(
      (a) =>
        a.partner_region.toLowerCase().includes(q) ||
        a.proof_document.toLowerCase().includes(q) ||
        (a.iso_countries || []).some((iso) => iso.toLowerCase().includes(q)),
    );
  }, [agreements, ftaSearch]);

  return (
    <div className={s.shell}>
      <div className={s.statusBar}>
        <span>
          <span className={s.statusDot} />
          <strong>
            {liveSynced
              ? t4(locale, "Canlı AB TARIC, UK Tariff & USITC Verisi Aktif", "Live EU TARIC, UK Tariff & USITC Active", "Live-TARIC-, UK- & US-Zolldaten aktiv", "实时欧美英官方关税库已连接")
              : t4(locale, "Doğrulanmış Tarife & STA Verisi Hazır", "Verified Tariff & FTA Data Ready", "Geprüfte Zolltarifdaten bereit", "官方关税与自贸协定数据已就绪")}
          </strong>{" "}
          · {benchmarks.length} {t4(locale, "10 Hane GTİP", "10-Digit HS", "10-stellige KN", "项10位HS商品")} · {agreements.length} STA/FTA
        </span>
        <span className={s.statusMeta}>EU XI API · UK API · USITC</span>
      </div>

      <div className={s.tabs} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "arbitrage"}
          className={`${s.tabBtn} ${tab === "arbitrage" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("arbitrage")}
        >
          <Scale aria-hidden="true" className={s.iconSm} />
          <span>{t4(locale, "1. Çin vs Türkiye Gümrük Vergisi Arbitrajı", "1. China vs. Türkiye Duty Arbitrage", "1. Zollvergleich Türkei vs. China", "1. 中国直发 vs 土耳其制造关税差额")}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "fta"}
          className={`${s.tabBtn} ${tab === "fta" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("fta")}
        >
          <Landmark aria-hidden="true" className={s.iconSm} />
          <span>{t4(locale, "2. Türkiye STA & Menşe Belgesi Matrisi", "2. Türkiye FTA & Origin Proof Matrix", "2. Freihandels- & Ursprungsmatrix", "2. 土耳其全球自贸协定与原产地规则")}</span>
        </button>
      </div>

      {tab === "arbitrage" ? (
        <>
          <div className={s.formGrid}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-prod`}>
                {t4(locale, "10 Haneli GTİP / Ürün Grubu", "10-Digit HS Commodity", "10-stellige Warengruppe", "10位HS海关编码与商品")}
              </label>
              <select id={`${uid}-prod`} className={s.select} value={selectedBench} onChange={(e) => setSelectedBench(e.target.value)}>
                {benchmarks.map((b) => (
                  <option key={b.benchmark_key} value={b.benchmark_key}>
                    {b.commodity_code_10} — {locale === "tr" ? b.name_tr : b.name_en}
                  </option>
                ))}
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-dest`}>
                {t4(locale, "Hedef İthalatçı Pazar", "Destination Market", "Zielmarkt", "目标进口市场")}
              </label>
              <select id={`${uid}-dest`} className={s.select} value={destMarket} onChange={(e) => setDestMarket(e.target.value as "EU" | "UK" | "US")}>
                <option value="EU">🇪🇺 European Union (EU TARIC + A.TR)</option>
                <option value="UK">🇬🇧 United Kingdom (UK Global Tariff + UK-TR FTA)</option>
                <option value="US">🇺🇸 United States (USITC HTS + Section 301)</option>
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-val`}>
                {t4(locale, "Sipariş / CIF Fatura Tutarı (USD)", "Shipment Value (USD)", "Warenwert (USD)", "订单货值 (USD)")}
              </label>
              <input id={`${uid}-val`} type="number" min={1000} step={5000} className={s.input} value={poValueUsd} onChange={(e) => setPoValueUsd(Number(e.target.value))} />
            </div>
          </div>

          {arbCalc && (
            <>
              <div className={`${s.kpiGrid} ${s.kpiGrid4}`}>
                <div className={s.kpiCard}>
                  <span className={s.kpiLabel}>{t4(locale, "Çin Menşeli Vergi", "China Origin Duty", "Zoll ab China", "中国原产关税")} ({destMarket})</span>
                  <span className={s.kpiValue}>${Math.round(arbCalc.cnDutyUsd).toLocaleString()}</span>
                  <span className={s.kpiSub}>{arbCalc.cnDisplay}</span>
                </div>
                <div className={s.kpiCard}>
                  <span className={s.kpiLabel}>{t4(locale, "Türkiye Menşeli Vergi", "Türkiye Origin Duty", "Zoll ab Türkei", "土耳其出口关税")} ({destMarket})</span>
                  <span className={s.kpiValue}>${Math.round(arbCalc.trDutyUsd).toLocaleString()}</span>
                  <span className={s.kpiSub}>{arbCalc.trDisplay}</span>
                </div>
                <div className={s.kpiCard}>
                  <span className={s.kpiLabel}>{t4(locale, "Net Vergi Avantajı (TR)", "Net Tariff Savings (TR)", "Zollersparnis (TR)", "土耳其供应链节省关税")}</span>
                  <span className={s.kpiValue}>${Math.round(arbCalc.netSavingsUsd).toLocaleString()}</span>
                  <span className={s.kpiSub}>
                    {(arbCalc.cnPct - arbCalc.trPct).toFixed(1)} {t4(locale, "puan avantaj", "pts lower duty", "Prozentpunkte Vorteil", "个百分点税差")}
                  </span>
                </div>
                <div className={s.kpiCard}>
                  <span className={s.kpiLabel}>{t4(locale, "Zorunlu Gümrük Belgesi", "Required Proof Document", "Erforderliches Dokument", "必备清关单证")}</span>
                  <span className={s.kpiValue} style={{ fontSize: "var(--fs-sm)" }}>{arbCalc.docRequired}</span>
                  <span className={s.kpiSub}>US HTS: {arbCalc.b.us_hts_code}</span>
                </div>
              </div>

              {(arbCalc.b.eu_cn_has_antidumping || arbCalc.b.eu_tr_has_antidumping) && destMarket === "EU" && (
                <div className={s.verdictDanger}>
                  <strong>
                    <AlertTriangle aria-hidden="true" className={s.iconSm} />{" "}
                    {t4(locale, "AB TARIC Anti-Damping Uyarısı:", "EU TARIC Anti-Dumping Flag:", "EU-Antidumping-Hinweis:", "欧盟TARIC反倾销税预警：")}
                  </strong>{" "}
                  {arbCalc.b.arbitrage_summary_tr}
                </div>
              )}

              <div className={s.verdictOk}>
                <strong>{arbCalc.b.commodity_code_10}:</strong> {arbCalc.b.arbitrage_summary_tr}
              </div>
            </>
          )}
        </>
      ) : (
        <>
          <div className={s.field}>
            <label className={s.label} htmlFor={`${uid}-fta`}>
              {t4(locale, "Ülke Kodu (DE, GB, AE, KR, CH, EG...) veya Belge Ara", "Search Partner Country ISO or Proof Document", "Land oder Nachweisdokument suchen", "搜索贸易协定国家代码或原产地单证")}
            </label>
            <input
              id={`${uid}-fta`}
              type="text"
              className={s.input}
              placeholder="EU, GB, AE, KR, EFTA, EUR.1, A.TR..."
              value={ftaSearch}
              onChange={(e) => setFtaSearch(e.target.value)}
            />
          </div>
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>{t4(locale, "Anlaşma / Bölge", "Agreement / Partner", "Abkommen / Partner", "贸易协定 / 伙伴")}</th>
                  <th>{t4(locale, "Sanayi Vergisi", "Industrial Duty", "Industriezoll", "工业品关税")}</th>
                  <th>{t4(locale, "Zorunlu Belge", "Proof Document", "Präferenznachweis", "法定原产地单证")}</th>
                  <th>{t4(locale, "Kümülasyon & Menşe Kuralı", "Cumulation & Origin Rule", "Kumulierung & Regel", "累积规则与实操要点")}</th>
                </tr>
              </thead>
              <tbody>
                {filteredFtas.map((ag) => (
                  <tr key={ag.agreement_code}>
                    <td>
                      <strong>{ag.partner_region}</strong>
                      <div className={s.hint}>{(ag.iso_countries || []).join(", ")}</div>
                    </td>
                    <td><span className={s.codeBadge}>%{ag.industrial_duty_pct}</span></td>
                    <td><strong>{ag.proof_document}</strong></td>
                    <td>
                      {ag.origin_rule_summary_tr}
                      <div className={s.hint}>{ag.exporter_tip_tr}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <RadarSubscribeCard
        locale={locale}
        toolSlug={toolSlug}
        defaultWatchedCode={arbCalc ? `${arbCalc.b.commodity_code_10}-${destMarket}` : "FTA-RADAR"}
        contextSummary={`Tariff Arbitrage (${destMarket}): HS ${arbCalc?.b.commodity_code_10}, PO $${poValueUsd.toLocaleString()} -> CN $${Math.round(arbCalc?.cnDutyUsd ?? 0)} vs TR $${Math.round(arbCalc?.trDutyUsd ?? 0)}`}
      />
    </div>
  );
}

// ============================================================================
// TOOL 08: GTİP RESMİ GAZETE / EUR-LEX / UK / US DEĞİŞİKLİK ALARMI
// ============================================================================
export function ToolGtipAlerts({
  locale,
  toolSlug,
  initial,
}: {
  locale: RadarLocale;
  toolSlug: string;
  initial: RadarToolDataMap["gtip-alerts"];
}) {
  const uid = useId();
  const [sources, setSources] = useState<GazetteMonitorSource[]>(initial.sources);
  const [alerts, setAlerts] = useState<RegulatoryAlert[]>(initial.alerts);
  const [liveSynced, setLiveSynced] = useState(false);

  const [hsQuery, setHsQuery] = useState("");
  const [jurFilter, setJurFilter] = useState("ALL");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchRadarCollection<GazetteMonitorSource>("gazette_monitor_sources", { perPage: 20 }),
      fetchRadarCollection<RegulatoryAlert>("regulatory_alerts", { perPage: 100, sort: "-published_date" }),
    ]).then(([src, al]) => {
      if (!active) return;
      if (src && src.length > 0) setSources(src);
      if (al && al.length > 0) setAlerts(al);
      if (src || al) setLiveSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = hsQuery.trim().toLowerCase();
    return alerts.filter((a) => {
      if (jurFilter !== "ALL" && a.jurisdiction !== jurFilter) return false;
      if (!q) return true;
      return (
        a.title_tr.toLowerCase().includes(q) ||
        a.summary_tr.toLowerCase().includes(q) ||
        a.measure_type.toLowerCase().includes(q) ||
        (a.affected_hs_codes || []).some((hs) => hs.toLowerCase().includes(q))
      );
    });
  }, [alerts, hsQuery, jurFilter]);

  return (
    <div className={s.shell}>
      <div className={s.statusBar}>
        <span>
          <span className={s.statusDot} />
          <strong>
            {liveSynced
              ? t4(locale, "Canlı Resmi Gazete & Küresel Mevzuat Akışı Aktif", "Live Official Gazette & Trade Remedy Stream Active", "Live-Amtsblatt-Feed aktiv", "实时官方公报预警流已同步")
              : t4(locale, "Onaylı Mevzuat Kararları Hazır", "Approved Regulatory Notices Ready", "Geprüfte Bekanntmachungen bereit", "已审核官方公报记录就绪")}
          </strong>{" "}
          · {sources.length} {t4(locale, "Resmi Bülten", "Official Feeds", "Amtsblätter", "官方公报源")} · {alerts.length} {t4(locale, "Onaylı Karar", "Verified Alerts", "Meldungen", "条生效决议")}
        </span>
        <span className={s.statusMeta}>Admin Gate: approval_status = approved</span>
      </div>

      <div className={s.formGrid2}>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-hs`}>
            <Bell aria-hidden="true" className={s.iconSm} />{" "}
            {t4(locale, "GTİP / HS Kodu veya Anahtar Kelime", "Filter by HS Prefix or Keyword", "HS-Code oder Stichwort", "按HS海关编码或关键词检索")}
          </label>
          <input
            id={`${uid}-hs`}
            type="text"
            className={s.input}
            placeholder="7208, 6907, 8541, Gözetim, İGV, Anti-Damping, CBAM..."
            value={hsQuery}
            onChange={(e) => setHsQuery(e.target.value)}
          />
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-jur`}>
            {t4(locale, "Resmi Mevzuat Bölgesi", "Jurisdiction", "Rechtsraum", "目标海关法域")}
          </label>
          <select id={`${uid}-jur`} className={s.select} value={jurFilter} onChange={(e) => setJurFilter(e.target.value)}>
            <option value="ALL">{t4(locale, "Tümü (TR + EU + UK + US)", "All Jurisdictions (TR + EU + UK + US)", "Alle (EU + TR + UK + US)", "全部法域 (TR + EU + UK + US)")}</option>
            <option value="TR">🇹🇷 Türkiye (Resmi Gazete — İGV / Gözetim / AD)</option>
            <option value="EU">🇪🇺 European Union (EUR-Lex — TARIC / AD / CBAM)</option>
            <option value="UK">🇬🇧 United Kingdom (HMRC Trade Tariff Notices)</option>
            <option value="US">🇺🇸 United States (Federal Register — USTR / ITC)</option>
          </select>
        </div>
      </div>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>{t4(locale, "Tarih / Bölge", "Date / Jur.", "Datum / Raum", "发布日期/法域")}</th>
              <th>{t4(locale, "Tedbir Türü & Önem", "Measure & Impact", "Maßnahme", "措施类型与级别")}</th>
              <th>{t4(locale, "Etkilenen GTİP / Menşe", "Affected HS / Origin", "Betroffene HS", "涉及HS编码/原产地")}</th>
              <th>{t4(locale, "Karar Özeti & Resmi Kaynak", "Decision Summary & Official Link", "Zusammenfassung & Quelle", "官方公报摘要与原文链接")}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((al) => (
              <tr key={al.alert_code}>
                <td>
                  <strong>{al.published_date}</strong>
                  <div><span className={s.codeBadge}>{al.jurisdiction}</span></div>
                </td>
                <td>
                  <span className={`${s.pill} ${al.impact_level === "critical" || al.impact_level === "high" ? s.pillHigh : ""}`}>
                    {al.measure_type} · {al.impact_level.toUpperCase()}
                  </span>
                </td>
                <td>
                  <div><strong>{(al.affected_hs_codes || []).join(", ")}</strong></div>
                  <div className={s.hint}>Origin: {(al.affected_origins || []).join(", ")}</div>
                </td>
                <td>
                  <strong>{al.title_tr}</strong>
                  <p style={{ marginBlock: "var(--s-1)" }}>{al.summary_tr}</p>
                  <a href={al.official_url} target="_blank" rel="noopener noreferrer">
                    {t4(locale, "Resmi Gazete / Kaynak Metni", "Official Gazette Source", "Amtliche Quelle öffnen", "查看官方公报原文")}{" "}
                    <ExternalLink aria-hidden="true" className={s.iconSm} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <RadarSubscribeCard
        locale={locale}
        toolSlug={toolSlug}
        defaultWatchedCode={hsQuery.trim() || "GTIP-GENEL-ALARM"}
        contextSummary={`GTİP Regulatory Alert Watch: query="${hsQuery || "all"}", jurisdiction=${jurFilter}`}
      />
    </div>
  );
}

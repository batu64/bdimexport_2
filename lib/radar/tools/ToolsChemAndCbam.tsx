"use client";
// Modül 03 (REACH SVHC, RoHS, Prop 65, KKDİK Kimyasal CAS/EC Sorgulama) & Modül 04 (AB CBAM 2026–2034 Karbon Hesaplayıcı)
import { useEffect, useId, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Flame, FlaskConical } from "lucide-react";
import { fetchRadarCollection } from "../api";
import RadarSubscribeCard from "../RadarSubscribeCard";
import type {
  CbamGood,
  CbamPhaseSchedule,
  ChemicalRegulatoryList,
  RadarLocale,
  RadarToolDataMap,
  RegulatedChemical,
} from "../types";
import { verifyCasMod10, verifyEcMod11 } from "../validators";
import s from "../radar.module.css";

function t4<T>(locale: RadarLocale, tr: T, en: T, de: T, zh: T): T {
  if (locale === "tr") return tr;
  if (locale === "de") return de;
  if (locale === "zh") return zh;
  return en;
}

// ============================================================================
// TOOL 03: KİMYASAL YASAK & CAS / EC TAKİPÇİSİ
// ============================================================================
export function ToolChemicalCas({
  locale,
  toolSlug,
  initial,
}: {
  locale: RadarLocale;
  toolSlug: string;
  initial: RadarToolDataMap["chemical-cas"];
}) {
  const uid = useId();
  const [lists, setLists] = useState<ChemicalRegulatoryList[]>(initial.lists);
  const [chemicals, setChemicals] = useState<RegulatedChemical[]>(initial.chemicals);
  const [liveSynced, setLiveSynced] = useState(false);

  const [query, setQuery] = useState("");
  const [sectorFilter, setSectorFilter] = useState("all");
  const [listFilter, setListFilter] = useState("all");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchRadarCollection<ChemicalRegulatoryList>("chemical_regulatory_lists", { perPage: 50 }),
      fetchRadarCollection<RegulatedChemical>("regulated_chemicals", { perPage: 250 }),
    ]).then(([l, c]) => {
      if (!active) return;
      if (l && l.length > 0) setLists(l);
      if (c && c.length > 0) setChemicals(c);
      if (l || c) setLiveSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const sectors = useMemo(() => {
    const set = new Set<string>();
    for (const ch of chemicals) {
      for (const sec of ch.sectors || []) set.add(sec);
    }
    return Array.from(set).sort();
  }, [chemicals]);

  const checksumProbe = useMemo(() => {
    const q = query.trim();
    if (/^\d{2,7}-\d{2}-\d$/.test(q)) {
      return { kind: "CAS" as const, ...verifyCasMod10(q) };
    }
    if (/^\d{3}-\d{3}-\d$/.test(q)) {
      return { kind: "EC" as const, ...verifyEcMod11(q) };
    }
    return null;
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chemicals.filter((ch) => {
      if (sectorFilter !== "all" && !(ch.sectors || []).includes(sectorFilter)) return false;
      if (listFilter !== "all" && !(ch.lists || []).includes(listFilter)) return false;
      if (!q) return true;
      return (
        ch.cas_number.toLowerCase().includes(q) ||
        (ch.ec_number || "").toLowerCase().includes(q) ||
        ch.name_en.toLowerCase().includes(q) ||
        ch.name_tr.toLowerCase().includes(q) ||
        ch.chem_group.toLowerCase().includes(q)
      );
    });
  }, [chemicals, query, sectorFilter, listFilter]);

  return (
    <div className={s.shell}>
      <div className={s.statusBar}>
        <span>
          <span className={s.statusDot} />
          <strong>
            {liveSynced
              ? t4(locale, "Canlı Kimyasal Mevzuat Havuzu Aktif", "Live Chemical Regulatory Pool Active", "Live-Chemikaliendatenbank aktiv", "实时受限化学品库已连接")
              : t4(locale, "Doğrulanmış CAS/EC Veritabanı Hazır", "Verified CAS/EC Database Ready", "Geprüfte CAS/EG-Datenbank bereit", "验证CAS数据库已就绪")}
          </strong>{" "}
          · {chemicals.length} CAS · {lists.length} {t4(locale, "Küresel Liste", "Global Lists", "Regelwerke", "国际法规")}
        </span>
        <span className={s.statusMeta}>ACS Mod-10 &amp; EINECS Mod-11</span>
      </div>

      <div className={s.formGrid}>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-q`}>
            <FlaskConical aria-hidden="true" className={s.iconSm} />{" "}
            {t4(locale, "CAS No, EC No veya Kimyasal Adı", "Search CAS, EC or Substance Name", "CAS-Nr., EG-Nr. oder Stoffname", "输入CAS号、EC号或物质名称")}
          </label>
          <input
            id={`${uid}-q`}
            type="text"
            className={s.input}
            placeholder="e.g. 117-81-7, 624-49-7, Lead, DMFu, PFOA..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-sec`}>
            {t4(locale, "Sektör / Ürün Grubu", "Industry / Material", "Branche / Material", "适用行业 / 材料")}
          </label>
          <select id={`${uid}-sec`} className={s.select} value={sectorFilter} onChange={(e) => setSectorFilter(e.target.value)}>
            <option value="all">{t4(locale, "Tüm Sektörler", "All Sectors", "Alle Branchen", "全部行业")} ({chemicals.length})</option>
            {sectors.map((sec) => (
              <option key={sec} value={sec}>{sec}</option>
            ))}
          </select>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-lst`}>
            {t4(locale, "Yasal Mevzuat Listesi", "Regulatory List", "Regulierungsliste", "法规名录")}
          </label>
          <select id={`${uid}-lst`} className={s.select} value={listFilter} onChange={(e) => setListFilter(e.target.value)}>
            <option value="all">{t4(locale, "Tüm Mevzuatlar", "All Frameworks", "Alle Listen", "全部法规")}</option>
            {lists.map((l) => (
              <option key={l.list_code} value={l.list_code}>
                [{l.jurisdiction}] {locale === "tr" ? l.title_tr : l.title_en}
              </option>
            ))}
          </select>
        </div>
      </div>

      {checksumProbe && (
        <div className={checksumProbe.validChecksum ? s.verdictOk : s.verdictDanger} role="status">
          <strong>
            {checksumProbe.validChecksum ? (
              <>
                <CheckCircle2 aria-hidden="true" className={s.iconSm} />{" "}
                {t4(
                  locale,
                  `${checksumProbe.kind} Numarası (${checksumProbe.normalized}) matematiksel sağlama testinden geçti.`,
                  `${checksumProbe.kind} Number (${checksumProbe.normalized}) passed mathematical checksum validation.`,
                  `${checksumProbe.kind}-Nummer (${checksumProbe.normalized}) hat die Prüfsummenprüfung bestanden.`,
                  `${checksumProbe.kind}编号（${checksumProbe.normalized}）通过数学校验位核验。`,
                )}
              </>
            ) : (
              <>
                <AlertTriangle aria-hidden="true" className={s.iconSm} />{" "}
                {t4(
                  locale,
                  `DİKKAT: ${checksumProbe.kind} (${checksumProbe.normalized}) matematiksel kontrol basamağı HATALI! SDS belgesi sahte veya yanlış yazılmış olabilir.`,
                  `ALERT: ${checksumProbe.kind} (${checksumProbe.normalized}) FAILED mathematical checksum validation! Check supplier SDS for forgery or typo.`,
                  `WARNUNG: ${checksumProbe.kind} (${checksumProbe.normalized}) hat eine UNGÜLTIGE Prüfsumme!`,
                  `警告：该${checksumProbe.kind}编号（${checksumProbe.normalized}）校验位无效，请核查供应商SDS报告真伪！`,
                )}
              </>
            )}
          </strong>
        </div>
      )}

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>CAS / EC</th>
              <th>{t4(locale, "Kimyasal Madde", "Substance", "Stoffbezeichnung", "化学物质名称")}</th>
              <th>{t4(locale, "Yasal Sınır / Eşik", "Threshold Limit", "Grenzwert", "法定限值")}</th>
              <th>{t4(locale, "Kapsayan Listeler", "Lists", "Listen", "管控法规")}</th>
              <th>{t4(locale, "Uyum Aksiyonu", "Compliance Guidance", "Maßnahme", "合规建议")}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 35).map((ch) => (
              <tr key={ch.cas_number}>
                <td>
                  <span className={s.codeBadge}>{ch.cas_number}</span>
                  {ch.ec_number && <div className={s.hint}>EC: {ch.ec_number}</div>}
                </td>
                <td>
                  <strong>{locale === "tr" ? ch.name_tr : ch.name_en}</strong>
                  <div className={s.hint}>{locale === "tr" ? ch.name_en : ch.name_tr}</div>
                </td>
                <td>
                  <span className={`${s.pill} ${ch.risk_status === "banned" || ch.risk_status === "restricted" ? s.pillHigh : ""}`}>
                    {ch.threshold}
                  </span>
                </td>
                <td>{(ch.lists || []).join(", ")}</td>
                <td>{ch.action_tr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <RadarSubscribeCard
        locale={locale}
        toolSlug={toolSlug}
        defaultWatchedCode={query.trim() || (filtered[0]?.cas_number ?? "REACH-SVHC")}
        contextSummary={`Chemical CAS Screening: query="${query || "all"}", sector=${sectorFilter}, matches=${filtered.length}`}
      />
    </div>
  );
}

// ============================================================================
// TOOL 04: AB CBAM KARBON VERGİSİ HESAPLAYICI (2026–2034)
// ============================================================================
export function ToolEuCbam({
  locale,
  toolSlug,
  initial,
}: {
  locale: RadarLocale;
  toolSlug: string;
  initial: RadarToolDataMap["eu-cbam"];
}) {
  const uid = useId();
  const [schedule, setSchedule] = useState<CbamPhaseSchedule[]>(initial.schedule);
  const [goods, setGoods] = useState<CbamGood[]>(initial.goods);
  const [liveSynced, setLiveSynced] = useState(false);

  const [selectedCn, setSelectedCn] = useState(initial.goods[0]?.cn_code ?? "72142000");
  const [year, setYear] = useState(2026);
  const [tonnes, setTonnes] = useState(250);
  const [etsPrice, setEtsPrice] = useState(75);
  const [customActualTco2, setCustomActualTco2] = useState<string>("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchRadarCollection<CbamPhaseSchedule>("cbam_phase_schedule", { perPage: 30, sort: "calendar_year" }),
      fetchRadarCollection<CbamGood>("cbam_goods", { perPage: 100 }),
    ]).then(([sc, gd]) => {
      if (!active) return;
      if (sc && sc.length > 0) setSchedule(sc);
      if (gd && gd.length > 0) setGoods(gd);
      if (sc || gd) setLiveSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const calc = useMemo(() => {
    const good = goods.find((g) => g.cn_code === selectedCn) ?? goods[0];
    const yr = schedule.find((y) => y.calendar_year === year) ?? schedule[0];
    const mass = Math.max(1, tonnes);
    const carbonEur = Math.max(1, etsPrice);
    if (!good || !yr) return null;

    const exemptByScope = !good.cbam_covered;
    const exemptBy50t = good.de_minimis_50t_applies && mass < yr.de_minimis_mass_tonnes;
    const freeAllocDeduction = (yr.eu_ets_free_allocation_pct / 100) * good.eu_benchmark_tco2;

    const trActual = customActualTco2.trim() !== "" ? Math.max(0, Number(customActualTco2)) : good.tr_typical_tco2;
    const cnActual = good.cn_typical_tco2;
    const penalizedDefault = good.eu_default_tco2 * (1 + yr.default_value_markup_pct / 100);

    const payablePerTonne = (embedded: number) =>
      exemptByScope || exemptBy50t ? 0 : Math.max(0, embedded - freeAllocDeduction) * carbonEur;

    const trEurPerT = payablePerTonne(trActual);
    const cnEurPerT = payablePerTonne(cnActual);
    const defEurPerT = payablePerTonne(penalizedDefault);

    return {
      good,
      yr,
      mass,
      exemptByScope,
      exemptBy50t,
      freeAllocDeduction,
      trActual,
      cnActual,
      penalizedDefault,
      trTotalEur: trEurPerT * mass,
      cnTotalEur: cnEurPerT * mass,
      defTotalEur: defEurPerT * mass,
      trEurPerT,
      cnEurPerT,
      defEurPerT,
      savingsVsDefaultEur: (defEurPerT - trEurPerT) * mass,
    };
  }, [goods, schedule, selectedCn, year, tonnes, etsPrice, customActualTco2]);

  return (
    <div className={s.shell}>
      <div className={s.statusBar}>
        <span>
          <span className={s.statusDot} />
          <strong>
            {liveSynced
              ? t4(locale, "Canlı AB CBAM (2026–2034) Veri Havuzu Aktif", "Live EU CBAM (2026–2034) Pool Active", "Live-EU-CBAM-Datenbank aktiv", "实时欧盟CBAM数据库已同步")
              : t4(locale, "Doğrulanmış CBAM Katsayıları Hazır", "Verified CBAM Factors Ready", "Geprüfte CBAM-Faktoren bereit", "验证CBAM系数已就绪")}
          </strong>{" "}
          · {goods.length} CN/GTİP · EU 2023/956 &amp; 2025/2083
        </span>
        <span className={s.statusMeta}>50t De Minimis Active</span>
      </div>

      <div className={s.formGrid}>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-cn`}>
            <Flame aria-hidden="true" className={s.iconSm} />{" "}
            {t4(locale, "CN / GTİP Ürün Grubu", "CN / HS Product Heading", "KN-Warenposition", "欧盟CN海关编码与品类")}
          </label>
          <select id={`${uid}-cn`} className={s.select} value={selectedCn} onChange={(e) => setSelectedCn(e.target.value)}>
            {goods.map((g) => (
              <option key={g.cn_code} value={g.cn_code}>
                {g.cn_display} — {locale === "tr" ? g.name_tr : g.name_en} {g.cbam_covered ? "" : "[EXEMPT]"}
              </option>
            ))}
          </select>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-yr`}>
            {t4(locale, "İthalat Takvim Yılı (2026–2034)", "Import Calendar Year", "Einfuhrjahr (2026–2034)", "进口年份 (2026–2034)")}
          </label>
          <select
            id={`${uid}-yr`}
            className={s.select}
            value={year}
            onChange={(e) => {
              const y = Number(e.target.value);
              setYear(y);
              const found = schedule.find((sRow) => sRow.calendar_year === y);
              if (found) setEtsPrice(found.reference_ets_eur_per_tco2);
            }}
          >
            {schedule.map((sc) => (
              <option key={sc.calendar_year} value={sc.calendar_year}>
                {sc.calendar_year} — CBAM %{sc.cbam_financial_factor_pct} (Free ETS %{sc.eu_ets_free_allocation_pct})
              </option>
            ))}
          </select>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-mass`}>
            {t4(locale, "Yıllık Sevkiyat Kütlesi (Ton)", "Annual Import Mass (Tonnes)", "Jahresmenge (Tonnen)", "年度出口/进口重量 (吨)")}
          </label>
          <input id={`${uid}-mass`} type="number" min={1} className={s.input} value={tonnes} onChange={(e) => setTonnes(Number(e.target.value))} />
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-ets`}>
            {t4(locale, "AB ETS Karbon Fiyatı (€/tCO2)", "EU ETS Carbon Price (€/tCO2)", "EU-ETS-Preis (€/tCO2)", "欧盟ETS碳价 (€/tCO2)")}
          </label>
          <input id={`${uid}-ets`} type="number" min={10} className={s.input} value={etsPrice} onChange={(e) => setEtsPrice(Number(e.target.value))} />
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-act`}>
            {t4(locale, "Tesis Doğrulanmış Emisyon (Opsiyonel tCO2/t)", "Verified Plant Emission (Optional tCO2/t)", "Verifizierter Anlagenwert (optional)", "工厂实测排放值 (选填 tCO2/t)")}
          </label>
          <input
            id={`${uid}-act`}
            type="number"
            step="0.05"
            placeholder={calc ? String(calc.good.tr_typical_tco2) : "0.65"}
            className={s.input}
            value={customActualTco2}
            onChange={(e) => setCustomActualTco2(e.target.value)}
          />
        </div>
      </div>

      {calc && (
        <>
          {(calc.exemptByScope || calc.exemptBy50t) && (
            <div className={s.verdictOk} role="status">
              <strong>
                <CheckCircle2 aria-hidden="true" className={s.iconSm} />{" "}
                {calc.exemptByScope
                  ? t4(locale, "CBAM EK-I KAPSAM DIŞI (MUAF) GTİP KODU!", "EXEMPT FROM EU CBAM ANNEX I SCOPE!", "NICHT UNTER CBAM ANHANG I (BEFREIT)!", "该编码不在欧盟CBAM附录I征税范围内（豁免）！")
                  : t4(locale, "AB 2025/2083 50 TON DE MINIMIS MUAFİYETİ AKTİF (€0 CBAM)!", "EXEMPT UNDER EU 2025/2083 (<50 TONNES ANNUAL DE MINIMIS)!", "BEFREIT UNTER DER 50-TONNEN-BAGATELLGRENZE (VO EU 2025/2083)!", "符合欧盟2025/2083新规年度50吨以下豁免（CBAM税额 €0）！")}
              </strong>
            </div>
          )}

          <div className={`${s.kpiGrid} ${s.kpiGrid4}`}>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Türkiye Doğrulanmış (EAF)", "Türkiye Verified (EAF)", "Türkei Verifiziert (EAF)", "土耳其电弧炉实测 (EAF)")}</span>
              <span className={s.kpiValue}>€{Math.round(calc.trTotalEur).toLocaleString()}</span>
              <span className={s.kpiSub}>€{calc.trEurPerT.toFixed(2)}/t · {calc.trActual} tCO2/t</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Çin Tipik (BF-BOF)", "China Typical (BF-BOF)", "China Typisch (BF-BOF)", "中国常规路线 (BF-BOF)")}</span>
              <span className={s.kpiValue}>€{Math.round(calc.cnTotalEur).toLocaleString()}</span>
              <span className={s.kpiSub}>€{calc.cnEurPerT.toFixed(2)}/t · {calc.cnActual} tCO2/t</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Belgesiz Cezalı Varsayılan", "Unverified Default (+Markup)", "Standardwert (+Aufschlag)", "无核查默认值 (+惩罚加价)")}</span>
              <span className={s.kpiValue}>€{Math.round(calc.defTotalEur).toLocaleString()}</span>
              <span className={s.kpiSub}>
                €{calc.defEurPerT.toFixed(2)}/t (+%{calc.yr.default_value_markup_pct})
              </span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "TR Doğrulanmış Tasarruf", "Verified TR Advantage", "Ersparnis (TR Verifiziert)", "实测路线节省碳税")}</span>
              <span className={s.kpiValue}>€{Math.round(Math.max(0, calc.savingsVsDefaultEur)).toLocaleString()}</span>
              <span className={s.kpiSub}>EU Benchmark: {calc.good.eu_benchmark_tco2} tCO2/t</span>
            </div>
          </div>

          <div className={s.verdictWarn}>
            <strong>{calc.good.cn_display}:</strong> {calc.good.guidance_tr}
          </div>
        </>
      )}

      <RadarSubscribeCard
        locale={locale}
        toolSlug={toolSlug}
        defaultWatchedCode={`CBAM-${selectedCn}-${year}`}
        contextSummary={`EU CBAM ${year}: CN ${selectedCn}, ${tonnes}t @ €${etsPrice}/tCO2 -> TR €${Math.round(calc?.trTotalEur ?? 0)} vs Default €${Math.round(calc?.defTotalEur ?? 0)}`}
      />
    </div>
  );
}

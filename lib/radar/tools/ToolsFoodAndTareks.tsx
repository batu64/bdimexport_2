"use client";
// Modül 05 (AB DG SANTE Pestisit MRL + RASFF/FDA Gıda Sınır Radarı) & Modül 06 (TAREKS ÜGD 1..25 + CE / ÜTS / Çince Kontrol Listesi)
import { useEffect, useId, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Copy, FileCheck2, Sprout } from "lucide-react";
import { fetchRadarCollection } from "../api";
import RadarSubscribeCard from "../RadarSubscribeCard";
import type {
  EuPesticideMrl,
  FoodBorderAlert,
  FoodExportCommodity,
  RadarLocale,
  RadarToolDataMap,
  TareksHsMapping,
  TareksRegulation,
} from "../types";
import s from "../radar.module.css";

function t4<T>(locale: RadarLocale, tr: T, en: T, de: T, zh: T): T {
  if (locale === "tr") return tr;
  if (locale === "de") return de;
  if (locale === "zh") return zh;
  return en;
}

// ============================================================================
// TOOL 05: GIDA PESTİSİT MRL (EC DG SANTE) & RASFF / FDA SINIR RADARI
// ============================================================================
export function ToolFoodMrl({
  locale,
  toolSlug,
  initial,
}: {
  locale: RadarLocale;
  toolSlug: string;
  initial: RadarToolDataMap["food-mrl"];
}) {
  const uid = useId();
  const [commodities, setCommodities] = useState<FoodExportCommodity[]>(initial.commodities);
  const [mrls, setMrls] = useState<EuPesticideMrl[]>(initial.mrls);
  const [alerts, setAlerts] = useState<FoodBorderAlert[]>(initial.alerts);
  const [liveSynced, setLiveSynced] = useState(false);

  const [selectedSlug, setSelectedSlug] = useState(initial.commodities[0]?.commodity_slug ?? "hazelnuts");
  const [substanceSearch, setSubstanceSearch] = useState("");
  const [selectedSubstance, setSelectedSubstance] = useState("acetamiprid");
  const [labResultMgKg, setLabResultMgKg] = useState<string>("0.04");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchRadarCollection<FoodExportCommodity>("food_export_commodities", { perPage: 50 }),
      fetchRadarCollection<EuPesticideMrl>("eu_pesticide_mrls", { perPage: 500 }),
      fetchRadarCollection<FoodBorderAlert>("food_border_alerts", { perPage: 100 }),
    ]).then(([cm, mr, al]) => {
      if (!active) return;
      if (cm && cm.length > 0) setCommodities(cm);
      if (mr && mr.length > 0) setMrls(mr);
      if (al && al.length > 0) setAlerts(al);
      if (cm || mr || al) setLiveSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const currentCommodity = useMemo(
    () => commodities.find((c) => c.commodity_slug === selectedSlug) ?? commodities[0],
    [commodities, selectedSlug],
  );

  const commodityMrls = useMemo(() => {
    const q = substanceSearch.trim().toLowerCase();
    return mrls
      .filter((m) => m.commodity_slug === selectedSlug)
      .filter((m) => (!q ? true : m.substance_name.toLowerCase().includes(q)));
  }, [mrls, selectedSlug, substanceSearch]);

  const activeMrlRow = useMemo(
    () =>
      mrls.find((m) => m.commodity_slug === selectedSlug && m.substance_slug === selectedSubstance) ??
      commodityMrls[0],
    [mrls, selectedSlug, selectedSubstance, commodityMrls],
  );

  const commodityAlerts = useMemo(
    () => alerts.filter((a) => a.commodity_slug === selectedSlug || a.commodity_slug === "general_agro"),
    [alerts, selectedSlug],
  );

  const labVerdict = useMemo(() => {
    if (!activeMrlRow || labResultMgKg.trim() === "") return null;
    const val = Number(labResultMgKg);
    if (Number.isNaN(val) || val < 0) return null;
    const pass = val <= activeMrlRow.mrl_mg_kg;
    return { val, pass, limit: activeMrlRow.mrl_mg_kg, isLoq: activeMrlRow.is_loq_zero_tolerance };
  }, [activeMrlRow, labResultMgKg]);

  return (
    <div className={s.shell}>
      <div className={s.statusBar}>
        <span>
          <span className={s.statusDot} />
          <strong>
            {liveSynced
              ? t4(locale, "Canlı EC DG SANTE v3.0 & FDA Havuzu Aktif", "Live EC DG SANTE v3.0 & FDA Pool Active", "Live-DG-SANTE-Datenbank aktiv", "实时欧盟DG SANTE农残库已同步")
              : t4(locale, "Doğrulanmış DG SANTE MRL Verisi Hazır", "Verified DG SANTE MRL Dataset Ready", "Geprüfte DG-SANTE-Werte bereit", "官方农残MRL数据已就绪")}
          </strong>{" "}
          · {commodities.length} {t4(locale, "Ürün", "Crops", "Erzeugnisse", "农产品")} · {mrls.length} MRL
        </span>
        <span className={s.statusMeta}>EU 2019/1793 &amp; 2023/915</span>
      </div>

      <div className={s.formGrid}>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-crop`}>
            <Sprout aria-hidden="true" className={s.iconSm} />{" "}
            {t4(locale, "İhraç Gıda / Tarım Ürünü", "Agro-Food Commodity", "Agrarerzeugnis", "出口农产品品类")}
          </label>
          <select id={`${uid}-crop`} className={s.select} value={selectedSlug} onChange={(e) => setSelectedSlug(e.target.value)}>
            {commodities.map((c) => (
              <option key={c.commodity_slug} value={c.commodity_slug}>
                {locale === "tr" ? c.name_tr : c.name_en} (GTİP {c.hs_prefix} · EU Kontrol %{c.eu_sampling_pct})
              </option>
            ))}
          </select>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-sub`}>
            {t4(locale, "Etken Madde (Pestisit) Seçin", "Active Substance (Pesticide)", "Wirkstoff auswählen", "检测农药有效成分")}
          </label>
          <select
            id={`${uid}-sub`}
            className={s.select}
            value={activeMrlRow?.substance_slug ?? selectedSubstance}
            onChange={(e) => setSelectedSubstance(e.target.value)}
          >
            {mrls
              .filter((m) => m.commodity_slug === selectedSlug)
              .map((m) => (
                <option key={m.mrl_key} value={m.substance_slug}>
                  {m.substance_name} — MRL: {m.mrl_display} mg/kg
                </option>
              ))}
          </select>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-lab`}>
            {t4(locale, "Lab Analiz Sonucunuz (mg/kg)", "Your Lab Test Value (mg/kg)", "Ihr Laborwert (mg/kg)", "实验室实测残留值 (mg/kg)")}
          </label>
          <input
            id={`${uid}-lab`}
            type="number"
            step="0.005"
            min={0}
            className={s.input}
            value={labResultMgKg}
            onChange={(e) => setLabResultMgKg(e.target.value)}
          />
        </div>
      </div>

      {currentCommodity && (
        <div className={s.kpiGrid}>
          <div className={s.kpiCard}>
            <span className={s.kpiLabel}>{t4(locale, "AB Sınır Fiziksel Numune Sıklığı", "EU Border Sampling Rate", "EU-Grenzkontrollquote", "欧盟口岸强制抽检率")}</span>
            <span className={s.kpiValue}>
              {currentCommodity.eu_sampling_pct > 0 ? `%${currentCommodity.eu_sampling_pct}` : t4(locale, "Rutin Kontrol", "Routine Check", "Routinekontrolle", "常规抽检")}
            </span>
            <span className={s.kpiSub}>{currentCommodity.eu_border_annex}</span>
          </div>
          <div className={s.kpiCard}>
            <span className={s.kpiLabel}>{activeMrlRow?.substance_name ?? "MRL"}</span>
            <span className={s.kpiValue}>{activeMrlRow?.mrl_display ?? "-"} mg/kg</span>
            <span className={s.kpiSub}>
              {activeMrlRow?.eu_approval_status} · {activeMrlRow?.regulation_number}
            </span>
          </div>
          <div className={s.kpiCard}>
            <span className={s.kpiLabel}>{t4(locale, "Mikotoksin & Bulaşan Sınırı", "Mycotoxin / Contaminant Limit", "Mykotoxin-Grenzwert", "真菌毒素与污染物限值")}</span>
            <span className={s.kpiValue} style={{ fontSize: "var(--fs-sm)" }}>
              {currentCommodity.contaminant_limits_tr}
            </span>
          </div>
        </div>
      )}

      {labVerdict && activeMrlRow && (
        <div className={labVerdict.pass ? s.verdictOk : s.verdictDanger} role="status">
          <strong>
            {labVerdict.pass ? (
              <>
                <CheckCircle2 aria-hidden="true" className={s.iconSm} />{" "}
                {t4(
                  locale,
                  `UYGUN: ${labVerdict.val} mg/kg <= AB Resmi MRL (${activeMrlRow.mrl_display} mg/kg).`,
                  `COMPLIANT: ${labVerdict.val} mg/kg <= Official EU MRL (${activeMrlRow.mrl_display} mg/kg).`,
                  `KONFORM: ${labVerdict.val} mg/kg <= EU-Höchstgehalt (${activeMrlRow.mrl_display} mg/kg).`,
                  `合格：实测值 ${labVerdict.val} mg/kg 低于欧盟MRL上限（${activeMrlRow.mrl_display} mg/kg）。`,
                )}
              </>
            ) : (
              <>
                <AlertTriangle aria-hidden="true" className={s.iconSm} />{" "}
                {t4(
                  locale,
                  `RASFF SINIR REDDİ RİSKİ! ${labVerdict.val} mg/kg > AB Resmi MRL (${activeMrlRow.mrl_display} mg/kg). Bu partiyi yüklemeyin!`,
                  `RASFF BORDER REJECTION RISK! ${labVerdict.val} mg/kg exceeds EU MRL (${activeMrlRow.mrl_display} mg/kg). Do NOT ship this lot!`,
                  `RASFF-ZURÜCKWEISUNGSRISIKO! ${labVerdict.val} mg/kg überschreitet den EU-MRL (${activeMrlRow.mrl_display} mg/kg)!`,
                  `RASFF退运高危预警！实测值 ${labVerdict.val} mg/kg 超出欧盟上限（${activeMrlRow.mrl_display} mg/kg），切勿装柜！`,
                )}
              </>
            )}
          </strong>
          <p style={{ margin: 0 }}>{activeMrlRow.risk_note_tr}</p>
        </div>
      )}

      <div className={s.field}>
        <label className={s.label} htmlFor={`${uid}-flt`}>
          {t4(locale, "Bu Üründeki Tüm 20 Pestisit Limitini Filtrele", "Filter All 20 Monitored Pesticides for Selected Crop", "Wirkstofftabelle filtern", "筛选当前农产品的全部20项欧盟农残标准")}
        </label>
        <input
          id={`${uid}-flt`}
          type="text"
          className={s.input}
          placeholder="Acetamiprid, Chlorpyrifos, Buprofezin..."
          value={substanceSearch}
          onChange={(e) => setSubstanceSearch(e.target.value)}
        />
      </div>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>{t4(locale, "Etken Madde", "Active Substance", "Wirkstoff", "农药有效成分")}</th>
              <th>{t4(locale, "AB Durumu", "EU Status", "EU-Status", "欧盟批准状态")}</th>
              <th>MRL (mg/kg)</th>
              <th>{t4(locale, "Yasal Tüzük", "Regulation", "EU-Verordnung", "法规编号")}</th>
            </tr>
          </thead>
          <tbody>
            {commodityMrls.map((m) => (
              <tr key={m.mrl_key}>
                <td><strong>{m.substance_name}</strong></td>
                <td>
                  <span className={`${s.pill} ${m.is_loq_zero_tolerance ? s.pillHigh : s.pillSafe}`}>
                    {m.eu_approval_status}
                  </span>
                </td>
                <td><span className={s.codeBadge}>{m.mrl_display}</span></td>
                <td>{m.regulation_number}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {commodityAlerts.length > 0 && (
        <div className={s.verdictWarn}>
          <strong>{t4(locale, "Sınır Reddi & Denetim Profili:", "Border Enforcement Profile:", "Grenzkontroll-Profil:", "口岸通报与防控要点：")}</strong>{" "}
          {commodityAlerts[0].summary_tr} — {commodityAlerts[0].prevention_tr}
        </div>
      )}

      <RadarSubscribeCard
        locale={locale}
        toolSlug={toolSlug}
        defaultWatchedCode={`MRL-${selectedSlug}-${activeMrlRow?.substance_slug ?? ""}`}
        contextSummary={`EU MRL Check: ${selectedSlug} / ${activeMrlRow?.substance_name} (Limit ${activeMrlRow?.mrl_display} mg/kg, Lab=${labResultMgKg})`}
      />
    </div>
  );
}

// ============================================================================
// TOOL 06: TAREKS (ÜGD 1..25), CE, E-MARK, ÜTS & ÇİNCE FABRİKA BELGE SİHİRBAZI
// ============================================================================
export function ToolTareksCe({
  locale,
  toolSlug,
  initial,
}: {
  locale: RadarLocale;
  toolSlug: string;
  initial: RadarToolDataMap["tareks-ce"];
}) {
  const uid = useId();
  const [regs, setRegs] = useState<TareksRegulation[]>(initial.regulations);
  const [mappings, setMappings] = useState<TareksHsMapping[]>(initial.mappings);
  const [liveSynced, setLiveSynced] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedHs, setSelectedHs] = useState(initial.mappings[0]?.hs_prefix ?? "8539.52");
  const [originRegime, setOriginRegime] = useState<"non_eu" | "eu_atr">("non_eu");
  const [copiedLang, setCopiedLang] = useState<"" | "tr" | "zh">("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchRadarCollection<TareksRegulation>("tareks_regulations", { perPage: 50 }),
      fetchRadarCollection<TareksHsMapping>("tareks_hs_mappings", { perPage: 100 }),
    ]).then(([r, m]) => {
      if (!active) return;
      if (r && r.length > 0) setRegs(r);
      if (m && m.length > 0) setMappings(m);
      if (r || m) setLiveSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredMappings = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return mappings;
    return mappings.filter(
      (m) =>
        m.hs_prefix.toLowerCase().includes(q) ||
        m.product_tr.toLowerCase().includes(q) ||
        m.product_en.toLowerCase().includes(q) ||
        m.product_zh.toLowerCase().includes(q) ||
        m.ugd_code.toLowerCase().includes(q),
    );
  }, [mappings, search]);

  const activeMap = useMemo(
    () =>
      filteredMappings.find((m) => m.hs_prefix === selectedHs) ??
      filteredMappings[0] ??
      mappings[0],
    [filteredMappings, selectedHs, mappings],
  );

  const activeReg = useMemo(
    () => regs.find((r) => r.ugd_code === activeMap?.ugd_code) ?? regs[0],
    [regs, activeMap],
  );

  const zhChecklistText = activeMap && activeReg
    ? `【出口土耳其TAREKS清关装柜前强制核对单】\nHS编码: ${activeMap.hs_prefix} (${activeMap.product_zh})\n适用法规: ${activeReg.communique_no} (${activeReg.title_zh})\n必交单证: ${activeReg.mandatory_docs_zh}\n车间装柜前核查: ${activeMap.factory_check_zh}`
    : "";

  const trChecklistText = activeMap && activeReg
    ? `[TAREKS Yükleme Öncesi Fabrika Kontrol Listesi]\nGTİP: ${activeMap.hs_prefix} (${activeMap.product_tr})\nTebliğ: ${activeReg.communique_no} (${activeReg.inspecting_authority})\nZorunlu Belgeler: ${activeReg.mandatory_docs_tr}\nSaha Kontrolü: ${activeMap.factory_check_tr}`
    : "";

  function copyText(lang: "tr" | "zh", txt: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(txt);
      setCopiedLang(lang);
      setTimeout(() => setCopiedLang(""), 2500);
    }
  }

  return (
    <div className={s.shell}>
      <div className={s.statusBar}>
        <span>
          <span className={s.statusDot} />
          <strong>
            {liveSynced
              ? t4(locale, "Canlı TAREKS (ÜGD 1..25) Havuzu Aktif", "Live TAREKS (ÜGD 1–25) Pool Active", "Live-TAREKS-Datenbank aktiv", "实时土耳其TAREKS法规库已连接")
              : t4(locale, "Doğrulanmış ÜGD Tebliğ Matrisi Hazır", "Verified TAREKS Matrix Ready", "Geprüfte TAREKS-Matrix bereit", "官方TAREKS名录已就绪")}
          </strong>{" "}
          · {regs.length} {t4(locale, "ÜGD Tebliği", "Communiqués", "Mitteilungen", "项ÜGD公报")} · {mappings.length} GTİP/HS
        </span>
        <span className={s.statusMeta}>TR + EN + 简体中文</span>
      </div>

      <div className={s.formGrid}>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-srch`}>
            <FileCheck2 aria-hidden="true" className={s.iconSm} />{" "}
            {t4(locale, "GTİP Kodu veya Ürün Ara", "Filter by HS Code or Product", "HS-Code oder Produkt filtern", "搜索HS编码或产品名称")}
          </label>
          <input
            id={`${uid}-srch`}
            type="text"
            className={s.input}
            placeholder="8539, 8456, Lazer, CNC, Batarya, Oyuncak..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-hs`}>
            {t4(locale, "Denetlenecek GTİP / Ürün Grubu", "Select HS Product Group", "Warengruppe auswählen", "选择出口产品与HS前缀")}
          </label>
          <select id={`${uid}-hs`} className={s.select} value={activeMap?.hs_prefix ?? ""} onChange={(e) => setSelectedHs(e.target.value)}>
            {filteredMappings.map((m) => (
              <option key={m.hs_prefix} value={m.hs_prefix}>
                {m.hs_prefix} — {locale === "zh" ? m.product_zh : locale === "tr" ? m.product_tr : m.product_en} ({m.ugd_code})
              </option>
            ))}
          </select>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={`${uid}-org`}>
            {t4(locale, "Sevk & Dolaşım Rejimi", "Dispatch Regime", "Versandregime", "发货与贸易制度")}
          </label>
          <select id={`${uid}-org`} className={s.select} value={originRegime} onChange={(e) => setOriginRegime(e.target.value as "non_eu" | "eu_atr")}>
            <option value="non_eu">{t4(locale, "Çin / Üçüncü Ülke Doğrudan İthalat", "Direct from China / Non-EU", "Direktimport China / Drittland", "中国/非欧盟直接出口土耳其")}</option>
            <option value="eu_atr">{t4(locale, "AB Serbest Dolaşım (A.TR Belgeli)", "EU Free Circulation (with A.TR)", "EU-Freiverkehr (mit A.TR)", "欧盟自由流通（持A.TR证书）")}</option>
          </select>
        </div>
      </div>

      {activeMap && activeReg && (
        <>
          <div className={`${s.kpiGrid} ${s.kpiGrid4}`}>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Tebliğ Kodu", "Communiqué", "Mitteilung", "适用ÜGD公报")}</span>
              <span className={s.kpiValue}>{activeReg.ugd_code}</span>
              <span className={s.kpiSub}>{activeReg.communique_no}</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Denetçi Kurum", "Authority", "Prüfbehörde", "土耳其查验机构")}</span>
              <span className={s.kpiValue} style={{ fontSize: "var(--fs-base)" }}>{activeReg.inspecting_authority}</span>
              <span className={s.kpiSub}>{activeReg.eu_directives}</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Fiziki Denetim Riski", "Inspection Risk", "Prüfrisiko", "现场查验风险")}</span>
              <span className={s.kpiValue}>
                {originRegime === "eu_atr" ? "LOW (A.TR)" : activeMap.inspection_risk.toUpperCase()}
              </span>
              <span className={s.kpiSub}>{activeMap.standards}</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>SSHYB ({t4(locale, "Satış Sonrası Belge", "After-Sales Permit", "Kundendienstlizenz", "售后服务资格证")})</span>
              <span className={s.kpiValue}>
                {activeMap.requires_sshyb
                  ? t4(locale, "ZORUNLU", "REQUIRED", "PFLICHT", "必须办理")
                  : t4(locale, "Muaf / Yok", "Not Required", "Nicht nötig", "无需办理")}
              </span>
              <span className={s.kpiSub}>T.C. Ticaret Bakanlığı</span>
            </div>
          </div>

          <div className={originRegime === "non_eu" ? s.verdictWarn : s.verdictOk}>
            <strong>{locale === "zh" ? activeReg.title_zh : locale === "tr" ? activeReg.title_tr : activeReg.title_en}:</strong>{" "}
            {activeReg.eu_vs_non_eu_rule_tr}
          </div>

          <div className={s.formGrid2}>
            <div className={s.copyBox}>
              <strong>🇨🇳 {t4(locale, "Çinli Üreticiye Gönderilecek Çince (汉字) Kontrol Listesi", "Copyable Chinese (汉字) Factory Pre-Shipment Checklist", "Chinesische Werkscheckliste (汉字) zum Kopieren", "中文工厂装柜前核对清单（可一键复制发给车间/单证）")}</strong>
              <pre className={s.copyPre}>{zhChecklistText}</pre>
              <div className={s.actionRow}>
                <button type="button" className={s.secondaryBtn} onClick={() => copyText("zh", zhChecklistText)}>
                  <Copy aria-hidden="true" className={s.iconSm} />
                  <span>{copiedLang === "zh" ? "✓ 已复制 / Copied" : t4(locale, "Çince Listeyi Kopyala (WeChat)", "Copy Chinese Checklist", "Chinesische Liste kopieren", "一键复制中文核对单")}</span>
                </button>
              </div>
            </div>
            <div className={s.copyBox}>
              <strong>🇹🇷 {t4(locale, "Türkçe / Gümrük Müşaviri Teknik Kontrol Özeti", "Turkish Customs Broker & QC Checklist", "Türkische Zoll- & Prüfcheckliste", "土耳其清关行与验货技术要求（土语）")}</strong>
              <pre className={s.copyPre}>{trChecklistText}</pre>
              <div className={s.actionRow}>
                <button type="button" className={s.secondaryBtn} onClick={() => copyText("tr", trChecklistText)}>
                  <Copy aria-hidden="true" className={s.iconSm} />
                  <span>{copiedLang === "tr" ? "✓ Kopyalandı" : t4(locale, "Türkçe Özeti Kopyala", "Copy Turkish Summary", "Zusammenfassung kopieren", "复制土语清关摘要")}</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <RadarSubscribeCard
        locale={locale}
        toolSlug={toolSlug}
        defaultWatchedCode={`TAREKS-${activeMap?.hs_prefix ?? ""}`}
        contextSummary={`TAREKS Check: HS ${activeMap?.hs_prefix} (${activeReg?.ugd_code}, SSHYB=${activeMap?.requires_sshyb}, Regime=${originRegime})`}
      />
    </div>
  );
}

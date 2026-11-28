"use client";
// Modül 01 (Konteyner CBM + ISO 2859-1 AQL) & Modül 02 (Çin USCC Mod-31 + Vergi Sicil + ISO 13616 IBAN)
import { useEffect, useId, useMemo, useState } from "react";
import { AlertTriangle, Boxes, CheckCircle2, ClipboardCheck, ShieldAlert, ShieldCheck } from "lucide-react";
import { fetchRadarCollection } from "../api";
import RadarSubscribeCard from "../RadarSubscribeCard";
import type {
  AqlLotCode,
  AqlSamplingPlan,
  CnUsccRegion,
  ContainerSpec,
  IbanCountryRule,
  RadarLocale,
  RadarToolDataMap,
  SupplierRegistryRule,
} from "../types";
import {
  verifyChinaUscc,
  verifyIbanMod97,
  verifyRussianInn,
  verifyTurkishTckn,
  verifyTurkishVkn,
} from "../validators";
import s from "../radar.module.css";

function t4<T>(locale: RadarLocale, tr: T, en: T, de: T, zh: T): T {
  if (locale === "tr") return tr;
  if (locale === "de") return de;
  if (locale === "zh") return zh;
  return en;
}

// ============================================================================
// TOOL 01: KONTEYNER CBM, PALET & ISO 2859-1 AQL HESAPLAYICI
// ============================================================================
export function ToolContainerAql({
  locale,
  toolSlug,
  initial,
}: {
  locale: RadarLocale;
  toolSlug: string;
  initial: RadarToolDataMap["container-aql"];
}) {
  const uid = useId();
  const [containers, setContainers] = useState<ContainerSpec[]>(initial.containers);
  const [lotCodes, setLotCodes] = useState<AqlLotCode[]>(initial.lotCodes);
  const [plans, setPlans] = useState<AqlSamplingPlan[]>(initial.samplingPlans);
  const [liveSynced, setLiveSynced] = useState(false);

  const [tab, setTab] = useState<"cbm" | "aql">("cbm");

  // CBM state
  const [lenCm, setLenCm] = useState(60);
  const [widCm, setWidCm] = useState(40);
  const [heiCm, setHeiCm] = useState(40);
  const [cartonKg, setCartonKg] = useState(14);
  const [cartonQty, setCartonQty] = useState(550);
  const [selectedCont, setSelectedCont] = useState("40HQ");

  // AQL state
  const [lotSize, setLotSize] = useState(15000);
  const [level, setLevel] = useState<"gi" | "gii" | "giii" | "s1" | "s2" | "s3" | "s4">("gii");
  const [critAql, setCritAql] = useState("0");
  const [majAql, setMajAql] = useState("2.5");
  const [minAql, setMinAql] = useState("4.0");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchRadarCollection<ContainerSpec>("containers_specs", { perPage: 50, sort: "sort_order" }),
      fetchRadarCollection<AqlLotCode>("aql_lot_codes", { perPage: 50, sort: "bracket_index" }),
      fetchRadarCollection<AqlSamplingPlan>("aql_sampling_plans", { perPage: 300 }),
    ]).then(([c, l, p]) => {
      if (!active) return;
      if (c && c.length > 0) setContainers(c);
      if (l && l.length > 0) setLotCodes(l);
      if (p && p.length > 0) setPlans(p);
      if (c || l || p) setLiveSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const cbmCalc = useMemo(() => {
    const unitCbm = (Math.max(1, lenCm) * Math.max(1, widCm) * Math.max(1, heiCm)) / 1_000_000;
    const totalCbm = unitCbm * Math.max(1, cartonQty);
    const totalKg = Math.max(0.1, cartonKg) * Math.max(1, cartonQty);
    const cont = containers.find((x) => x.code === selectedCont) ?? containers[0];
    const capCbm = cont ? cont.practical_cbm_max : 68;
    const roadKg = cont ? cont.road_safe_payload_kg : 24000;
    const unitsNeededByVol = Math.max(1, Math.ceil(totalCbm / capCbm));
    const unitsNeededByWeight = Math.max(1, Math.ceil(totalKg / roadKg));
    const unitsNeeded = Math.max(unitsNeededByVol, unitsNeededByWeight);
    const fillPct = Math.min(999, (totalCbm / (capCbm * unitsNeeded)) * 100);
    const roadOverweight = totalKg > roadKg && unitsNeededByVol === 1;
    return {
      unitCbm,
      totalCbm,
      totalKg,
      cont,
      unitsNeeded,
      fillPct,
      roadOverweight,
    };
  }, [lenCm, widCm, heiCm, cartonKg, cartonQty, selectedCont, containers]);

  const aqlCalc = useMemo(() => {
    const n = Math.max(2, lotSize);
    const bracket =
      lotCodes.find((b) => n >= b.lot_min && n <= b.lot_max) ?? lotCodes[lotCodes.length - 1];
    const codeLetter = bracket ? bracket[level] : "M";
    const findPlan = (aqlLabel: string) => {
      if (aqlLabel === "0") {
        const base = plans.find((p) => p.code_letter === codeLetter);
        return {
          effective_code_letter: codeLetter,
          effective_sample_size: Math.min(n, base?.nominal_sample_size ?? 315),
          accept_max: 0,
          reject_min: 1,
          rule_type: "zero_defect",
        };
      }
      return plans.find((p) => p.code_letter === codeLetter && p.aql_label === aqlLabel) ?? null;
    };
    return {
      bracket,
      codeLetter,
      crit: findPlan(critAql),
      maj: findPlan(majAql),
      min: findPlan(minAql),
    };
  }, [lotSize, level, critAql, majAql, minAql, lotCodes, plans]);

  const containerName = (c: ContainerSpec) =>
    t4(locale, c.name_tr, c.name_en, c.name_de, c.name_zh);

  return (
    <div className={s.shell}>
      <div className={s.statusBar}>
        <span>
          <span className={s.statusDot} />
          <strong>
            {liveSynced
              ? t4(locale, "Canlı PocketBase Bağlantısı Aktif", "Live PocketBase Sync Active", "Live-Datenbank aktiv", "实时数据库已同步")
              : t4(locale, "Doğrulanmış Veri Havuzu Hazır", "Verified Dataset Ready", "Geprüfter Datensatz aktiv", "官方验证数据已就绪")}
          </strong>{" "}
          · ISO 668 ({containers.length}) &amp; ISO 2859-1 ({plans.length})
        </span>
        <span className={s.statusMeta}>radar-api.bdimexport.com</span>
      </div>

      <div className={s.tabs} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "cbm"}
          className={`${s.tabBtn} ${tab === "cbm" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("cbm")}
        >
          <Boxes aria-hidden="true" className={s.iconSm} />
          <span>{t4(locale, "1. Konteyner CBM & Palet Hesabı", "1. Container CBM & Pallet Optimizer", "1. Container-CBM & Paletten", "1. 集装箱CBM与托盘测算")}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "aql"}
          className={`${s.tabBtn} ${tab === "aql" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("aql")}
        >
          <ClipboardCheck aria-hidden="true" className={s.iconSm} />
          <span>{t4(locale, "2. ISO 2859-1 AQL Numune & Kabul/Red", "2. ISO 2859-1 AQL Sample & Ac/Re", "2. ISO-2859-1-AQL-Stichprobe", "2. ISO 2859-1 AQL验货抽样")}</span>
        </button>
      </div>

      {tab === "cbm" ? (
        <>
          <div className={s.formGrid}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-cont`}>
                {t4(locale, "Konteyner / TIR Tipi", "Container / Trailer Type", "Container- / Lkw-Typ", "集装箱 / 卡车类型")}
              </label>
              <select
                id={`${uid}-cont`}
                className={s.select}
                value={selectedCont}
                onChange={(e) => setSelectedCont(e.target.value)}
              >
                {containers.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {containerName(c)} ({c.practical_cbm_max} CBM)
                  </option>
                ))}
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-l`}>
                {t4(locale, "Koli Boyu (cm)", "Carton Length (cm)", "Kartonlänge (cm)", "外箱长 (cm)")}
              </label>
              <input id={`${uid}-l`} type="number" min={1} className={s.input} value={lenCm} onChange={(e) => setLenCm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-w`}>
                {t4(locale, "Koli Eni (cm)", "Carton Width (cm)", "Kartonbreite (cm)", "外箱宽 (cm)")}
              </label>
              <input id={`${uid}-w`} type="number" min={1} className={s.input} value={widCm} onChange={(e) => setWidCm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-h`}>
                {t4(locale, "Koli Yüksekliği (cm)", "Carton Height (cm)", "Kartonhöhe (cm)", "外箱高 (cm)")}
              </label>
              <input id={`${uid}-h`} type="number" min={1} className={s.input} value={heiCm} onChange={(e) => setHeiCm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-kg`}>
                {t4(locale, "Koli Brüt Ağırlık (kg)", "Carton Gross Weight (kg)", "Bruttogewicht je Karton (kg)", "单箱毛重 (kg)")}
              </label>
              <input id={`${uid}-kg`} type="number" min={0.1} step="0.5" className={s.input} value={cartonKg} onChange={(e) => setCartonKg(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-qty`}>
                {t4(locale, "Toplam Koli Adedi", "Total Cartons", "Gesamtanzahl Kartons", "总箱数")}
              </label>
              <input id={`${uid}-qty`} type="number" min={1} className={s.input} value={cartonQty} onChange={(e) => setCartonQty(Number(e.target.value))} />
            </div>
          </div>

          <div className={`${s.kpiGrid} ${s.kpiGrid4}`}>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Toplam Hacim", "Total Volume", "Gesamtvolumen", "总体积")}</span>
              <span className={s.kpiValue}>{cbmCalc.totalCbm.toFixed(2)} CBM</span>
              <span className={s.kpiSub}>{cbmCalc.unitCbm.toFixed(4)} CBM / {t4(locale, "koli", "ctn", "Karton", "箱")}</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Toplam Brüt Ağırlık", "Total Gross Weight", "Gesamtgewicht", "总毛重")}</span>
              <span className={s.kpiValue}>{cbmCalc.totalKg.toLocaleString()} kg</span>
              <span className={s.kpiSub}>{(cbmCalc.totalKg / 1000).toFixed(2)} t</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Gereken Ekipman", "Required Units", "Benötigte Einheiten", "所需柜数")}</span>
              <span className={s.kpiValue}>
                {cbmCalc.unitsNeeded} × {selectedCont}
              </span>
              <span className={s.kpiSub}>
                {t4(locale, "Pratik Doluluk:", "Practical Fill:", "Auslastung:", "实用装柜率:")} %{cbmCalc.fillPct.toFixed(1)}
              </span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Zemin Palet Kapasitesi", "Floor Pallets", "Palettenplätze", "单层托盘数")}</span>
              <span className={s.kpiValue}>
                {cbmCalc.cont?.euro_pallets_practical ?? 25} EUR
              </span>
              <span className={s.kpiSub}>
                {cbmCalc.cont?.industrial_pallets_practical ?? 21} Ind. · {cbmCalc.cont?.us_gma_pallets_floor_max ?? 20} US GMA
              </span>
            </div>
          </div>

          {cbmCalc.roadOverweight && (
            <div className={s.verdictWarn}>
              <strong>
                <AlertTriangle aria-hidden="true" className={s.iconSm} />{" "}
                {t4(
                  locale,
                  "Karayolu Tonaj Sınırı Uyarısı:",
                  "Road Payload Warning:",
                  "Straßengewichtslimit beachten:",
                  "公路限重预警：",
                )}
              </strong>{" "}
              {t4(
                locale,
                `Hacim tek konteynere sığsa bile toplam ağırlık (${cbmCalc.totalKg.toLocaleString()} kg) karayolu güvenli kantar sınırını (${cbmCalc.cont?.road_safe_payload_kg.toLocaleString()} kg) aşıyor.`,
                `Total cargo weight (${cbmCalc.totalKg.toLocaleString()} kg) exceeds standard road-legal payload (${cbmCalc.cont?.road_safe_payload_kg.toLocaleString()} kg) despite fitting by volume.`,
                `Das Gesamtgewicht (${cbmCalc.totalKg.toLocaleString()} kg) überschreitet das reguläre Straßengewichtslimit (${cbmCalc.cont?.road_safe_payload_kg.toLocaleString()} kg).`,
                `货物总重（${cbmCalc.totalKg.toLocaleString()} kg）已超出目的港常规拖车公路安全限重（${cbmCalc.cont?.road_safe_payload_kg.toLocaleString()} kg）。`,
              )}
            </div>
          )}

          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>{t4(locale, "Kod", "Code", "Code", "柜型代码")}</th>
                  <th>{t4(locale, "İç Ölçüler (mm)", "Internal (mm)", "Innenmaße (mm)", "内部尺寸 (mm)")}</th>
                  <th>{t4(locale, "Pratik CBM", "Practical CBM", "Nutz-CBM", "实用CBM")}</th>
                  <th>{t4(locale, "Karayolu / Maks Yük", "Road / Max Payload", "Straße / Max. Zuladung", "公路安全/最大载重")}</th>
                  <th>EUR / Ind / US</th>
                </tr>
              </thead>
              <tbody>
                {containers.map((c) => (
                  <tr key={c.code}>
                    <td><span className={s.codeBadge}>{c.code}</span></td>
                    <td>{c.internal_length_mm} × {c.internal_width_mm} × {c.internal_height_mm}</td>
                    <td><strong>{c.practical_cbm_min}–{c.practical_cbm_max}</strong> ({c.theoretical_cbm})</td>
                    <td>{(c.road_safe_payload_kg / 1000).toFixed(1)}t / {(c.max_payload_kg / 1000).toFixed(1)}t</td>
                    <td>{c.euro_pallets_practical} / {c.industrial_pallets_practical} / {c.us_gma_pallets_floor_max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className={s.formGrid}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-lot`}>
                {t4(locale, "Toplam Sipariş / Parti Adedi", "Total Order / Lot Quantity", "Losgröße (Stück)", "订单总批量 (件)")}
              </label>
              <input id={`${uid}-lot`} type="number" min={2} className={s.input} value={lotSize} onChange={(e) => setLotSize(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-lvl`}>
                {t4(locale, "ISO 2859-1 Muayene Seviyesi", "Inspection Level", "Prüfniveau", "检验水平")}
              </label>
              <select id={`${uid}-lvl`} className={s.select} value={level} onChange={(e) => setLevel(e.target.value as typeof level)}>
                <option value="gii">General Level II (Standard PSI)</option>
                <option value="gi">General Level I (Reduced)</option>
                <option value="giii">General Level III (Tightened)</option>
                <option value="s1">Special Level S-1 (Destructive)</option>
                <option value="s2">Special Level S-2</option>
                <option value="s3">Special Level S-3</option>
                <option value="s4">Special Level S-4</option>
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-maj`}>
                Major AQL / Minor AQL
              </label>
              <div className={s.actionRow}>
                <select id={`${uid}-maj`} className={s.select} value={majAql} onChange={(e) => setMajAql(e.target.value)} style={{ flex: 1 }}>
                  {["0.65", "1.0", "1.5", "2.5", "4.0"].map((v) => (
                    <option key={v} value={v}>Major {v}</option>
                  ))}
                </select>
                <select aria-label="Minor AQL" className={s.select} value={minAql} onChange={(e) => setMinAql(e.target.value)} style={{ flex: 1 }}>
                  {["1.5", "2.5", "4.0", "6.5"].map((v) => (
                    <option key={v} value={v}>Minor {v}</option>
                  ))}
                </select>
                <select aria-label="Critical AQL" className={s.select} value={critAql} onChange={(e) => setCritAql(e.target.value)} style={{ flex: 1 }}>
                  <option value="0">Crit 0</option>
                  <option value="0.065">Crit 0.065</option>
                  <option value="0.10">Crit 0.10</option>
                </select>
              </div>
            </div>
          </div>

          <div className={`${s.kpiGrid} ${s.kpiGrid4}`}>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{t4(locale, "Numune Harf Kodu", "Sample Code Letter", "Kennbuchstabe", "样本字码")}</span>
              <span className={s.kpiValue}>{aqlCalc.codeLetter}</span>
              <span className={s.kpiSub}>{aqlCalc.bracket?.label}</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>Critical ({critAql})</span>
              <span className={s.kpiValue}>
                Ac {aqlCalc.crit?.accept_max ?? 0} / Re {aqlCalc.crit?.reject_min ?? 1}
              </span>
              <span className={s.kpiSub}>n = {aqlCalc.crit?.effective_sample_size ?? "-"}</span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>Major ({majAql})</span>
              <span className={s.kpiValue}>
                Ac {aqlCalc.maj?.accept_max ?? "-"} / Re {aqlCalc.maj?.reject_min ?? "-"}
              </span>
              <span className={s.kpiSub}>
                n = {aqlCalc.maj?.effective_sample_size ?? "-"} ({aqlCalc.maj?.effective_code_letter})
              </span>
            </div>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>Minor ({minAql})</span>
              <span className={s.kpiValue}>
                Ac {aqlCalc.min?.accept_max ?? "-"} / Re {aqlCalc.min?.reject_min ?? "-"}
              </span>
              <span className={s.kpiSub}>
                n = {aqlCalc.min?.effective_sample_size ?? "-"} ({aqlCalc.min?.effective_code_letter})
              </span>
            </div>
          </div>
        </>
      )}

      <RadarSubscribeCard
        locale={locale}
        toolSlug={toolSlug}
        defaultWatchedCode={tab === "cbm" ? selectedCont : `AQL-${aqlCalc.codeLetter}-LOT-${lotSize}`}
        contextSummary={
          tab === "cbm"
            ? `${cartonQty} cartons (${lenCm}x${widCm}x${heiCm}cm, ${cbmCalc.totalCbm.toFixed(2)} CBM, ${cbmCalc.totalKg}kg) -> ${cbmCalc.unitsNeeded}x ${selectedCont}`
            : `Lot ${lotSize} pcs (${level.toUpperCase()} Letter ${aqlCalc.codeLetter}) -> Maj(${majAql}) Ac=${aqlCalc.maj?.accept_max}/Re=${aqlCalc.maj?.reject_min}`
        }
      />
    </div>
  );
}

// ============================================================================
// TOOL 02: TEDARİKÇİ SİCİL (USCC / VKN / EIN / DUNS) & PROFORMA IBAN DOĞRULAMA
// ============================================================================
export function ToolSupplierRegistry({
  locale,
  toolSlug,
  initial,
}: {
  locale: RadarLocale;
  toolSlug: string;
  initial: RadarToolDataMap["supplier-registry"];
}) {
  const uid = useId();
  const [cnRegions, setCnRegions] = useState<CnUsccRegion[]>(initial.cnRegions);
  const [rules, setRules] = useState<SupplierRegistryRule[]>(initial.registryRules);
  const [ibanRules, setIbanRules] = useState<IbanCountryRule[]>(initial.ibanRules);
  const [liveSynced, setLiveSynced] = useState(false);

  const [tab, setTab] = useState<"tax" | "iban">("tax");
  const [selectedRuleCode, setSelectedRuleCode] = useState("CN_USCC");
  const [taxInput, setTaxInput] = useState("91330200MA2812345X");

  // Pick real valid sample from initial rules on first render
  const activeRule = useMemo(
    () => rules.find((r) => r.rule_code === selectedRuleCode) ?? rules[0],
    [rules, selectedRuleCode],
  );

  useEffect(() => {
    if (activeRule?.sample_valid) {
      setTaxInput(activeRule.sample_valid);
    }
  }, [activeRule?.rule_code, activeRule?.sample_valid]);

  const [supplierCountry, setSupplierCountry] = useState("CN");
  const [ibanInput, setIbanInput] = useState("TR330006100519786457841326");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchRadarCollection<CnUsccRegion>("cn_uscc_regions", { perPage: 200 }),
      fetchRadarCollection<SupplierRegistryRule>("supplier_registry_rules", { perPage: 50 }),
      fetchRadarCollection<IbanCountryRule>("iban_country_rules", { perPage: 100 }),
    ]).then(([reg, rl, ib]) => {
      if (!active) return;
      if (reg && reg.length > 0) setCnRegions(reg);
      if (rl && rl.length > 0) setRules(rl);
      if (ib && ib.length > 0) setIbanRules(ib);
      if (reg || rl || ib) setLiveSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const taxEval = useMemo(() => {
    const clean = taxInput.trim();
    if (!activeRule || !clean) return null;
    const regexOk = new RegExp(activeRule.pattern_regex).test(clean.toUpperCase().replace(/\s+/g, ""));
    let checksumOk = regexOk;
    let usccDetail: ReturnType<typeof verifyChinaUscc> | null = null;
    let matchedRegion: CnUsccRegion | undefined;

    if (activeRule.rule_code.startsWith("CN_USCC")) {
      usccDetail = verifyChinaUscc(clean);
      checksumOk = usccDetail.validFormat && usccDetail.validChecksum;
      matchedRegion =
        cnRegions.find((r) => r.region_code === usccDetail?.districtCode) ??
        cnRegions.find((r) => r.region_code === usccDetail?.cityCode) ??
        cnRegions.find((r) => r.region_code === usccDetail?.provinceCode);
    } else if (activeRule.checksum_algorithm === "TR_VKN_MOD10") {
      checksumOk = verifyTurkishVkn(clean);
    } else if (activeRule.checksum_algorithm === "TR_TCKN_MOD10_11") {
      checksumOk = verifyTurkishTckn(clean);
    } else if (activeRule.checksum_algorithm.startsWith("RU_INN")) {
      checksumOk = verifyRussianInn(clean);
    }

    return { regexOk, checksumOk, usccDetail, matchedRegion };
  }, [taxInput, activeRule, cnRegions]);

  const ibanEval = useMemo(() => {
    const res = verifyIbanMod97(ibanInput);
    const bankRule = ibanRules.find((x) => x.country_code === res.countryCode);
    const supRule = ibanRules.find((x) => x.country_code === supplierCountry);
    const lengthOk = bankRule?.uses_iban ? res.normalized.length === bankRule.iban_length : false;
    const countryMismatch = res.countryCode.length === 2 && res.countryCode !== supplierCountry;
    return { ...res, bankRule, supRule, lengthOk, countryMismatch };
  }, [ibanInput, supplierCountry, ibanRules]);

  return (
    <div className={s.shell}>
      <div className={s.statusBar}>
        <span>
          <span className={s.statusDot} />
          <strong>
            {liveSynced
              ? t4(locale, "Canlı Sicil & IBAN Havuzu Aktif", "Live Registry & IBAN Pool Active", "Live-Registerdatenbank aktiv", "实时工商与IBAN核验库已连接")
              : t4(locale, "Doğrulanmış Sicil Kuralları Hazır", "Verified Registry Rules Ready", "Geprüfte Registerregeln bereit", "验证规则已就绪")}
          </strong>{" "}
          · {cnRegions.length} CN {t4(locale, "Bölge", "Regions", "Regionen", "行政区")} · {rules.length} {t4(locale, "Sicil Kuralı", "Tax Rules", "Registerregeln", "税号规则")} · {ibanRules.length} {t4(locale, "Ülke", "Countries", "Länder", "国家")}
        </span>
        <span className={s.statusMeta}>radar-api.bdimexport.com</span>
      </div>

      <div className={s.tabs} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "tax"}
          className={`${s.tabBtn} ${tab === "tax" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("tax")}
        >
          <ShieldCheck aria-hidden="true" className={s.iconSm} />
          <span>{t4(locale, "1. Tedarikçi Sicil / USCC / VKN Doğrulama", "1. Supplier Registry / China USCC Verifier", "1. Handelsregister / China-USCC", "1. 企业税号 / 18位信用代码核验")}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "iban"}
          className={`${s.tabBtn} ${tab === "iban" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("iban")}
        >
          <ShieldAlert aria-hidden="true" className={s.iconSm} />
          <span>{t4(locale, "2. Proforma IBAN & Ülke Uyumsuzluk Testi", "2. Proforma IBAN & Country Mismatch Check", "2. Proforma-IBAN & Länderabgleich", "2. 形式发票IBAN与离岸账户风控")}</span>
        </button>
      </div>

      {tab === "tax" ? (
        <>
          <div className={s.formGrid2}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-rule`}>
                {t4(locale, "Ülke & Sicil / Vergi Numarası Türü", "Country & Registry Standard", "Land & Registerstandard", "国家与税号标准")}
              </label>
              <select
                id={`${uid}-rule`}
                className={s.select}
                value={selectedRuleCode}
                onChange={(e) => setSelectedRuleCode(e.target.value)}
              >
                {rules.map((r) => (
                  <option key={r.rule_code} value={r.rule_code}>
                    [{r.country_code}] {r.id_type} ({r.checksum_algorithm})
                  </option>
                ))}
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-tax`}>
                {t4(locale, "Sorgulanacak Sicil / Vergi Kodu", "Enter Registration / Tax ID", "Registernummer eingeben", "输入待核验的税号/信用代码")}
              </label>
              <input
                id={`${uid}-tax`}
                type="text"
                className={s.input}
                value={taxInput}
                onChange={(e) => setTaxInput(e.target.value)}
              />
              {activeRule && (
                <span className={s.hint}>
                  {t4(locale, "Örnek geçerli kod:", "Sample valid ID:", "Beispiel:", "标准示例：")} {activeRule.sample_valid}
                </span>
              )}
            </div>
          </div>

          {taxEval && activeRule && (
            <div className={taxEval.checksumOk ? s.verdictOk : s.verdictDanger} role="status">
              <strong>
                {taxEval.checksumOk ? (
                  <>
                    <CheckCircle2 aria-hidden="true" className={s.iconSm} />{" "}
                    {t4(
                      locale,
                      `GEÇERLİ FORMAT & SAĞLAMA (${activeRule.checksum_algorithm})`,
                      `VALID FORMAT & MATHEMATICAL CHECKSUM (${activeRule.checksum_algorithm})`,
                      `GÜLTIGES FORMAT & PRÜFSUMME (${activeRule.checksum_algorithm})`,
                      `格式与数学校验位通过 (${activeRule.checksum_algorithm})`,
                    )}
                  </>
                ) : (
                  <>
                    <AlertTriangle aria-hidden="true" className={s.iconSm} />{" "}
                    {t4(
                      locale,
                      "GEÇERSİZ KONTROL BASAMAĞI VEYA HATALI FORMAT! Ödeme yapmadan önce resmi sicil belgesini isteyin.",
                      "INVALID CHECKSUM OR FORMAT! Do not wire funds until official registry documents are verified.",
                      "UNGÜLTIGE PRÜFSUMME ODER FORMAT! Vor einer Zahlung Handelsregisterauszug prüfen.",
                      "校验位错误或格式不符！打款前请务必核实官方营业执照原件。",
                    )}
                  </>
                )}
              </strong>
              <p style={{ margin: 0 }}>
                {locale === "tr" ? activeRule.guidance_tr : activeRule.guidance_en}
              </p>
              {taxEval.usccDetail?.validFormat && (
                <p style={{ margin: 0 }}>
                  <strong>{t4(locale, "Çin USCC Çözümlemesi:", "China USCC Breakdown:", "China-USCC-Analyse:", "中国18位代码解析：")}</strong>{" "}
                  {taxEval.usccDetail.entityTypeCode === "individual_workshop"
                    ? t4(locale, "⚠️ Önek 92 = Şahıs İşletmesi / Bireysel Atölye (Tüzel fabrika değil!)", "⚠️ Prefix 92 = Individual Workshop (Not a corporate factory!)", "⚠️ Präfix 92 = Einzelgewerbe (Keine Kapitalgesellschaft!)", "⚠️ 92开头 = 个体工商户（非有限责任公司工厂）")
                    : t4(locale, "✓ Önek 91 = Tüzel Ticaret / Üretim Şirketi", "✓ Prefix 91 = Registered Commercial/Manufacturing Enterprise", "✓ Präfix 91 = Eingetragene Gesellschaft", "✓ 91开头 = 企业法人")}
                  {taxEval.matchedRegion && (
                    <>
                      {" · "}
                      <strong>
                        {taxEval.matchedRegion.name_zh} ({locale === "tr" ? taxEval.matchedRegion.name_tr : taxEval.matchedRegion.name_en})
                      </strong>{" "}
                      — {locale === "tr" ? taxEval.matchedRegion.industrial_clusters_tr : taxEval.matchedRegion.industrial_clusters_en} (
                      {t4(locale, "Aracı/Komisyoncu Riski:", "Trading-Company Risk:", "Händlerrisiko:", "贸易商比例风险:")}{" "}
                      <span className={s.codeBadge}>{taxEval.matchedRegion.trading_intermediary_risk.toUpperCase()}</span>)
                    </>
                  )}
                </p>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          <div className={s.formGrid2}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-supc`}>
                {t4(locale, "Faturayı Kesen Tedarikçi Ülkesi", "Supplier / Invoice Country", "Land des Lieferanten", "开票供应商所在国家")}
              </label>
              <select
                id={`${uid}-supc`}
                className={s.select}
                value={supplierCountry}
                onChange={(e) => setSupplierCountry(e.target.value)}
              >
                {ibanRules.map((c) => (
                  <option key={c.country_code} value={c.country_code}>
                    [{c.country_code}] {locale === "tr" ? c.country_name_tr : c.country_name_en} ({c.uses_iban ? `IBAN ${c.iban_length}` : c.local_routing_system})
                  </option>
                ))}
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-iban`}>
                {t4(locale, "Proforma Faturadaki IBAN Numarası", "Proforma Invoice IBAN", "IBAN auf der Proforma-Rechnung", "形式发票上的IBAN账号")}
              </label>
              <input
                id={`${uid}-iban`}
                type="text"
                className={s.input}
                value={ibanInput}
                onChange={(e) => setIbanInput(e.target.value)}
              />
            </div>
          </div>

          <div
            className={
              !ibanEval.validMod97 || !ibanEval.lengthOk
                ? s.verdictDanger
                : ibanEval.countryMismatch
                  ? s.verdictWarn
                  : s.verdictOk
            }
            role="status"
          >
            <strong>
              {ibanEval.validMod97 && ibanEval.lengthOk
                ? t4(locale, "✓ ISO 13616 Mod-97 IBAN Sağlaması Doğru", "✓ Valid ISO 13616 Mod-97 IBAN Checksum", "✓ Gültige ISO-13616-Mod-97-IBAN", "✓ ISO 13616 Mod-97 IBAN校验位有效")
                : t4(locale, "✕ GEÇERSİZ IBAN VEYA UZUNLUK HATASI!", "✕ INVALID IBAN CHECKSUM OR LENGTH!", "✕ UNGÜLTIGE IBAN ODER LÄNGE!", "✕ IBAN校验位或长度无效！")}
            </strong>
            {ibanEval.countryMismatch && (
              <p style={{ margin: 0 }}>
                <strong>
                  <AlertTriangle aria-hidden="true" className={s.iconSm} />{" "}
                  {t4(
                    locale,
                    `ÜLKE UYUMSUZLUĞU ALARMI: Tedarikçi ülkesi [${supplierCountry}] iken banka IBAN ülkesi [${ibanEval.countryCode}]!`,
                    `CROSS-BORDER BENEFICIARY ALERT: Supplier is in [${supplierCountry}], but IBAN belongs to [${ibanEval.countryCode}]!`,
                    `LÄNDERABWEICHUNG: Lieferant sitzt in [${supplierCountry}], IBAN stammt aus [${ibanEval.countryCode}]!`,
                    `跨国收款预警：供应商位于 [${supplierCountry}]，但收款IBAN归属国为 [${ibanEval.countryCode}]！`,
                  )}
                </strong>{" "}
                {ibanEval.supRule && !ibanEval.supRule.uses_iban
                  ? ibanEval.supRule.compliance_note_tr
                  : ibanEval.bankRule?.compliance_note_tr}
              </p>
            )}
          </div>
        </>
      )}

      <RadarSubscribeCard
        locale={locale}
        toolSlug={toolSlug}
        defaultWatchedCode={tab === "tax" ? taxInput : `${supplierCountry}->${ibanEval.countryCode}`}
        contextSummary={
          tab === "tax"
            ? `Supplier Tax Check [${selectedRuleCode}]: ${taxInput} (Checksum=${taxEval?.checksumOk ? "PASS" : "FAIL"})`
            : `IBAN Anti-Fraud Check: Supplier=${supplierCountry}, IBAN=${ibanEval.normalized.slice(0, 8)}... (Mod97=${ibanEval.validMod97}, Mismatch=${ibanEval.countryMismatch})`
        }
      />
    </div>
  );
}

"use client";
// Etkileşimli B2B Mühendislik Hesaplayıcıları: Sac Ağırlık, Boru/Profil Ağırlık ve Daire Testere Çevresel Hız (m/s).
import { useId, useMemo, useState } from "react";
import { ArrowDownRight, Calculator } from "lucide-react";
import { markCalculatorUsed, trackMetalEvent } from "../attribution";
import type { MetalLocaleUi } from "@/lib/seo/metal/types";
import s from "./metal.module.css";

const SHEET_DENSITIES = [
  { id: "steel", label: "S235 / S355 (7.85 g/cm³)", density: 7.85 },
  { id: "ss", label: "AISI 304 / 316L (7.93 g/cm³)", density: 7.93 },
  { id: "alu", label: "AlMg3 / 5754 / 6061 (2.70 g/cm³)", density: 2.7 },
  { id: "brass", label: "Brass CuZn37 (8.50 g/cm³)", density: 8.5 },
  { id: "copper", label: "Copper Cu-ETP (8.96 g/cm³)", density: 8.96 },
] as const;

export default function MetalCalculators({
  ui,
  defaultTab = "sheet",
}: {
  ui: MetalLocaleUi;
  defaultTab?: "sheet" | "tube" | "saw";
}) {
  const uid = useId();
  const [tab, setTab] = useState<"sheet" | "tube" | "saw">(defaultTab);

  // Sheet calculator state
  const [matId, setMatId] = useState<string>("steel");
  const [widthMm, setWidthMm] = useState<number>(1500);
  const [lengthMm, setLengthMm] = useState<number>(3000);
  const [thickMm, setThickMm] = useState<number>(3);
  const [sheetQty, setSheetQty] = useState<number>(50);

  // Tube calculator state
  const [profileType, setProfileType] = useState<"round" | "box">("box");
  const [outerMm, setOuterMm] = useState<number>(60);
  const [sideBMm, setSideBMm] = useState<number>(40);
  const [wallMm, setWallMm] = useState<number>(3);
  const [tubeLenMm, setTubeLenMm] = useState<number>(6000);
  const [tubeQty, setTubeQty] = useState<number>(100);

  // Saw blade RPM & speed calculator state
  const [bladeDiaMm, setBladeDiaMm] = useState<number>(350);
  const [rpm, setRpm] = useState<number>(3600);

  const sheetResult = useMemo(() => {
    const d = SHEET_DENSITIES.find((x) => x.id === matId)?.density ?? 7.85;
    const volCm3 = (Math.max(1, widthMm) / 10) * (Math.max(1, lengthMm) / 10) * (Math.max(0.1, thickMm) / 10);
    const unitKg = (volCm3 * d) / 1000;
    const totalKg = unitKg * Math.max(1, sheetQty);
    const pallets = Math.max(1, Math.ceil(totalKg / 1200));
    return { unitKg: unitKg.toFixed(2), totalKg: totalKg.toFixed(1), pallets };
  }, [matId, widthMm, lengthMm, thickMm, sheetQty]);

  const tubeResult = useMemo(() => {
    const t = Math.max(0.5, wallMm);
    const lenM = Math.max(0.1, tubeLenMm / 1000);
    let kgPerM = 0;
    if (profileType === "round") {
      const od = Math.max(t * 2 + 1, outerMm);
      kgPerM = (od - t) * t * 0.02466;
    } else {
      const a = Math.max(t * 2 + 1, outerMm);
      const b = Math.max(t * 2 + 1, sideBMm);
      const areaMm2 = 2 * t * (a + b - 2 * t);
      kgPerM = areaMm2 * 0.00785;
    }
    const unitKg = kgPerM * lenM;
    const totalKg = unitKg * Math.max(1, tubeQty);
    const bars6m = Math.ceil((tubeLenMm * Math.max(1, tubeQty)) / 6000);
    return { unitKg: unitKg.toFixed(2), totalKg: totalKg.toFixed(1), bars6m };
  }, [profileType, outerMm, sideBMm, wallMm, tubeLenMm, tubeQty]);

  const sawResult = useMemo(() => {
    const d = Math.max(80, bladeDiaMm);
    const r = Math.max(500, rpm);
    const speedMs = (Math.PI * d * r) / 60000;
    const optimal = speedMs >= 45 && speedMs <= 90;
    return { speedMs: speedMs.toFixed(1), optimal };
  }, [bladeDiaMm, rpm]);

  function handleTransfer() {
    markCalculatorUsed();
    let summary = "";
    if (tab === "sheet") {
      summary = `Sheet Spec: ${matId.toUpperCase()} · ${widthMm}x${lengthMm}x${thickMm}mm · Qty ${sheetQty} (~${sheetResult.totalKg} kg, ${sheetResult.pallets} pallets)`;
    } else if (tab === "tube") {
      summary = `Tube Spec: ${profileType === "round" ? `OD ${outerMm}mm` : `${outerMm}x${sideBMm}mm`} x ${wallMm}mm · L=${tubeLenMm}mm · Qty ${tubeQty} (~${tubeResult.totalKg} kg)`;
    } else {
      summary = `Saw Blade Spec: Ø${bladeDiaMm}mm @ ${rpm} RPM (${sawResult.speedMs} m/s)`;
    }
    trackMetalEvent("metal_calculator_use", {
      locale: ui.locale,
      calc_type: tab,
      material: tab === "sheet" ? matId : "steel",
    });
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("bdim-metal-calc-transfer", { detail: { summary, tab } }));
      const rfqEl = document.getElementById("metal-rfq");
      rfqEl?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className={s.calcCard} id="metal-calculator">
      <div className={s.tabRow} role="tablist" aria-label={ui.calcTitle}>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "sheet"}
          className={`${s.tabBtn} ${tab === "sheet" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("sheet")}
        >
          <Calculator aria-hidden="true" className={s.badgeIcon} />
          <span>{ui.calcTabs.sheet}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "tube"}
          className={`${s.tabBtn} ${tab === "tube" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("tube")}
        >
          <Calculator aria-hidden="true" className={s.badgeIcon} />
          <span>{ui.calcTabs.tube}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "saw"}
          className={`${s.tabBtn} ${tab === "saw" ? s.tabBtnActive : ""}`}
          onClick={() => setTab("saw")}
        >
          <Calculator aria-hidden="true" className={s.badgeIcon} />
          <span>{ui.calcTabs.saw}</span>
        </button>
      </div>

      {tab === "sheet" && (
        <div>
          <div className={s.fieldGrid}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-mat`}>{ui.calcFields.material}</label>
              <select id={`${uid}-mat`} className={s.select} value={matId} onChange={(e) => setMatId(e.target.value)}>
                {SHEET_DENSITIES.map((m) => (
                  <option key={m.id} value={m.id}>{m.label}</option>
                ))}
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-w`}>{ui.calcFields.widthMm}</label>
              <input id={`${uid}-w`} type="number" min={10} className={s.input} value={widthMm} onChange={(e) => setWidthMm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-l`}>{ui.calcFields.lengthMm}</label>
              <input id={`${uid}-l`} type="number" min={10} className={s.input} value={lengthMm} onChange={(e) => setLengthMm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-t`}>{ui.calcFields.thicknessMm}</label>
              <input id={`${uid}-t`} type="number" step="0.5" min={0.5} className={s.input} value={thickMm} onChange={(e) => setThickMm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-q`}>{ui.calcFields.qty}</label>
              <input id={`${uid}-q`} type="number" min={1} className={s.input} value={sheetQty} onChange={(e) => setSheetQty(Number(e.target.value))} />
            </div>
          </div>
          <div className={s.resultBand}>
            <div className={s.resultMetrics}>
              <div className={s.metricItem}>
                <span className={s.metricVal}>{sheetResult.unitKg} kg</span>
                <span className={s.metricLbl}>{ui.calcFields.unitWeightKg}</span>
              </div>
              <div className={s.metricItem}>
                <span className={s.metricVal}>{sheetResult.totalKg} kg</span>
                <span className={s.metricLbl}>{ui.calcFields.totalWeightKg}</span>
              </div>
              <div className={s.metricItem}>
                <span className={s.metricVal}>{sheetResult.pallets}</span>
                <span className={s.metricLbl}>{ui.calcFields.estPallets}</span>
              </div>
            </div>
            <button type="button" className={s.primaryBtn} onClick={handleTransfer}>
              <span>{ui.calcFields.transferBtn}</span>
              <ArrowDownRight aria-hidden="true" className={s.badgeIcon} />
            </button>
          </div>
        </div>
      )}

      {tab === "tube" && (
        <div>
          <div className={s.fieldGrid}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-pt`}>{ui.calcFields.profileType}</label>
              <select
                id={`${uid}-pt`}
                className={s.select}
                value={profileType}
                onChange={(e) => setProfileType(e.target.value as "round" | "box")}
              >
                <option value="box">{ui.calcFields.boxOpt}</option>
                <option value="round">{ui.calcFields.roundOpt}</option>
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-od`}>{ui.calcFields.outerMm}</label>
              <input id={`${uid}-od`} type="number" min={10} className={s.input} value={outerMm} onChange={(e) => setOuterMm(Number(e.target.value))} />
            </div>
            {profileType === "box" && (
              <div className={s.field}>
                <label className={s.label} htmlFor={`${uid}-sb`}>{ui.calcFields.sideBMm}</label>
                <input id={`${uid}-sb`} type="number" min={10} className={s.input} value={sideBMm} onChange={(e) => setSideBMm(Number(e.target.value))} />
              </div>
            )}
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-wall`}>{ui.calcFields.wallMm}</label>
              <input id={`${uid}-wall`} type="number" step="0.5" min={0.8} className={s.input} value={wallMm} onChange={(e) => setWallMm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-tlen`}>{ui.calcFields.lengthMm}</label>
              <input id={`${uid}-tlen`} type="number" min={100} className={s.input} value={tubeLenMm} onChange={(e) => setTubeLenMm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-tqty`}>{ui.calcFields.qty}</label>
              <input id={`${uid}-tqty`} type="number" min={1} className={s.input} value={tubeQty} onChange={(e) => setTubeQty(Number(e.target.value))} />
            </div>
          </div>
          <div className={s.resultBand}>
            <div className={s.resultMetrics}>
              <div className={s.metricItem}>
                <span className={s.metricVal}>{tubeResult.unitKg} kg</span>
                <span className={s.metricLbl}>{ui.calcFields.unitWeightKg}</span>
              </div>
              <div className={s.metricItem}>
                <span className={s.metricVal}>{tubeResult.totalKg} kg</span>
                <span className={s.metricLbl}>{ui.calcFields.totalWeightKg}</span>
              </div>
              <div className={s.metricItem}>
                <span className={s.metricVal}>{tubeResult.bars6m}</span>
                <span className={s.metricLbl}>{ui.calcFields.bars6m}</span>
              </div>
            </div>
            <button type="button" className={s.primaryBtn} onClick={handleTransfer}>
              <span>{ui.calcFields.transferBtn}</span>
              <ArrowDownRight aria-hidden="true" className={s.badgeIcon} />
            </button>
          </div>
        </div>
      )}

      {tab === "saw" && (
        <div>
          <div className={s.fieldGrid}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-dia`}>{ui.calcFields.bladeDiaMm}</label>
              <input id={`${uid}-dia`} type="number" min={80} max={600} className={s.input} value={bladeDiaMm} onChange={(e) => setBladeDiaMm(Number(e.target.value))} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-rpm`}>{ui.calcFields.rpm}</label>
              <input id={`${uid}-rpm`} type="number" min={500} max={24000} step={100} className={s.input} value={rpm} onChange={(e) => setRpm(Number(e.target.value))} />
            </div>
          </div>
          <div className={s.resultBand}>
            <div className={s.resultMetrics}>
              <div className={s.metricItem}>
                <span className={s.metricVal}>{sawResult.speedMs} m/s</span>
                <span className={s.metricLbl}>{ui.calcFields.cuttingSpeedMs}</span>
              </div>
              <div className={s.metricItem}>
                <span className={s.metricVal}>{sawResult.optimal ? ui.calcFields.zoneOptimal : ui.calcFields.zoneCheck}</span>
                <span className={s.metricLbl}>{ui.calcFields.speedZone}</span>
              </div>
            </div>
            <button type="button" className={s.primaryBtn} onClick={handleTransfer}>
              <span>{ui.calcFields.transferBtn}</span>
              <ArrowDownRight aria-hidden="true" className={s.badgeIcon} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

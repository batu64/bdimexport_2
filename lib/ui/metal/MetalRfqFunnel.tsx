"use client";
// 3 Adımlı B2B Metal & Kesici Takım CAD/NDA RFQ Dönüşüm Hunisi + Ref-ID + First-Touch Atıf + GA4/Clarity.
import { useEffect, useId, useMemo, useState } from "react";
import { Check, CheckCircle2, Copy, FileCode2, Mail, MessageCircle, Send, ShieldCheck } from "lucide-react";
import { captureAttribution, generateMetalRefCode, trackMetalEvent, type AttributionState } from "../attribution";
import { OFFICIAL_EMAIL, OFFICIAL_WHATSAPP_WA } from "../entities";
import type { MetalLocaleUi, MetalPageKey } from "@/lib/seo/metal/types";
import s from "./metal.module.css";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";

export type RfqOptionItem = {
  key: MetalPageKey;
  label: string;
};

export default function MetalRfqFunnel({
  ui,
  options,
  defaultOption,
  pagePath,
}: {
  ui: MetalLocaleUi;
  options: RfqOptionItem[];
  defaultOption: MetalPageKey;
  pagePath: string;
}) {
  const uid = useId();
  const [selected, setSelected] = useState<MetalPageKey[]>([defaultOption]);
  const [material, setMaterial] = useState<string>(ui.rfqSteps.materials[0] ?? "S235 / S355");
  const [series, setSeries] = useState<string>(ui.rfqSteps.series[0] ?? "Small Series");
  const [incoterm, setIncoterm] = useState<string>(ui.rfqSteps.incoterms[0] ?? "DAP Europe (A.TR 0%)");
  const [country, setCountry] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [cadFileName, setCadFileName] = useState<string>("");
  const [nda, setNda] = useState<boolean>(true);
  const [notes, setNotes] = useState<string>("");
  const [refCode, setRefCode] = useState<string>("");
  const [attr, setAttr] = useState<AttributionState | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [deckEmail, setDeckEmail] = useState<string>("");
  const [deckSent, setDeckSent] = useState<boolean>(false);

  useEffect(() => {
    const a = captureAttribution(ui.locale);
    setAttr(a);
    setRefCode(generateMetalRefCode(ui.locale));

    function onCalcTransfer(ev: Event) {
      const custom = ev as CustomEvent<{ summary?: string; tab?: string }>;
      if (custom.detail?.summary) {
        setNotes((prev) => (prev ? `${custom.detail.summary}\n${prev}` : custom.detail.summary ?? ""));
      }
    }
    window.addEventListener("bdim-metal-calc-transfer", onCalcTransfer);
    return () => window.removeEventListener("bdim-metal-calc-transfer", onCalcTransfer);
  }, [ui.locale]);

  function toggleOption(key: MetalPageKey) {
    setSelected((prev) => {
      const next = prev.includes(key) ? (prev.length > 1 ? prev.filter((k) => k !== key) : prev) : [...prev, key];
      trackMetalEvent("metal_rfq_step_progress", {
        locale: ui.locale,
        step: 1,
        processes: next.join(","),
      });
      return next;
    });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setCadFileName(f.name);
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "file";
    trackMetalEvent(
      "metal_cad_attached",
      { locale: ui.locale, file_ext: ext, nda_checked: nda },
      "metal_cad_attached",
    );
  }

  const selectedLabels = useMemo(
    () =>
      selected
        .map((k) => options.find((o) => o.key === k)?.label ?? k)
        .join(", "),
    [selected, options],
  );

  const briefText = useMemo(() => {
    const lines = [
      `[${ui.rfqSteps.refPrefix}: ${refCode || "MTL-PENDING"}]`,
      `Processes / Tools: ${selectedLabels}`,
      `Material / App: ${material}`,
      `Series / Batch: ${series}`,
      `Incoterm: ${incoterm}`,
      country ? `Destination: ${country}` : "",
      company ? `Company: ${company}` : "",
      email ? `Email: ${email}` : "",
      cadFileName ? `Attached CAD/Drawing: ${cadFileName}` : "",
      `NDA Requested: ${nda ? "YES" : "NO"}`,
      notes ? `Specs / Notes: ${notes}` : "",
      `Entry Page: ${attr?.firstLandingPage || pagePath} | Source Page: ${pagePath}`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [ui.rfqSteps.refPrefix, refCode, selectedLabels, material, series, incoterm, country, company, email, cadFileName, nda, notes, attr, pagePath]);

  async function submitLead(channel: "form" | "email" | "whatsapp") {
    const code = refCode || generateMetalRefCode(ui.locale);
    if (!refCode) setRefCode(code);
    trackMetalEvent(
      "generate_lead",
      {
        lead_id: code,
        ref_code: code,
        locale: ui.locale,
        service: selected.join(","),
        channel,
        first_landing_page: attr?.firstLandingPage || pagePath,
      },
      "metal_lead",
    );
    if (API_BASE) {
      try {
        await fetch(`${API_BASE}/api/v1/leads`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            vertical: "metal",
            locale: ui.locale,
            source_page: pagePath,
            channel_pref: channel,
            ref_code: code,
            payload_json: {
              services: selected,
              material,
              series,
              incoterm,
              country,
              company,
              email,
              cadFileName,
              nda,
              notes,
              attribution: attr,
            },
          }),
        });
      } catch {
        // Static fallback: channel links remain active even without API_BASE
      }
    }
    setSubmitted(true);
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    void submitLead(ui.channelMode === "whatsapp_first" ? "whatsapp" : "email");
  }

  function openEmail() {
    void submitLead("email");
    const subj = `[${refCode}] Bdimexport RFQ — ${selectedLabels}`;
    const mailUrl = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(briefText)}`;
    window.location.href = mailUrl;
  }

  function openWhatsapp() {
    void submitLead("whatsapp");
    const waUrl = `${OFFICIAL_WHATSAPP_WA}?text=${encodeURIComponent(briefText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      trackMetalEvent("metal_rfq_copy", { locale: ui.locale, ref_code: refCode });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard restrictions
    }
  }

  function handleDeckRequest(e: React.FormEvent) {
    e.preventDefault();
    if (!deckEmail.trim()) return;
    trackMetalEvent("capability_deck_download", { locale: ui.locale, service: defaultOption });
    setDeckSent(true);
  }

  return (
    <div className={s.rfqCard} id="metal-rfq">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "var(--s-3)", marginBlockEnd: "var(--s-4)" }}>
        <span className={s.refBadge}>
          <ShieldCheck aria-hidden="true" className={s.badgeIcon} />
          <span>{ui.rfqSteps.refPrefix}: {refCode || "MTL-..."}</span>
        </span>
      </div>

      <form onSubmit={handleFormSubmit}>
        <p className={s.label} style={{ marginBlockEnd: "var(--s-2)" }}>{ui.rfqSteps.step1}</p>
        <div className={s.pillGrid}>
          {options.map((opt) => {
            const active = selected.includes(opt.key);
            return (
              <button
                key={opt.key}
                type="button"
                className={`${s.pillCheck} ${active ? s.pillCheckActive : ""}`}
                onClick={() => toggleOption(opt.key)}
                aria-pressed={active}
              >
                {active && <Check aria-hidden="true" className={s.badgeIcon} />}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <p className={s.label} style={{ marginBlockEnd: "var(--s-2)", marginBlockStart: "var(--s-4)" }}>{ui.rfqSteps.step2}</p>
        <div className={s.fieldGrid}>
          <div className={s.field}>
            <label className={s.label} htmlFor={`${uid}-mat`}>{ui.rfqSteps.materialLabel}</label>
            <select id={`${uid}-mat`} className={s.select} value={material} onChange={(e) => setMaterial(e.target.value)}>
              {ui.rfqSteps.materials.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div className={s.field}>
            <label className={s.label} htmlFor={`${uid}-ser`}>{ui.rfqSteps.seriesLabel}</label>
            <select id={`${uid}-ser`} className={s.select} value={series} onChange={(e) => setSeries(e.target.value)}>
              {ui.rfqSteps.series.map((sr) => <option key={sr} value={sr}>{sr}</option>)}
            </select>
          </div>
          <div className={s.field}>
            <label className={s.label} htmlFor={`${uid}-inc`}>{ui.rfqSteps.incotermLabel}</label>
            <select id={`${uid}-inc`} className={s.select} value={incoterm} onChange={(e) => setIncoterm(e.target.value)}>
              {ui.rfqSteps.incoterms.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
            </select>
          </div>
          <div className={s.field}>
            <label className={s.label} htmlFor={`${uid}-cnt`}>{ui.rfqSteps.countryLabel}</label>
            <input id={`${uid}-cnt`} type="text" className={s.input} value={country} onChange={(e) => setCountry(e.target.value)} placeholder="DE / FR / SE / US / SA" />
          </div>
        </div>

        <p className={s.label} style={{ marginBlockEnd: "var(--s-2)", marginBlockStart: "var(--s-6)" }}>{ui.rfqSteps.step3}</p>
        <div className={s.fieldGrid}>
          <div className={s.field}>
            <label className={s.label} htmlFor={`${uid}-co`}>{ui.rfqSteps.companyLabel}</label>
            <input id={`${uid}-co`} type="text" required className={s.input} value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
          <div className={s.field}>
            <label className={s.label} htmlFor={`${uid}-em`}>{ui.rfqSteps.emailLabel}</label>
            <input id={`${uid}-em`} type="email" required className={s.input} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" />
          </div>
          <div className={s.field}>
            <label className={s.label} htmlFor={`${uid}-cad`}>
              <FileCode2 aria-hidden="true" style={{ display: "inline", verticalAlign: "middle", marginInlineEnd: "var(--s-1)" }} className={s.badgeIcon} />
              {ui.rfqSteps.cadLabel}
            </label>
            <input
              id={`${uid}-cad`}
              type="file"
              accept=".dxf,.step,.stp,.dwg,.pdf,.iges,.igs"
              className={s.input}
              onChange={handleFileChange}
            />
          </div>
        </div>

        <div className={s.field} style={{ marginBlockStart: "var(--s-4)" }}>
          <label className={s.label} htmlFor={`${uid}-notes`}>{ui.rfqSteps.notesLabel}</label>
          <textarea id={`${uid}-notes`} rows={3} className={s.textarea} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>

        <div style={{ marginBlockStart: "var(--s-3)" }}>
          <label className={s.checkRow}>
            <input type="checkbox" checked={nda} onChange={(e) => setNda(e.target.checked)} />
            <span>{ui.rfqSteps.ndaLabel}</span>
          </label>
        </div>

        <div className={s.actionRow}>
          {ui.channelMode === "whatsapp_first" ? (
            <>
              <button type="button" className={s.primaryBtn} onClick={openWhatsapp}>
                <MessageCircle aria-hidden="true" className={s.badgeIcon} />
                <span>{ui.rfqSteps.waBtn}</span>
              </button>
              <button type="button" className={s.secondaryBtn} onClick={openEmail}>
                <Mail aria-hidden="true" className={s.badgeIcon} />
                <span>{ui.rfqSteps.emailBtn}</span>
              </button>
            </>
          ) : (
            <>
              <button type="button" className={s.primaryBtn} onClick={openEmail}>
                <Mail aria-hidden="true" className={s.badgeIcon} />
                <span>{ui.rfqSteps.emailBtn}</span>
              </button>
              <button type="button" className={s.secondaryBtn} onClick={openWhatsapp}>
                <MessageCircle aria-hidden="true" className={s.badgeIcon} />
                <span>{ui.rfqSteps.waBtn}</span>
              </button>
            </>
          )}
          <button type="submit" className={s.secondaryBtn}>
            <Send aria-hidden="true" className={s.badgeIcon} />
            <span>{ui.rfqSteps.submitBtn}</span>
          </button>
          <button type="button" className={s.secondaryBtn} onClick={copyBrief}>
            <Copy aria-hidden="true" className={s.badgeIcon} />
            <span>{copied ? ui.rfqSteps.copiedLabel : ui.rfqSteps.copyBtn}</span>
          </button>
        </div>

        {submitted && (
          <p className={s.refBadge} style={{ marginBlockStart: "var(--s-4)" }}>
            <CheckCircle2 aria-hidden="true" className={s.badgeIcon} />
            <span>{ui.rfqSteps.refPrefix}: {refCode}</span>
          </p>
        )}
      </form>

      <form className={s.microBox} onSubmit={handleDeckRequest}>
        <div>
          <p className={s.label}>{ui.rfqSteps.deckTitle}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s-2)", alignItems: "center" }}>
          <label className="visually-hidden" htmlFor={`${uid}-deck-em`}>{ui.rfqSteps.emailLabel}</label>
          <input
            id={`${uid}-deck-em`}
            type="email"
            required
            className={s.input}
            style={{ maxInlineSize: "16rem" }}
            value={deckEmail}
            onChange={(e) => setDeckEmail(e.target.value)}
            placeholder="name@company.com"
          />
          <button type="submit" className={s.secondaryBtn}>
            <span>{deckSent ? ui.rfqSteps.deckSent : ui.rfqSteps.deckBtn}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

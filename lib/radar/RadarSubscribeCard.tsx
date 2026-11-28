"use client";
// KVKK / GDPR Uyumlu Radar Mevzuat Alarmı & Nitelikli B2B Lead Kayıt Kutusu (radar-api.bdimexport.com -> radar_subscriptions)
import { useId, useState } from "react";
import Link from "next/link";
import { BellRing, CheckCircle2, MessageCircle } from "lucide-react";
import { OFFICIAL_WHATSAPP_WA } from "@/lib/ui/entities";
import { submitRadarSubscription } from "./api";
import type { RadarLocale } from "./types";
import s from "./radar.module.css";

interface SubscribeCopy {
  title: string;
  lead: string;
  emailLabel: string;
  companyLabel: string;
  phoneLabel: string;
  roleLabel: string;
  roles: { value: "importer_tr" | "exporter_manufacturer_tr" | "foreign_buyer" | "customs_broker" | "other"; label: string }[];
  watchLabel: string;
  channelLabel: string;
  consentPrefix: string;
  consentLinkLabel: string;
  consentLinkHref: string;
  submitLabel: string;
  submittingLabel: string;
  successMsg: string;
  errorMsg: string;
  waInstantLabel: string;
}

const COPY: Record<RadarLocale, SubscribeCopy> = {
  tr: {
    title: "Bu Sorgu İçin Ücretsiz Mevzuat Alarmı & Uzman Özeti Alın",
    lead: "İzlediğiniz GTİP kodu, CAS numarası veya ürün grubunda Resmi Gazete / AB TARIC / MRL değişikliği olduğunda veya sevkiyatınıza özel kontrol listesi için bildirim alın.",
    emailLabel: "Kurumsal E-posta *",
    companyLabel: "Firma Adı",
    phoneLabel: "WhatsApp / Telefon (Opsiyonel)",
    roleLabel: "Firma Profiliniz",
    roles: [
      { value: "importer_tr", label: "İthalatçı Firma (Türkiye)" },
      { value: "exporter_manufacturer_tr", label: "İhracatçı / Üretici (Türkiye)" },
      { value: "customs_broker", label: "Gümrük / Dış Ticaret Uzmanı" },
      { value: "foreign_buyer", label: "Uluslararası Alıcı / Tedarik" },
      { value: "other", label: "Diğer" },
    ],
    watchLabel: "İzlenecek GTİP / CAS / Ürün Kodu",
    channelLabel: "Bildirim Kanalı",
    consentPrefix: "İletişim bilgilerimin mevzuat alarmı ve B2B talep yanıtı amacıyla işlenmesini kabul ediyorum:",
    consentLinkLabel: "KVKK Açık Rıza Metni",
    consentLinkHref: "/kvkk-riza",
    submitLabel: "Radar Alarmını Kaydet",
    submittingLabel: "Kaydediliyor...",
    successMsg: "Kaydınız radar-api.bdimexport.com üzerine şifreli olarak alındı! Değişikliklerde ve ön analizde bilgilendirileceksiniz.",
    errorMsg: "Bağlantı kurulamadı. Lütfen e-posta adresinizi ve KVKK onay kutusunu kontrol edin veya WhatsApp hattımızdan yazın.",
    waInstantLabel: "Sonucu WhatsApp'tan Uzmana Sor",
  },
  en: {
    title: "Subscribe to Regulatory Alerts & Receive a Verified Desk Brief",
    lead: "Get notified whenever official EU TARIC, US Section 301, DG SANTE MRL, REACH SVHC, or Turkish TAREKS rules change for your watched HS / CAS codes.",
    emailLabel: "Work Email *",
    companyLabel: "Company Name",
    phoneLabel: "WhatsApp / Phone (Optional)",
    roleLabel: "Organization Role",
    roles: [
      { value: "foreign_buyer", label: "Global Importer / Brand Buyer" },
      { value: "exporter_manufacturer_tr", label: "Manufacturer / Exporter" },
      { value: "importer_tr", label: "Türkiye Importer" },
      { value: "customs_broker", label: "Customs / Compliance Specialist" },
      { value: "other", label: "Other" },
    ],
    watchLabel: "Watched HS / CAS / Product Codes",
    channelLabel: "Preferred Channel",
    consentPrefix: "I consent to Bdimexport processing my business contact details to deliver trade alerts and respond to my inquiry.",
    consentLinkLabel: "Smart RFQ & Privacy",
    consentLinkHref: "/en/rfq",
    submitLabel: "Activate Free Radar Alert",
    submittingLabel: "Saving...",
    successMsg: "Alert subscription saved to radar-api.bdimexport.com! Our trade intelligence desk will notify you of regulatory updates.",
    errorMsg: "Could not save subscription. Please verify your email and consent checkbox, or message our desk on WhatsApp.",
    waInstantLabel: "Send Result to Inspector on WhatsApp",
  },
  de: {
    title: "Kostenlosen Zoll- & Compliance-Alert für Ihre Abfrage aktivieren",
    lead: "Erhalten Sie eine Benachrichtigung bei Änderungen im EU-Amtsblatt (TARIC / CBAM / REACH / MRL) oder fordern Sie eine Vorabprüfung Ihrer Warengruppe an.",
    emailLabel: "Geschäftliche E-Mail *",
    companyLabel: "Unternehmen",
    phoneLabel: "WhatsApp / Telefon (optional)",
    roleLabel: "Unternehmensprofil",
    roles: [
      { value: "foreign_buyer", label: "Importeur / Einkauf (DACH & EU)" },
      { value: "exporter_manufacturer_tr", label: "Hersteller / Exporteur" },
      { value: "customs_broker", label: "Zoll- / Qualitätsmanagement" },
      { value: "other", label: "Sonstiges" },
    ],
    watchLabel: "Überwachte HS- / CAS- / Warencodes",
    channelLabel: "Kanal",
    consentPrefix: "Ich willige in die Verarbeitung meiner Angaben für Compliance-Hinweise und Rückfragen gemäß",
    consentLinkLabel: "Datenschutzerklärung ein",
    consentLinkHref: "/de/datenschutz",
    submitLabel: "Compliance-Alert aktivieren",
    submittingLabel: "Wird gespeichert …",
    successMsg: "Ihre Überwachungsanfrage wurde erfolgreich gespeichert.",
    errorMsg: "Speichern fehlgeschlagen. Bitte prüfen Sie E-Mail-Adresse und Einwilligung.",
    waInstantLabel: "Direkt per WhatsApp klären",
  },
  zh: {
    title: "订阅HS编码/法规变动预警或获取中文落地方案",
    lead: "当您关注的HS海关编码、TAREKS检验公报、欧盟CBAM或农残MRL发生变动时，第一时间通过邮件或微信/WhatsApp通知您。",
    emailLabel: "企业邮箱 *",
    companyLabel: "公司名称",
    phoneLabel: "微信号 / WhatsApp（选填）",
    roleLabel: "企业类型",
    roles: [
      { value: "foreign_buyer", label: "中国出口商 / 源头工厂" },
      { value: "importer_tr", label: "土耳其进口商 / 分销商" },
      { value: "customs_broker", label: "货代 / 清关合规机构" },
      { value: "other", label: "其他" },
    ],
    watchLabel: "关注的HS编码 / CAS号 / 产品",
    channelLabel: "首选通知方式",
    consentPrefix: "我同意 Bdimexport 处理上述商务联系信息以发送海关法规预警与专属方案说明：",
    consentLinkLabel: "联系与合规说明",
    consentLinkHref: "/zh#wechat",
    submitLabel: "免费开启法规预警",
    submittingLabel: "提交中...",
    successMsg: "预警订阅已加密保存至 radar-api.bdimexport.com！如需加急处理，请直接添加官方微信：bdimexport",
    errorMsg: "提交未完成，请检查邮箱格式并勾选同意框，或直接添加微信号 bdimexport。",
    waInstantLabel: "WhatsApp在线咨询",
  },
};

export default function RadarSubscribeCard({
  locale,
  toolSlug,
  defaultWatchedCode,
  contextSummary,
}: {
  locale: RadarLocale;
  toolSlug: string;
  defaultWatchedCode: string;
  contextSummary: string;
}) {
  const uid = useId();
  const c = COPY[locale];
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<SubscribeCopy["roles"][number]["value"]>(c.roles[0].value);
  const [watched, setWatched] = useState(defaultWatchedCode);
  const [channel, setChannel] = useState<"email" | "whatsapp" | "wechat">(locale === "zh" ? "wechat" : "email");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "saving" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !consent) {
      setStatus("err");
      return;
    }
    setStatus("saving");
    const codes = (watched || defaultWatchedCode)
      .split(/[,;\s]+/)
      .map((x) => x.trim())
      .filter(Boolean);
    const res = await submitRadarSubscription({
      email: email.trim(),
      company_name: company.trim() || undefined,
      whatsapp_phone: phone.trim() || undefined,
      company_role: role,
      tool_slug: toolSlug,
      locale,
      source_url: typeof window !== "undefined" ? window.location.pathname : `/${toolSlug}`,
      watched_hs_codes: codes,
      watched_items: [contextSummary],
      channel_pref: channel,
      consent_kvkk: true,
    });
    setStatus(res.ok ? "ok" : "err");
  }

  const waHref = `${OFFICIAL_WHATSAPP_WA}?text=${encodeURIComponent(`[Ticaret Radarı - ${toolSlug}] ${contextSummary}`)}`;

  return (
    <section className={s.subscribeBox} aria-labelledby={`${uid}-sub-title`}>
      <div>
        <h3 id={`${uid}-sub-title`} className={s.toolCardTitle}>
          <BellRing aria-hidden="true" className={s.iconSm} /> {c.title}
        </h3>
        <p className={s.toolCardDesc} style={{ marginBlockStart: "var(--s-1)" }}>
          {c.lead}
        </p>
      </div>

      {status === "ok" ? (
        <div className={s.verdictOk} role="status">
          <strong>
            <CheckCircle2 aria-hidden="true" className={s.iconSm} /> {c.successMsg}
          </strong>
        </div>
      ) : (
        <form onSubmit={onSubmit} className={s.shell} style={{ padding: "var(--s-4)" }}>
          <div className={s.formGrid}>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-email`}>
                {c.emailLabel}
              </label>
              <input
                id={`${uid}-email`}
                type="email"
                required
                className={s.input}
                placeholder="info@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-comp`}>
                {c.companyLabel}
              </label>
              <input
                id={`${uid}-comp`}
                type="text"
                className={s.input}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-role`}>
                {c.roleLabel}
              </label>
              <select
                id={`${uid}-role`}
                className={s.select}
                value={role}
                onChange={(e) => setRole(e.target.value as typeof role)}
              >
                {c.roles.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-watch`}>
                {c.watchLabel}
              </label>
              <input
                id={`${uid}-watch`}
                type="text"
                className={s.input}
                value={watched || defaultWatchedCode}
                onChange={(e) => setWatched(e.target.value)}
              />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-phone`}>
                {c.phoneLabel}
              </label>
              <input
                id={`${uid}-phone`}
                type="text"
                className={s.input}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor={`${uid}-chan`}>
                {c.channelLabel}
              </label>
              <select
                id={`${uid}-chan`}
                className={s.select}
                value={channel}
                onChange={(e) => setChannel(e.target.value as typeof channel)}
              >
                <option value="email">E-mail</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="wechat">WeChat (微信)</option>
              </select>
            </div>
          </div>

          <label className={s.consentRow} htmlFor={`${uid}-consent`}>
            <input
              id={`${uid}-consent`}
              type="checkbox"
              required
              className={s.consentCheck}
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              {c.consentPrefix} <Link href={c.consentLinkHref}>{c.consentLinkLabel}</Link>.
            </span>
          </label>

          {status === "err" && (
            <div className={s.verdictWarn} role="alert">
              {c.errorMsg}
            </div>
          )}

          <div className={s.actionRow}>
            <button
              type="submit"
              className={s.primaryBtn}
              disabled={status === "saving"}
              data-clarity-event={`radar_subscribe_${toolSlug}`}
            >
              <BellRing aria-hidden="true" className={s.iconSm} />
              <span>{status === "saving" ? c.submittingLabel : c.submitLabel}</span>
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={s.secondaryBtn}
              data-clarity-event={`radar_whatsapp_${toolSlug}`}
            >
              <MessageCircle aria-hidden="true" className={s.iconSm} />
              <span>{c.waInstantLabel}</span>
            </a>
          </div>
        </form>
      )}
    </section>
  );
}

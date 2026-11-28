"use client";
// First-Touch / Last-Touch Organik Atıf Yakalayıcısı + Eşzamanlı GA4 & Microsoft Clarity Olay Motoru + Ref-ID Köprüsü.
import { clarityEvent, claritySet, clarityUpgrade } from "./clarity";

const FIRST_TOUCH_KEY = "bdim_first_touch_v1";
const SESSION_PAGES_KEY = "bdim_session_pages_v1";

export type AttributionState = {
  firstLandingPage: string;
  firstReferrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  entryLocale: string;
  pagesViewed: number;
  calculatorUsed: boolean;
};

export function captureAttribution(locale: string): AttributionState {
  if (typeof window === "undefined") {
    return {
      firstLandingPage: "",
      firstReferrer: "",
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      utmTerm: "",
      entryLocale: locale,
      pagesViewed: 1,
      calculatorUsed: false,
    };
  }
  let state: AttributionState | null = null;
  try {
    const raw = window.localStorage.getItem(FIRST_TOUCH_KEY);
    if (raw) state = JSON.parse(raw) as AttributionState;
  } catch {
    state = null;
  }
  const params = new URLSearchParams(window.location.search || "");
  if (!state) {
    state = {
      firstLandingPage: window.location.pathname || "/",
      firstReferrer: document.referrer || "direct",
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
      utmCampaign: params.get("utm_campaign") ?? "",
      utmTerm: params.get("utm_term") ?? "",
      entryLocale: locale,
      pagesViewed: 1,
      calculatorUsed: false,
    };
  } else {
    try {
      const prev = Number(window.sessionStorage.getItem(SESSION_PAGES_KEY) || String(state.pagesViewed || 1));
      state.pagesViewed = prev + 1;
      window.sessionStorage.setItem(SESSION_PAGES_KEY, String(state.pagesViewed));
    } catch {
      state.pagesViewed = (state.pagesViewed || 1) + 1;
    }
  }
  try {
    window.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
  return state;
}

export function markCalculatorUsed(): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(FIRST_TOUCH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AttributionState;
      parsed.calculatorUsed = true;
      window.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(parsed));
    }
  } catch {
    // ignore
  }
}

export function trackMetalEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {},
  upgradeReason?: string,
): void {
  if (typeof window !== "undefined") {
    const w = window as unknown as { gtag?: (cmd: string, ev: string, p?: Record<string, unknown>) => void };
    if (typeof w.gtag === "function") {
      w.gtag("event", eventName, params);
    }
  }
  clarityEvent(eventName);
  for (const [k, v] of Object.entries(params)) {
    claritySet(k, String(v));
  }
  if (upgradeReason) clarityUpgrade(upgradeReason);
}

export function generateMetalRefCode(locale: string): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `MTL-${locale.toUpperCase()}-${yy}${mm}-${rand}`;
}

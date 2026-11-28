// Canlı PocketBase İstemcisi (https://radar-api.bdimexport.com) — Hibrit Statik + Gerçek Zamanlı Senkronizasyon & Lead Kaydı

export const RADAR_API_BASE = (
  process.env.NEXT_PUBLIC_RADAR_API_URL || "https://radar-api.bdimexport.com"
).replace(/\/+$/, "");

interface PbListResponse<T> {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  items: T[];
}

export async function fetchRadarCollection<T>(
  collection: string,
  params: Record<string, string | number> = { perPage: 500 },
): Promise<T[] | null> {
  try {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      qs.set(k, String(v));
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7500);
    const res = await fetch(`${RADAR_API_BASE}/api/collections/${collection}/records?${qs.toString()}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as PbListResponse<T>;
    return Array.isArray(json.items) ? json.items : null;
  } catch {
    return null;
  }
}

export interface RadarSubscriptionInput {
  email: string;
  company_name?: string;
  contact_name?: string;
  whatsapp_phone?: string;
  company_role: "importer_tr" | "exporter_manufacturer_tr" | "foreign_buyer" | "customs_broker" | "other";
  tool_slug: string;
  locale: string;
  source_url: string;
  watched_hs_codes?: string[];
  watched_items?: string[];
  trade_corridors?: string[];
  shipment_volume?: string;
  channel_pref: "email" | "whatsapp" | "telegram" | "wechat";
  consent_kvkk: boolean;
}

export async function submitRadarSubscription(input: RadarSubscriptionInput): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`${RADAR_API_BASE}/api/collections/radar_subscriptions/records`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...input,
        consent_version: "kvkk-radar-v1-2026",
        lead_status: "new",
      }),
    });
    if (!res.ok) {
      return { ok: false, error: `HTTP_${res.status}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "NETWORK_ERROR" };
  }
}

// Build-Time Statik Veri Yükleyici (Next.js Static Export SSR/SSG İlk Yükleme + SEO Tabloları İçin)
// Tarayıcıda 0ms gecikmeyle anında çalışır, ardından istemci radar-api.bdimexport.com üzerinden canlı güncellemeleri eşitler.
import fs from "node:fs";
import path from "node:path";
import type { DataSourceRegistryItem, RadarToolDataMap, RadarToolId } from "./types";

const POOL_DIR = path.join(process.cwd(), "data-pool");

function readPoolJson<T>(relPath: string): T {
  const full = path.join(POOL_DIR, relPath);
  return JSON.parse(fs.readFileSync(full, "utf8")) as T;
}

export function loadRegistrySummary(): {
  totalDatasets: number;
  totalRecords: number;
  items: DataSourceRegistryItem[];
} {
  const raw = readPoolJson<{
    datasets: {
      module_id: string;
      order: number;
      title_tr: string;
      title_en: string;
      authority: string;
      update_cadence: string;
      verification_status: string;
      files: { records: number }[];
      official_sources: string[];
      verified_at: string;
    }[];
  }>("manifest.json");

  const items: DataSourceRegistryItem[] = raw.datasets.map((d) => ({
    module_id: d.module_id,
    module_order: d.order,
    title_tr: d.title_tr,
    title_en: d.title_en,
    authority: d.authority,
    update_cadence: d.update_cadence,
    verification_status: d.verification_status,
    total_records: d.files.reduce((acc, f) => acc + f.records, 0),
    official_sources: d.official_sources,
    verified_at: d.verified_at,
  }));

  const totalRecords = items.reduce((acc, it) => acc + it.total_records, 0);
  return { totalDatasets: items.length, totalRecords, items };
}

export function loadToolInitialData<K extends RadarToolId>(toolId: K): RadarToolDataMap[K] {
  switch (toolId) {
    case "container-aql":
      return {
        containers: readPoolJson("01-container-aql/containers.json"),
        lotCodes: readPoolJson("01-container-aql/aql_lot_codes.json"),
        samplingPlans: readPoolJson("01-container-aql/aql_sampling_plans.json"),
      } as RadarToolDataMap[K];
    case "supplier-registry":
      return {
        cnRegions: readPoolJson("02-supplier-registry/cn_uscc_regions.json"),
        registryRules: readPoolJson("02-supplier-registry/supplier_registry_rules.json"),
        ibanRules: readPoolJson("02-supplier-registry/iban_country_rules.json"),
      } as RadarToolDataMap[K];
    case "chemical-cas":
      return {
        lists: readPoolJson("03-chemical-reach-cas/chemical_regulatory_lists.json"),
        chemicals: readPoolJson("03-chemical-reach-cas/regulated_chemicals.json"),
      } as RadarToolDataMap[K];
    case "eu-cbam":
      return {
        schedule: readPoolJson("04-eu-cbam/cbam_phase_schedule.json"),
        goods: readPoolJson("04-eu-cbam/cbam_goods.json"),
      } as RadarToolDataMap[K];
    case "food-mrl":
      return {
        commodities: readPoolJson("05-food-mrl-rasff/food_export_commodities.json"),
        mrls: readPoolJson("05-food-mrl-rasff/eu_pesticide_mrls.json"),
        alerts: readPoolJson("05-food-mrl-rasff/food_border_alerts.json"),
      } as RadarToolDataMap[K];
    case "tareks-ce":
      return {
        regulations: readPoolJson("06-tareks-ce/tareks_regulations.json"),
        mappings: readPoolJson("06-tareks-ce/tareks_hs_mappings.json"),
      } as RadarToolDataMap[K];
    case "fta-tariff":
      return {
        agreements: readPoolJson("07-fta-tariff-corridors/trade_agreements.json"),
        benchmarks: readPoolJson("07-fta-tariff-corridors/corridor_tariff_benchmarks.json"),
      } as RadarToolDataMap[K];
    case "gtip-alerts": {
      const allAlerts = readPoolJson<RadarToolDataMap["gtip-alerts"]["alerts"]>(
        "08-gtip-gazette-alerts/regulatory_alerts.json",
      );
      return {
        sources: readPoolJson("08-gtip-gazette-alerts/gazette_monitor_sources.json"),
        alerts: allAlerts.filter((a) => a.approval_status === "approved"),
      } as RadarToolDataMap[K];
    }
  }
}

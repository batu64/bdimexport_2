// Ticaret İstihbarat Radarı (Trade Intelligence Portal) — Tip Tanımları (8 Modül, 19 Veri Koleksiyonu + Abonelik)

export type RadarLocale = "tr" | "en" | "de" | "zh";

export type RadarToolId =
  | "container-aql"
  | "supplier-registry"
  | "chemical-cas"
  | "eu-cbam"
  | "food-mrl"
  | "tareks-ce"
  | "fta-tariff"
  | "gtip-alerts";

export interface DataSourceRegistryItem {
  module_id: string;
  module_order: number;
  title_tr: string;
  title_en: string;
  authority: string;
  update_cadence: string;
  verification_status: string;
  total_records: number;
  official_sources: string[];
  verified_at: string;
}

// Modül 01: Konteyner & ISO 2859-1 AQL
export interface ContainerSpec {
  code: string;
  category: string;
  standard_ref: string;
  sort_order: number;
  name_tr: string;
  name_en: string;
  name_de: string;
  name_zh: string;
  internal_length_mm: number;
  internal_width_mm: number;
  internal_height_mm: number;
  door_width_mm: number;
  door_height_mm: number;
  theoretical_cbm: number;
  practical_cbm_min: number;
  practical_cbm_max: number;
  tare_weight_kg: number;
  max_payload_kg: number;
  road_safe_payload_kg: number;
  max_gross_weight_kg: number;
  euro_pallets_floor_max: number;
  euro_pallets_practical: number;
  industrial_pallets_floor_max: number;
  industrial_pallets_practical: number;
  us_gma_pallets_floor_max: number;
  best_for_tr: string;
  best_for_en: string;
}

export interface AqlLotCode {
  bracket_index: number;
  lot_min: number;
  lot_max: number;
  label: string;
  s1: string;
  s2: string;
  s3: string;
  s4: string;
  gi: string;
  gii: string;
  giii: string;
}

export interface AqlSamplingPlan {
  plan_key: string;
  inspection_regime: string;
  code_letter: string;
  nominal_sample_size: number;
  aql: number;
  aql_label: string;
  rule_type: string;
  effective_code_letter: string;
  effective_sample_size: number;
  accept_max: number;
  reject_min: number;
  standard_ref: string;
}

// Modül 02: Tedarikçi Sicil & IBAN
export interface CnUsccRegion {
  region_code: string;
  level: string;
  parent_code?: string;
  name_zh: string;
  name_en: string;
  name_tr: string;
  industrial_clusters_tr: string;
  industrial_clusters_en: string;
  trading_intermediary_risk: string;
}

export interface SupplierRegistryRule {
  rule_code: string;
  country_code: string;
  id_type: string;
  standard_ref: string;
  char_length_min: number;
  char_length_max: number;
  pattern_regex: string;
  checksum_algorithm: string;
  sample_valid: string;
  entity_nature: string;
  fraud_flag_level: string;
  guidance_tr: string;
  guidance_en: string;
}

export interface IbanCountryRule {
  country_code: string;
  country_name_tr: string;
  country_name_en: string;
  uses_iban: boolean;
  iban_length: number;
  iban_regex?: string;
  local_routing_system: string;
  sample_iban?: string;
  sepa_member: boolean;
  fintech_offshore_watch: boolean;
  compliance_note_tr: string;
}

// Modül 03: Kimyasal Yasak & CAS
export interface ChemicalRegulatoryList {
  list_code: string;
  jurisdiction: string;
  authority: string;
  title_tr: string;
  title_en: string;
  default_threshold: string;
  update_schedule: string;
  legal_consequence_tr: string;
  official_url: string;
}

export interface RegulatedChemical {
  cas_number: string;
  ec_number?: string;
  name_en: string;
  name_tr: string;
  chem_group: string;
  risk_status: string;
  lists: string[];
  threshold: string;
  sectors: string[];
  action_tr: string;
}

// Modül 04: AB CBAM
export interface CbamPhaseSchedule {
  calendar_year: number;
  regime_phase: string;
  eu_ets_free_allocation_pct: number;
  cbam_financial_factor_pct: number;
  default_value_markup_pct: number;
  de_minimis_mass_tonnes: number;
  reference_ets_eur_per_tco2: number;
  note_tr: string;
}

export interface CbamGood {
  cn_code: string;
  cn_display: string;
  sector: string;
  cbam_covered: boolean;
  ghg_gases: string;
  de_minimis_50t_applies: boolean;
  name_tr: string;
  name_en: string;
  eu_benchmark_tco2: number;
  tr_typical_tco2: number;
  cn_typical_tco2: number;
  eu_default_tco2: number;
  guidance_tr: string;
}

// Modül 05: Gıda MRL & RASFF / FDA
export interface FoodExportCommodity {
  commodity_slug: string;
  product_code: string;
  sante_product_id: number;
  hs_prefix: string;
  name_tr: string;
  name_en: string;
  sante_product_name_official: string;
  eu_border_annex: string;
  eu_sampling_pct: number;
  contaminant_limits_tr: string;
  exporter_action_tr: string;
}

export interface EuPesticideMrl {
  mrl_key: string;
  commodity_slug: string;
  product_code: string;
  sante_product_id: number;
  product_name_tr: string;
  product_name_en: string;
  sante_residue_id: number;
  substance_slug: string;
  substance_name: string;
  eu_approval_status: string;
  mrl_display: string;
  mrl_mg_kg: number;
  is_loq_zero_tolerance: boolean;
  regulation_number: string;
  regulation_url: string;
  application_date?: string;
  risk_note_tr: string;
}

export interface FoodBorderAlert {
  alert_key: string;
  source_system: string;
  destination_market: string;
  origin_country: string;
  commodity_slug: string;
  hazard_category: string;
  severity: string;
  typical_action: string;
  summary_tr: string;
  prevention_tr: string;
}

// Modül 06: TAREKS & CE
export interface TareksRegulation {
  ugd_code: string;
  communique_no: string;
  inspecting_authority: string;
  eu_directives: string;
  title_tr: string;
  title_en: string;
  title_zh: string;
  mandatory_docs_tr: string;
  mandatory_docs_zh: string;
  eu_vs_non_eu_rule_tr: string;
  exemptions_tr: string;
}

export interface TareksHsMapping {
  hs_prefix: string;
  ugd_code: string;
  product_tr: string;
  product_en: string;
  product_zh: string;
  inspection_risk: string;
  requires_sshyb: boolean;
  standards: string;
  factory_check_tr: string;
  factory_check_zh: string;
}

// Modül 07: STA & Tarife Arbitrajı
export interface TradeAgreement {
  agreement_code: string;
  partner_region: string;
  iso_countries: string[];
  regime_type: string;
  proof_document: string;
  industrial_duty_pct: number;
  cumulation_system: string;
  origin_rule_summary_tr: string;
  exporter_tip_tr: string;
}

export interface CorridorTariffBenchmark {
  benchmark_key: string;
  commodity_code_10: string;
  us_hts_code: string;
  sector: string;
  name_tr: string;
  name_en: string;
  eu_mfn_cn_duty_display: string;
  eu_mfn_cn_duty_pct: number;
  eu_tr_duty_display: string;
  eu_tr_duty_pct: number;
  eu_cn_has_antidumping: boolean;
  eu_tr_has_antidumping: boolean;
  uk_mfn_cn_duty_display: string;
  uk_mfn_cn_duty_pct: number;
  uk_tr_fta_duty_display: string;
  uk_tr_fta_duty_pct: number;
  us_mfn_tr_duty_display: string;
  us_mfn_tr_duty_pct: number;
  us_cn_sec301_surcharge_pct: number;
  us_cn_effective_duty_pct: number;
  eu_required_doc: string;
  uk_required_doc: string;
  arbitrage_summary_tr: string;
}

// Modül 08: GTİP Resmi Gazete / EUR-Lex / UK / US Alarm
export interface GazetteMonitorSource {
  source_code: string;
  jurisdiction: string;
  authority: string;
  feed_url: string;
  scan_schedule: string;
  watched_keywords: string[];
  verification_mode: string;
  notes_tr: string;
}

export interface RegulatoryAlert {
  alert_code: string;
  source_code: string;
  jurisdiction: string;
  measure_type: string;
  published_date: string;
  affected_hs_codes: string[];
  affected_origins: string[];
  title_tr: string;
  summary_tr: string;
  official_url: string;
  impact_level: string;
  approval_status: string;
}

export type RadarToolDataMap = {
  "container-aql": {
    containers: ContainerSpec[];
    lotCodes: AqlLotCode[];
    samplingPlans: AqlSamplingPlan[];
  };
  "supplier-registry": {
    cnRegions: CnUsccRegion[];
    registryRules: SupplierRegistryRule[];
    ibanRules: IbanCountryRule[];
  };
  "chemical-cas": {
    lists: ChemicalRegulatoryList[];
    chemicals: RegulatedChemical[];
  };
  "eu-cbam": {
    schedule: CbamPhaseSchedule[];
    goods: CbamGood[];
  };
  "food-mrl": {
    commodities: FoodExportCommodity[];
    mrls: EuPesticideMrl[];
    alerts: FoodBorderAlert[];
  };
  "tareks-ce": {
    regulations: TareksRegulation[];
    mappings: TareksHsMapping[];
  };
  "fta-tariff": {
    agreements: TradeAgreement[];
    benchmarks: CorridorTariffBenchmark[];
  };
  "gtip-alerts": {
    sources: GazetteMonitorSource[];
    alerts: RegulatoryAlert[];
  };
};

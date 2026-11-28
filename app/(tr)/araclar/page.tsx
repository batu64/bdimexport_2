// /araclar — Türkiye Dış Ticaret İstihbarat Radarı (8 Doğrulanmış Veritabanı Aracı Merkezi)
import { RadarHubPage, radarHubMetadata } from "@/lib/radar/RadarViews";

export const metadata = radarHubMetadata("tr");

export default function TrRadarHubRoute() {
  return <RadarHubPage locale="tr" />;
}

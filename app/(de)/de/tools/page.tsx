// /de/tools — DACH Außenhandels-, Zoll- & Qualitätskontroll-Tools (8 Live-Rechner)
import { RadarHubPage, radarHubMetadata } from "@/lib/radar/RadarViews";

export const metadata = radarHubMetadata("de");

export default function DeRadarHubRoute() {
  return <RadarHubPage locale="de" />;
}

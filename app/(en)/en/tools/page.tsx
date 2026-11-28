// /en/tools — Global B2B Trade Intelligence Portal (8 Live Calculators & Verifiers)
import { RadarHubPage, radarHubMetadata } from "@/lib/radar/RadarViews";

export const metadata = radarHubMetadata("en");

export default function EnRadarHubRoute() {
  return <RadarHubPage locale="en" />;
}

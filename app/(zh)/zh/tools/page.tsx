// /zh/tools — 中土双枢纽外贸合规、清关与装柜在线工具箱（8大官方验证数据库）
import { RadarHubPage, radarHubMetadata } from "@/lib/radar/RadarViews";

export const metadata = radarHubMetadata("zh");

export default function ZhRadarHubRoute() {
  return <RadarHubPage locale="zh" />;
}

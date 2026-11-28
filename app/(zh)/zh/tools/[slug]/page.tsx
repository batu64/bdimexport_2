// /zh/tools/[slug] — 中文外贸合规与在线计算工具专页 (ZH)
import { RadarToolPage, radarToolMetadata, radarToolSlugs } from "@/lib/radar/RadarViews";

export const dynamicParams = false;

export function generateStaticParams() {
  return radarToolSlugs("zh");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return radarToolMetadata("zh", slug);
}

export default async function ZhRadarToolRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <RadarToolPage locale="zh" slug={slug} />;
}

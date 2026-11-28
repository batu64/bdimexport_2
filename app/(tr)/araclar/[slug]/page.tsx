// /araclar/[slug] — Dedike İnteraktif Dış Ticaret Radarı Araç Sayfaları (TR)
import { RadarToolPage, radarToolMetadata, radarToolSlugs } from "@/lib/radar/RadarViews";

export const dynamicParams = false;

export function generateStaticParams() {
  return radarToolSlugs("tr");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return radarToolMetadata("tr", slug);
}

export default async function TrRadarToolRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <RadarToolPage locale="tr" slug={slug} />;
}

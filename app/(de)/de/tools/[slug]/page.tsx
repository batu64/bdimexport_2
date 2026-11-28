// /de/tools/[slug] — Dedizierte Außenhandels- & Zoll-Tool-Seiten (DE)
import { RadarToolPage, radarToolMetadata, radarToolSlugs } from "@/lib/radar/RadarViews";

export const dynamicParams = false;

export function generateStaticParams() {
  return radarToolSlugs("de");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return radarToolMetadata("de", slug);
}

export default async function DeRadarToolRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <RadarToolPage locale="de" slug={slug} />;
}

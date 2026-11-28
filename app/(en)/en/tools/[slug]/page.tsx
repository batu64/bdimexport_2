// /en/tools/[slug] — Dedicated B2B Trade Intelligence Tool Pages (EN)
import { RadarToolPage, radarToolMetadata, radarToolSlugs } from "@/lib/radar/RadarViews";

export const dynamicParams = false;

export function generateStaticParams() {
  return radarToolSlugs("en");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return radarToolMetadata("en", slug);
}

export default async function EnRadarToolRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <RadarToolPage locale="en" slug={slug} />;
}

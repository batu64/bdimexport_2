import type { Metadata } from "next";
import { getMetalSpokeParams, makeMetalMetadata, renderMetalRoute } from "@/lib/seo/metal/route-factory";

export const dynamicParams = false;

export function generateStaticParams() {
  return getMetalSpokeParams("da", "metal");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return makeMetalMetadata("da", "metal", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderMetalRoute("da", "metal", slug);
}

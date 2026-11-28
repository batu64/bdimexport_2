import type { Metadata } from "next";
import { getMetalSpokeParams, makeMetalMetadata, renderMetalRoute } from "@/lib/seo/metal/route-factory";

export const dynamicParams = false;

export function generateStaticParams() {
  return getMetalSpokeParams("sv", "tools");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return makeMetalMetadata("sv", "tools", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderMetalRoute("sv", "tools", slug);
}

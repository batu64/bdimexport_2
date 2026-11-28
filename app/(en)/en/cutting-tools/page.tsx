import type { Metadata } from "next";
import { makeMetalMetadata, renderMetalRoute } from "@/lib/seo/metal/route-factory";

export const metadata: Metadata = makeMetalMetadata("en", "tools", "");

export default function Page() {
  return renderMetalRoute("en", "tools", "");
}

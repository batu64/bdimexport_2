import type { Metadata } from "next";
import { makeMetalMetadata, renderMetalRoute } from "@/lib/seo/metal/route-factory";

export const metadata: Metadata = makeMetalMetadata("nl", "metal", "");

export default function Page() {
  return renderMetalRoute("nl", "metal", "");
}

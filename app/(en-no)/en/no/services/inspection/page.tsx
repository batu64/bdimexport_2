import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { renderVariantMd } from "@/lib/ui/md";
import VariantPageBody from "@/lib/ui/VariantPageBody";
import { variantAlternates } from "@/app/(en)/en/_lib/hreflang";

const parsed = renderVariantMd(
  fs.readFileSync(path.join(process.cwd(), "content", "en", "no", "services", "inspection.md"), "utf-8"),
  { rtl: false },
);

export const metadata: Metadata = {
  title: { absolute: parsed.metaTitle ?? parsed.title },
  description: parsed.desc,
  alternates: variantAlternates("no", "services/inspection"),
};

export default function Page() {
  return <VariantPageBody variant="no" kind="inspection" title={parsed.title} html={parsed.html} desc={parsed.desc} />;
}

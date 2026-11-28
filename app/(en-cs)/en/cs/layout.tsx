import VariantShell from "@/lib/ui/VariantShell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <VariantShell variant="cs">{children}</VariantShell>;
}

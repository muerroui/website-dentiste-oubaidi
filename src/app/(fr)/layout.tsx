import { SiteDocument, siteMetadata } from "@/components/layout/SiteDocument";

export const metadata = siteMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="fr-MA">{children}</SiteDocument>;
}

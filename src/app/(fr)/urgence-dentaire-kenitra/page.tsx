import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { UrgencePage } from "@/components/templates/UrgencePage";

export const metadata: Metadata = buildPageMetadata({
  title: "Urgence dentaire à Kénitra | Mimosa Smile",
  description:
    "Douleur, dent cassée ou abcès ? Appelez Mimosa Smile à Kénitra au 05 30 59 48 00 pour confirmer les créneaux disponibles au Quartier Mimosa.",
  path: "/urgence-dentaire-kenitra",
});

export default function Page() {
  return <UrgencePage />;
}

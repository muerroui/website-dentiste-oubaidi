import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { UrgencePage } from "@/components/templates/UrgencePage";

export const metadata: Metadata = buildPageMetadata({
  title: "Urgence dentaire à Kénitra : appeler le cabinet | Mimosa Smile",
  description:
    "Abcès dentaire, rage de dents ou dent cassée à Kénitra ? Appelez le cabinet du Dr. Oubaidi au 05 30 59 48 00 pour confirmer un créneau au Quartier Mimosa.",
  path: "/urgence-dentaire-kenitra",
});

export default function Page() {
  return <UrgencePage />;
}

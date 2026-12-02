import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { TarifsPage } from "@/components/templates/TarifsPage";

export const metadata: Metadata = buildPageMetadata({
  title: "Tarifs dentaires à Kénitra, devis et mutuelles | Mimosa Smile",
  description:
    "Consultation, détartrage, urgence, implant ou orthodontie à Kénitra : découvrez ce qui fait varier les honoraires et comment obtenir un devis dentaire écrit.",
  path: "/tarifs-mutuelles",
});

export default function Page() {
  return <TarifsPage />;
}

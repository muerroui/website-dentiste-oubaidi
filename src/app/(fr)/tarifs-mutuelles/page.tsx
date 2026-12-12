import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { TarifsPage } from "@/components/templates/TarifsPage";

export const metadata: Metadata = buildPageMetadata({
  title: "Tarifs dentaires à Kénitra, devis et mutuelles | Mimosa Smile",
  description:
    "Quel est le prix d’une consultation ou d’un soin dentaire à Kénitra ? Découvrez ce qui fait varier les honoraires et demandez au cabinet un devis écrit après le bilan.",
  path: "/tarifs-mutuelles",
});

export default function Page() {
  return <TarifsPage />;
}

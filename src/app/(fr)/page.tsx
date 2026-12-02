import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { HomeTemplate } from "@/components/templates/HomeTemplate";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Dentiste Kénitra : Clinique Dentaire Mimosa Smile | Dr. Oubaidi",
  description:
    "Le Dr Younes Oubaidi vous reçoit au cabinet Mimosa Smile, quartier Mimosa à Kénitra, pour les soins dentaires, les implants, les facettes et les urgences sur appel.",
  path: "/",
});

export default function HomePage() {
  return <HomeTemplate />;
}

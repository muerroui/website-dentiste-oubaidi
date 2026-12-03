import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { HomeTemplate } from "@/components/templates/HomeTemplate";

export const metadata: Metadata = buildPageMetadata({
  title: "Dentiste à Kénitra | Mimosa Smile – Dr Oubaidi",
  description:
    "Cabinet dentaire au Quartier Mimosa à Kénitra. Soins, implants, facettes et orthodontie. Appelez le 05 30 59 48 00 pour connaître les disponibilités.",
  path: "/",
});

export default function HomePage() {
  return <HomeTemplate />;
}

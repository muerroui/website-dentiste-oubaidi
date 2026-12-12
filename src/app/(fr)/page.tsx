import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { HomeTemplate } from "@/components/templates/HomeTemplate";

export const metadata: Metadata = buildPageMetadata({
  title: "Dentiste à Kénitra | Mimosa Smile – Dr Oubaidi",
  description:
    "Dentiste à Kénitra, quartier Mimosa : le Dr Oubaidi reçoit adultes et enfants. Contactez le cabinet pour connaître les disponibilités et prendre rendez-vous.",
  path: "/",
});

export default function HomePage() {
  return <HomeTemplate />;
}

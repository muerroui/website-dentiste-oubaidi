import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { ContactPage } from "@/components/templates/ContactPage";

export const metadata: Metadata = buildPageMetadata({
  title: "Prendre Rendez-vous Dentiste Kénitra & Plan Mimosa | Mimosa Smile",
  description:
    "Contactez Mimosa Smile pour un rendez-vous à Kénitra. Retrouvez le téléphone, WhatsApp, les horaires et le plan d’accès au 23 avenue Chakib Arslan.",
  path: "/contact-acces-kenitra",
});

export default function Page() {
  return <ContactPage />;
}

import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { ContactPage } from "@/components/templates/ContactPage";

export const metadata: Metadata = buildPageMetadata({
  title: "Dentiste à Kénitra : rendez-vous et accès | Mimosa Smile",
  description:
    "Contactez Mimosa Smile pour un rendez-vous à Kénitra. Retrouvez le téléphone, WhatsApp, les horaires et le plan d’accès au 23 avenue Chakib Arslan.",
  path: "/contact-acces-kenitra",
});

export default function Page() {
  return <ContactPage />;
}

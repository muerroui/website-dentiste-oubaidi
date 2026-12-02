import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { HeroPrimary } from "@/components/sections/HeroSection";
import {
  TarifsTableSection,
  TarifsTreatmentsGridSection,
} from "@/components/sections/TarifsSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { PageStylesheet } from "@/components/layout/PageStylesheet";

export const metadata: Metadata = buildPageMetadata({
  title: "Tarifs dentaires à Kénitra, devis et mutuelles | Mimosa Smile",
  description:
    "Consultation, détartrage, urgence, implant ou orthodontie à Kénitra : découvrez ce qui fait varier les honoraires et comment obtenir un devis dentaire écrit.",
  path: "/tarifs-mutuelles",
});

export default function TarifsMutuellesPage() {
  return (
    <>
      <PageStylesheet href="/assets/caliora-page-treatments.css" />
      <div className="page-wrapper">
        <Navbar variant="dark-hero" />
        <main className="main">
          <HeroPrimary
            title="Tarifs dentaires et mutuelles à Kénitra"
            description="Le cabinet vous explique ce que comprend la consultation et établit un devis écrit pour les soins proposés. Vous pouvez demander les justificatifs nécessaires à votre organisme."
            imageSrc="/assets/caliora/69e3bf2140147d374a8e30b0_dentique-16.avif"
            imageAlt="Tarif dentiste Kénitra et devis dentaire Mimosa Smile"
            ctaLabel="Comprendre les tarifs et devis"
            ctaHref="#tableau-honoraires"
            socialProofLabel="Devis écrit pour les soins proposés"
            showAvatars={false}
            fiveStars={true}
            variantClass="w-variant-f85cf866-3f35-3295-b07d-cead9cf31d65"
          />
          <TarifsTreatmentsGridSection />
          <TarifsTableSection />
          <BookingSection />
          <LocationSection variant="row" />
          <Footer />
        </main>
        <FloatingCTA />
      </div>
    </>
  );
}

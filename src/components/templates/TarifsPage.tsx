import Link from "next/link";
import { getLocalizedPath, type SiteLanguage } from "@/data/locales";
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

export function TarifsPage({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  return (
    <>
      <PageStylesheet href="/assets/caliora-page-treatments.css" />
      <div className="page-wrapper">
        <Navbar variant="dark-hero" />
        <main className="main">
          <HeroPrimary language={language}
            title={t("Tarifs dentaires et mutuelles à Kénitra", "أسعار علاج الأسنان والتغطية الصحية بالقنيطرة")}
            description={t("Le cabinet vous explique ce que comprend la consultation et établit un devis écrit pour les soins proposés. Vous pouvez demander les justificatifs nécessaires à votre organisme.", "توضح لك العيادة ما تشمله الاستشارة وتقدم تقديرًا مكتوبًا لتكلفة العلاج المقترح. يمكنك طلب الوثائق اللازمة للتعويض من التعاضدية أو شركة التأمين.")}
            imageSrc="/assets/caliora/69e3bf2140147d374a8e30b0_dentique-16.avif"
            imageAlt={t("Tarif dentiste Kénitra et devis dentaire Mimosa Smile", "أسعار طبيب الأسنان بالقنيطرة وعرض سعر العلاج بعيادة ميموزا سمايل")}
            ctaLabel={t("Comprendre les tarifs et devis", "كيف تُحدَّد تكلفة العلاج؟")}
            ctaHref="#tableau-honoraires"
            socialProofLabel={t("Devis écrit pour les soins proposés", "تقدير مكتوب لتكلفة العلاج المقترح")}
            showAvatars={false}
            variantClass="w-variant-f85cf866-3f35-3295-b07d-cead9cf31d65"
          />
          <TarifsTreatmentsGridSection language={language} />
          <TarifsTableSection language={language} />
          <section className="section light-subtle">
            <div className="container is-narrow">
              <h2 className="heading is-medium">{t("Comprendre votre devis dentaire", "كيف تفهم عرض سعر علاج الأسنان؟")}</h2>
              <p className="paragraph">{t("Les questions à poser au cabinet et à votre organisme avant le traitement.", "أسئلة يمكنك طرحها على العيادة وجهة التغطية الصحية قبل العلاج.")}</p>
              <Link href={getLocalizedPath("/guides/comprendre-devis-remboursement-soins-dentaires", language)}>{t("Lire le guide du devis et du remboursement", "اقرأ دليل عرض السعر والتعويض")}</Link>
            </div>
          </section>
          <BookingSection language={language} />
          <LocationSection language={language} variant="row" />
          <Footer language={language} pathname="/tarifs-mutuelles" />
        </main>
        <FloatingCTA language={language} />
      </div>
    </>
  );
}

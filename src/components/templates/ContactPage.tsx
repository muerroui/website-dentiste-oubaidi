import type { SiteLanguage } from "@/data/locales";
import Link from "next/link";
import { CLINIC_INFO } from "@/data/clinic-info";
import { CLINIC_INFO_AR } from "@/data/clinic-info-ar";
import { getArabicPath } from "@/data/locales";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { HeroPrimary } from "@/components/sections/HeroSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { CalioraFaqList } from "@/components/ui/FaqAccordion";
import { AccessRouteWidget } from "@/components/ui/AccessRouteWidget";
import { PageStylesheet } from "@/components/layout/PageStylesheet";

const CONTACT_FAQS = [
  {
    question:
      "Quels actes réalise le Dr. Oubaidi avant de prendre rendez-vous à Kénitra ?",
    answer:
      "Le cabinet propose notamment le détartrage, les soins des caries, les implants, les couronnes, les facettes, le blanchiment et les aligneurs. Pour une urgence dentaire, appelez afin de vérifier les disponibilités.",
  },
  {
    question: "Que prévoit le premier bilan pour prendre rendez-vous dentiste Kénitra ?",
    answer:
      "Votre visite inclut un examen complet, une radio numérique ciblée si nécessaire et une présentation claire sur écran suivie d’un devis écrit avant tout soin programmé.",
  },
  {
    question: "Puis-je obtenir un créneau d’urgence le jour même au cabinet ?",
    answer:
      "Pour une douleur dentaire, une dent cassée ou une couronne descellée, appelez le 05 30 59 48 00 pour connaître les disponibilités. Vous pouvez aussi écrire au cabinet par WhatsApp.",
  },
  {
    question: "Où trouver l’adresse cabinet dentaire Mimosa Kénitra près de la Gare LGV ?",
    answer:
      "Notre clinique dentaire se trouve au 23 Av. Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, avec stationnement devant l’entrée.",
  },
];

const CONTACT_FAQS_AR = [
  {
    question:
      "ما علاجات الأسنان التي يقدمها الدكتور العبيدي في القنيطرة؟",
    answer:
      "تقدم العيادة إزالة الجير وعلاج تسوس الأسنان، واستقبال حالات الطوارئ في اليوم نفسه حسب المواعيد المتاحة، وزراعة الأسنان بتخطيط ثلاثي الأبعاد، وتيجان الزيركون، وقشور إي ماكس، وتبييض الأسنان الطبي والتقويم الشفاف.",
  },
  {
    question: "ماذا تشمل أول زيارة لطبيب الأسنان بالقنيطرة؟",
    answer:
      "تشمل الزيارة فحصًا للأسنان وأشعة رقمية عند الحاجة، ثم شرح الحالة وخيارات العلاج، مع تقدير مكتوب لتكلفته قبل البدء.",
  },
  {
    question: "هل يمكن الحصول على موعد طارئ في اليوم نفسه؟",
    answer:
      "إذا شعرت بألم في الأسنان أو انكسر سن أو سقط تاج، اتصل على \u206605 30 59 48 00\u2069 للاستفسار عن أقرب موعد متاح. يمكنك كذلك مراسلة العيادة عبر واتساب.",
  },
  {
    question: "أين تقع عيادة ميموزا سمايل قرب محطة القطار بالقنيطرة؟",
    answer:
      "تقع عيادتنا في 23 شارع شكيب أرسلان، إقامة خديجة أم المؤمنين، المكتب رقم 01، القنيطرة 14000. يمكنك الاستفسار عن أماكن ركن السيارات بالقرب من العيادة.",
  },
];

export function ContactPage({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const ar = language === "ar-MA";
  return (
    <>
      <PageStylesheet href="/assets/caliora-page-contact.css" />
      <div className="page-wrapper">
        <Navbar variant="dark-hero" />
        <main className="main">
          <HeroPrimary language={language}
            title={t("Prendre rendez-vous chez un dentiste à Kénitra", "حجز موعد عند طبيب الأسنان بالقنيطرة")}
            description={ar ? CLINIC_INFO_AR.hours.summary : CLINIC_INFO.hours.summary}
            imageSrc="/assets/mimosa-clinic-reception.jpg"
            imageAlt={ar ? `عنوان عيادة ميموزا سمايل بالقنيطرة، ${CLINIC_INFO_AR.address.full}` : `Adresse cabinet dentaire Mimosa Kénitra, ${CLINIC_INFO.address.full}`}
            socialProofLabel={ar ? `${CLINIC_INFO_AR.address.district} · ${CLINIC_INFO_AR.address.full} · بالقرب من محطة القطار بالقنيطرة` : `${CLINIC_INFO.address.district} · ${CLINIC_INFO.address.full} · À 4 min de la Gare LGV`}
            showAvatars={false}
            variantClass="w-variant-eee3793a-dcd9-7c01-b450-dd23dc991336"
          />

          <BookingSection language={language} showHours={true} />

          <section className="section no-paddings">
            <div className="map-section is-with-embed">
              <div className="map-content">
                <h2 className="heading is-large">
                  {t("Venir au cabinet à Kénitra", "كيف تصل إلى عيادة الأسنان بالقنيطرة؟")}
                </h2>
                <p className="paragraph">{ar ? CLINIC_INFO_AR.address.full : CLINIC_INFO.address.full}</p>
                <AccessRouteWidget language={language} />
                <div className="map-action">
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="large-link-block w-inline-block"
                  >
                    <div className="large-link-text">{t("Ouvrir sur Google Maps", "فتح الموقع على خرائط Google")}</div>
                    <img
                      loading="lazy"
                      src="/assets/caliora/69d91148a58b88b54b0d9a1f_arrow-dark-5.svg"
                      alt=""
                      className="large-link-icon"
                    />
                    <div className="large-link-line"></div>
                  </a>
                </div>
              </div>
              <div className="container map-embed-wrap">
                <iframe
                  className="caliora-map-frame"
                  title={t("Carte Google Maps du Cabinet Dentaire Mimosa Smile Dr. Oubaidi à Kénitra", "موقع عيادة ميموزا سمايل للدكتور العبيدي بالقنيطرة على خرائط Google")}
                  src={ar ? CLINIC_INFO_AR.mapsEmbedUrl : CLINIC_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <img
                loading="lazy"
                src="/assets/mimosa-forest-background.svg"
                alt=""
                className="map-background"
              />
              <div className="map-overlay"></div>
            </div>
          </section>

          <section id="dr-oubaidi" className="section light-subtle">
            <div className="container is-narrow">
              <h2 className="heading is-large">{ar ? `${CLINIC_INFO_AR.doctorFullName}، طبيب أسنان` : `${CLINIC_INFO.doctorFullName}, chirurgien-dentiste`}</h2>
              <p className="paragraph">
                {t("Le Dr Younes Oubaidi reçoit au cabinet Mimosa Smile, quartier Mimosa à Kénitra. Le premier rendez-vous permet de faire le bilan, de discuter des options et de préparer un devis écrit pour les soins envisagés.", "يستقبل الدكتور يونس العبيدي المرضى في عيادة ميموزا سمايل بحي ميموزا في القنيطرة. في الزيارة الأولى، يفحص الطبيب أسنانك ويشرح لك الخيارات المناسبة. ويمكنك طلب تقدير مكتوب لتكلفة العلاج المقترح قبل البدء.")}
              </p>
              <p className="paragraph">
                <Link href={ar ? getArabicPath("/tarifs-mutuelles") : "/tarifs-mutuelles"}>{t("Comprendre les tarifs et le devis", "تكلفة علاج الأسنان وعرض السعر")}</Link>
                {" · "}
                <Link href={ar ? getArabicPath("/urgence-dentaire-kenitra") : "/urgence-dentaire-kenitra"}>{t("Contacter le cabinet en cas d’urgence", "التواصل مع العيادة في حالة طارئة")}</Link>
              </p>
            </div>
          </section>

          <section className="section light-strong">
            <div className="container is-narrow">
              <div
                className="primary-content-block w-variant-adbe5150-d616-cdde-dc48-8577423528b3"
                style={{ marginBottom: "2.5rem" }}
              >
                <h2 className="heading is-medium">{t("Vos questions d’accès", "أسئلة عن المواعيد والوصول إلى العيادة")}</h2>
              </div>
              <CalioraFaqList items={ar ? CONTACT_FAQS_AR : CONTACT_FAQS} />
            </div>
          </section>

          <Footer language={language} pathname="/contact-acces-kenitra" />
        </main>
        <FloatingCTA language={language} />
      </div>
    </>
  );
}

import Link from "next/link";
import { getLocalizedPath, type SiteLanguage } from "@/data/locales";
import { CLINIC_INFO } from "@/data/clinic-info";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { HeroPrimary } from "@/components/sections/HeroSection";
import { SoinsGridSection } from "@/components/sections/SoinsGridSection";
import { CircleCtaSection } from "@/components/sections/CircleCtaSection";
import { HumanApproachSection } from "@/components/sections/HumanApproachSection";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { PageStylesheet } from "@/components/layout/PageStylesheet";

const HOME_FAQS = [
  {
    number: "01",
    question: "Où se trouve le cabinet dentaire dans le quartier Mimosa à Kénitra ?",
    answer:
      "Le cabinet Mimosa Smile se trouve au 23 Av. Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, près de la gare LGV.",
    linkLabel: "Consulter le plan d’accès détaillé",
    linkHref: "/contact-acces-kenitra",
  },
  {
    number: "02",
    question: "Comment prendre rendez-vous avec le Dr Oubaidi ?",
    answer:
      "Pour fixer votre rendez-vous au cabinet dentaire, téléphonez au 05 30 59 48 00, envoyez un message WhatsApp au 07 87 43 05 42 ou complétez la demande en ligne.",
    linkLabel: "Joindre la clinique Mimosa Smile",
    linkHref: "/contact-acces-kenitra",
  },
  {
    number: "03",
    question:
      "Quels soins sont proposés au cabinet dentaire ?",
    answer:
      "Notre équipe réalise le détartrage, les soins des caries, les couronnes en zircone, les facettes E-max, le blanchiment, les implants et les gouttières transparentes.",
    linkLabel: "Voir les tarifs et les informations sur les mutuelles",
    linkHref: "/tarifs-mutuelles",
  },
  {
    number: "04",
    question: "Prenez-vous en charge l’urgence dentaire le jour même à Kénitra ?",
    answer:
      "Appelez le cabinet pour confirmer la disponibilité d’un créneau si vous avez une douleur aiguë, un abcès, une dent cassée ou une couronne descellée.",
    linkLabel: "Que faire en cas d’urgence dentaire ?",
    linkHref: "/urgence-dentaire-kenitra",
  },
  {
    number: "05",
    question:
      "Fournissez-vous un devis écrit et les feuilles de mutuelle Maroc ?",
    answer:
      "Oui, chaque soin programmé donne lieu à un devis écrit transparent, avec paiement possible par étape clinique et remise de votre dossier mutuelle (CNOPS, CNSS).",
    linkLabel: "Consulter nos tarifs & mutuelles",
    linkHref: "/tarifs-mutuelles",
  },
  {
    number: "06",
    question: "Quels sont les horaires du cabinet à Kénitra ?",
    answer:
      "Notre clinique dentaire accueille ses patients du lundi au vendredi de 09h00 à 19h30 et le samedi de 09h00 à 14h30. Des rendez-vous en dehors de ces horaires peuvent être envisagés selon les disponibilités : contactez le cabinet pour en convenir.",
    linkLabel: "Réserver un horaire de visite",
    linkHref: "/contact-acces-kenitra",
  },
  {
    number: "07",
    question: "Le cabinet dentaire accueille-t-il les enfants à Kénitra ?",
    answer:
      "Oui, le Dr Oubaidi reçoit aussi les enfants au cabinet Mimosa Smile. Pour prendre rendez-vous, contactez le cabinet en précisant l’âge de votre enfant et le motif de la visite.",
    linkLabel: "Prendre rendez-vous pour un enfant",
    linkHref: "/contact-acces-kenitra",
  },
];


const HOME_FAQS_AR = [
  { question: "أين تقع عيادة الأسنان في حي ميموزا بالقنيطرة؟", answer: "تقع عيادة ميموزا سمايل في 23 شارع شكيب أرسلان، إقامة خديجة أم المؤمنين، المكتب رقم 01، القنيطرة 14000، بالقرب من محطة القطار بالقنيطرة.", linkLabel: "اطّلع على طريق الوصول" },
  { question: "كيف أحجز موعدًا مع الدكتور يونس العبيدي؟", answer: "لحجز موعد، اتصل بالعيادة على الرقم 05 30 59 48 00، أو راسلنا على واتساب على الرقم 07 87 43 05 42، أو املأ استمارة طلب الموعد.", linkLabel: "تواصل مع عيادة ميموزا سمايل" },
  { question: "ما علاجات الأسنان المتوفرة في العيادة؟", answer: "تشمل علاجات العيادة تنظيف الأسنان وإزالة الجير، وعلاج التسوس، وتيجان الزيركون، وقشور إي ماكس، وتبييض الأسنان، وزراعة الأسنان، والتقويم الشفاف.", linkLabel: "اطّلع على التخصصات والأسعار" },
  { question: "هل يمكنني الحصول على موعد عاجل في اليوم نفسه؟", answer: "اتصل بنا للتأكد من وجود موعد متاح إذا كنت تشعر بألم شديد، أو لديك خراج، أو سن مكسور، أو تاج انفصل عن السن.", linkLabel: "كيف تتواصل معنا في حالة مستعجلة؟" },
  { question: "هل تقدّمون تقديرًا مكتوبًا لتكلفة العلاج ووثائق التغطية الصحية؟", answer: "نعم، يُقدَّم تقدير مكتوب لتكلفة العلاج قبل البدء، مع إمكانية الأداء على مراحل وتزويدك بالوثائق اللازمة لملف التعويض، حسب جهة التغطية الصحية وشروطها.", linkLabel: "اطّلع على الأسعار والتغطية الصحية" },
  { question: "ما أوقات عمل عيادة الأسنان في حي ميموزا بالقنيطرة؟", answer: "تستقبل العيادة المرضى من الاثنين إلى الجمعة من 09:00 إلى 19:30، والسبت من 09:00 إلى 14:30. يمكن النظر في مواعيد خارج هذه الأوقات حسب التوفر؛ اتصل بالعيادة للاتفاق على موعد.", linkLabel: "احجز موعد الزيارة" },
  { question: "هل تستقبل عيادة الأسنان الأطفال في القنيطرة؟", answer: "نعم، يستقبل الدكتور العبيدي الأطفال أيضاً في عيادة ميموزا سمايل. لحجز موعد، اتصل بالعيادة واذكر عمر طفلك وسبب الزيارة.", linkLabel: "حجز موعد لطفل" },
];

export function HomeTemplate({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const ar = language === "ar-MA";
  const t = (fr: string, arabic: string) => ar ? arabic : fr;
  const faqs = HOME_FAQS.map((item, index) => ({
    ...(ar ? { ...item, ...HOME_FAQS_AR[index] } : item),
    linkHref: getLocalizedPath(item.linkHref, language),
  }));
  const homeFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <PageStylesheet href="/assets/caliora-page-index.css" />
      <JsonLd data={homeFaqJsonLd} />
      <div className="page-wrapper">
        <Navbar variant="dark-hero" />
        <main className="main">
          <HeroPrimary
            language={language}
            title={t("Clinique Dentaire & Dentiste à Kénitra", "طبيب أسنان بالقنيطرة – عيادة ميموزا سمايل")}
            description={t("Le Dr Younes Oubaidi vous reçoit au quartier Mimosa pour un bilan, des soins dentaires, des implants ou des facettes. En cas d’urgence, contactez le cabinet pour connaître les créneaux disponibles.", "يستقبلك الدكتور يونس العبيدي في عيادة ميموزا سمايل بحي ميموزا لفحص أسنانك والعناية بها، من علاج التسوس وإزالة الجير إلى الزراعة وتجميل الأسنان. وفي الحالات المستعجلة، اتصل بالعيادة لمعرفة أقرب موعد متاح.")}
            imageSrc="/assets/mimosa-hero-kenitra.jpg"
            imageAlt={t("Clinique dentaire Mimosa Smile Dr. Oubaidi dentiste Kénitra", "عيادة ميموزا سمايل لطب الأسنان بالقنيطرة")}
            ctaLabel={t("Prendre rendez-vous", "حجز موعد")}
            ctaHref="/contact-acces-kenitra"
            exploreHref="#explore"
            socialProofLabel={t("Cabinet dentaire au Quartier Mimosa · Kénitra", "عيادة أسنان في حي ميموزا · القنيطرة")}
          />

          <SoinsGridSection language={language} />
          <CircleCtaSection language={language} />
          <HumanApproachSection language={language} />
          <BeforeAfterSlider language={language} />
          <BlogPreviewSection language={language} />

          <section className="section home-faq" aria-labelledby="home-faq-title">
            <div className="container">
              <div className="home-faq-layout">
                <div className="home-faq-header">
                  <p className="home-faq-eyebrow">
                    {t(CLINIC_INFO.brandName, "ميموزا سمايل")} <span aria-hidden="true">·</span>{" "}
                    {t(CLINIC_INFO.address.city, "القنيطرة")}
                  </p>
                  <h2 id="home-faq-title" className="heading is-large">
                    {t("Questions les plus fréquentes", "الأسئلة الأكثر شيوعاً")}
                  </h2>
                  <p className="paragraph">
                    {t("L’essentiel pour préparer sereinement votre rendez-vous chez le dentiste à Kénitra.", "معلومات تساعدك على الاستعداد لموعدك لدى طبيب الأسنان في القنيطرة.")}
                  </p>
                  <Link
                    className="home-faq-contact"
                    href={getLocalizedPath("/contact-acces-kenitra", language)}
                  >
                    {t("Besoin d’un avis ? Écrivez-nous", "لديك سؤال قبل حجز موعد؟ راسلنا")}{" "}
                    <span aria-hidden="true">{ar ? "↖" : "↗"}</span>
                  </Link>
                </div>
                <div className="home-faq-list">
                  {faqs.map((item, idx) => (
                    <details
                      key={item.number}
                      className="home-faq-item"
                      open={idx === 0}
                    >
                      <summary>
                        <span className="home-faq-number" aria-hidden="true">
                          {item.number}
                        </span>
                        <span className="home-faq-question">
                          {item.question}
                        </span>
                      </summary>
                      <div className="home-faq-answer">
                        <p>{item.answer}</p>
                        <Link href={item.linkHref}>{item.linkLabel}</Link>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <LocationSection variant="home" language={language} />
          <Footer language={language} />
        </main>
        <FloatingCTA language={language} />
      </div>
    </>
  );
}

import type { SiteLanguage } from "@/data/locales";
import Link from "next/link";
import { CLINIC_INFO } from "@/data/clinic-info";
import { CLINIC_INFO_AR, clinicWhatsAppInArabic } from "@/data/clinic-info-ar";
import { getArabicPath } from "@/data/locales";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { CalioraFaqList } from "@/components/ui/FaqAccordion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { UrgenceHeroLiveVisual } from "@/components/ui/UrgenceHeroLiveVisual";
import { UrgenceTriageInteractive } from "@/components/ui/UrgenceTriageInteractive";
import { PageStylesheet } from "@/components/layout/PageStylesheet";

const URGENCE_STEPS = [
  {
    num: "01",
    title: "Contact rapide",
    desc: "Appelez le secrétariat avant de vous déplacer. Précisez votre motif d’appel, depuis quand les symptômes ont commencé et si vous avez reçu un choc. Signalez également tout gonflement ou toute fièvre.",
  },
  {
    num: "02",
    title: "Examen au cabinet",
    desc: "Le dentiste examine la zone douloureuse et indique si une radio est nécessaire.",
  },
  {
    num: "03",
    title: "Soin adapté et suivi",
    desc: "Après l’examen, le dentiste explique les options, les frais et la suite. Le soin réalisable lors de la visite dépend de la situation.",
  },
];

const URGENCE_STEPS_AR = [
  {
    num: "01",
    title: "الاتصال بالعيادة",
    desc: "اتصل بفريق الاستقبال قبل التوجه إلى العيادة. اذكر سبب الاتصال، ومتى بدأت الأعراض، وما إذا تعرضت لإصابة. أخبر الفريق أيضاً إذا لاحظت تورماً أو ارتفاعاً في الحرارة.",
  },
  {
    num: "02",
    title: "الفحص في العيادة",
    desc: "يفحص طبيب الأسنان موضع الألم ويحدد إن كانت هناك حاجة إلى صورة بالأشعة.",
  },
  {
    num: "03",
    title: "العلاج المناسب والمتابعة",
    desc: "بعد الفحص، يشرح الطبيب الخيارات والتكاليف والخطوات المقبلة. يعتمد العلاج الممكن في الزيارة على الحالة.",
  },
];

const FIRST_AID_ITEMS = [
  {
    question: "Dent expulsée : comment la conserver avant d’arriver ?",
    answer:
      "Contactez un dentiste immédiatement. Si c’est une dent définitive, saisissez-la par la couronne, évitez de toucher ou de frotter la racine et conservez-la dans du lait ou du sérum physiologique en attendant l’examen. Ne remettez jamais une dent de lait en place.",
  },
  {
    question: "Joue ou gencive gonflée : quand demander de l’aide ?",
    answer:
      "Si votre joue ou votre gencive gonfle, notamment si vous suspectez un abcès dentaire, demandez rapidement un avis dentaire. Si vous avez du mal à respirer ou à avaler, ou si le visage ou le cou est très gonflé, contactez les secours locaux ou les urgences hospitalières sans attendre.",
  },
  {
    question: "Douleur aiguë : que faut-il absolument éviter ?",
    answer:
      "Ne placez jamais d’aspirine ou de clou de girofle pur directement sur la gencive (risque de brûlure chimique). Évitez de mâcher du côté douloureux et gardez la tête légèrement surélevée.",
  },
  {
    question: "Couronne ou bridge tombé : que faire ?",
    answer:
      "Conservez la couronne propre dans une petite boîte. N’utilisez pas de colle forte ou ménagère : le dentiste examine la dent pour vérifier si la couronne peut être remise en place.",
  },
];

const FIRST_AID_ITEMS_AR = [
  {
    question: "كيف تتصرف إذا خرج سن من مكانه بسبب صدمة؟",
    answer:
      "اتصل بطبيب أسنان فوراً وتوجّه إليه بأسرع وقت. إذا كانت السن دائمة، فأمسكها من الجزء الظاهر وتجنب لمس الجذر أو فركه، واحفظها في الحليب أو محلول ملحي أثناء التوجّه إلى الطبيب. لا تُعِد السن اللبنية إلى مكانها.",
  },
  {
    question: "متى تطلب المساعدة إذا تورم الخد أو اللثة؟",
    answer:
      "إذا تورم الخد أو اللثة، ولا سيما إذا اشتبهت في وجود خراج في الأسنان، فاطلب فحصاً لدى طبيب الأسنان بسرعة. وإذا واجهت صعوبة في التنفس أو البلع، أو تورماً شديداً في الوجه أو الرقبة، فاتصل بخدمات الطوارئ المحلية أو توجه إلى قسم المستعجلات دون تأخير.",
  },
  {
    question: "ما الذي يجب تجنبه في حالة الألم الحاد؟",
    answer:
      "لا تضع الأسبرين أو القرنفل المركز مباشرة على اللثة لتجنب الحروق. تجنب المضغ على الجهة المؤلمة وأبقِ رأسك مرفوعاً قليلاً.",
  },
  {
    question: "ماذا تفعل إذا سقط تاج أو جسر الأسنان؟",
    answer:
      "احفظ التاج نظيفاً في علبة صغيرة. لا تستعمل الغراء القوي أو المنزلي. يفحص الدكتور العبيدي السن أولاً ليرى إن كان ممكناً تثبيت التاج من جديد.",
  },
];

const URGENCE_FAQS = [
  {
    question: "Prenez-vous sans rendez-vous pour une urgence dentaire à Kénitra ?",
    answer:
      `Appelez le ${CLINIC_INFO.phoneDisplay} avant de vous déplacer pour confirmer les disponibilités. Vous pouvez aussi joindre le secrétariat sur WhatsApp au ${CLINIC_INFO.whatsappDisplay}.`,
  },
  {
    question: "Cherchez-vous un dentiste de garde à Kénitra ?",
    answer:
      `Des rendez-vous en dehors des horaires habituels peuvent être envisagés selon les disponibilités. Appelez le ${CLINIC_INFO.phoneDisplay} avant de vous déplacer pour en convenir, ou écrivez au ${CLINIC_INFO.whatsappDisplay} sur WhatsApp.`,
  },
  {
    question: "Quel est le coût d’une consultation d’urgence ?",
    answer:
      "Demandez au cabinet le prix de la consultation et si une éventuelle radio est comprise. Le traitement proposé après l’examen est expliqué séparément, avec les frais précisés dans le devis. Le remboursement dépend de votre organisme et de votre contrat.",
  },
  {
    question: "Acceptez-vous les enfants en urgence dentaire ?",
    answer:
      "Appelez le cabinet en indiquant l’âge de l’enfant et le motif de l’urgence pour confirmer le créneau et l’orientation adaptée.",
  },
];

const URGENCE_FAQS_AR = [
  {
    question: "هل تستقبلون طوارئ الأسنان بالقنيطرة دون موعد؟",
    answer:
      `اتصل على \u2066${CLINIC_INFO.phoneDisplay}\u2069 قبل التوجه إلى العيادة للتأكد من الموعد المتاح. يمكنك أيضاً مراسلة فريق الاستقبال عبر واتساب على \u2066${CLINIC_INFO.whatsappDisplay}\u2069.`,
  },
  {
    question: "هل تبحث عن طبيب أسنان مناوب في القنيطرة؟",
    answer:
      `قد يتوفر موعد خارج أوقات العمل في بعض الحالات. إذا لم تتمكن من التواصل معنا وكانت حالتك تستدعي تدخلاً عاجلاً، فاطلب المساعدة الطبية المناسبة دون انتظار. اتصل على \u2066${CLINIC_INFO.phoneDisplay}\u2069 قبل التوجه إلى العيادة للاتفاق على موعد، أو راسلنا عبر واتساب على \u2066${CLINIC_INFO.whatsappDisplay}\u2069.`,
  },
  {
    question: "كم تبلغ تكلفة استشارة طبيب الأسنان في حالة طارئة؟",
    answer:
      "اسأل العيادة عن سعر الاستشارة وعما إذا كانت الأشعة مشمولة عند الحاجة. يُشرح العلاج المقترح بعد الفحص بشكل منفصل، وتُذكر تكلفته في عرض السعر. يعتمد التعويض على جهة التغطية الصحية وشروط عقدك.",
  },
  {
    question: "هل تستقبل العيادة الأطفال في حالات طوارئ الأسنان؟",
    answer:
      "اتصل بالعيادة واذكر عمر الطفل وسبب الاستشارة الطارئة حتى نتمكن من تأكيد الموعد وتوجيهك حسب الحالة.",
  },
];

export function UrgencePage({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const ar = language === "ar-MA";
  const clinic = ar ? CLINIC_INFO_AR : CLINIC_INFO;
  const faq = ar ? URGENCE_FAQS_AR : URGENCE_FAQS;
  const firstAid = ar ? FIRST_AID_ITEMS_AR : FIRST_AID_ITEMS;
  const steps = ar ? URGENCE_STEPS_AR : URGENCE_STEPS;
  const displayedFaq = [...faq, ...firstAid.slice(0, 2)];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalProcedure", "Service"],
        name: t("Urgence Dentaire à Kénitra", "طوارئ الأسنان بالقنيطرة"),
        description:
          t("Consultation pour une urgence dentaire à Kénitra, selon les créneaux disponibles au cabinet Mimosa Smile. Contactez le secrétariat avant de vous déplacer.", "إذا كانت لديك حالة مستعجلة في الأسنان، اتصل بالعيادة لمعرفة أقرب موعد متاح قبل التوجه إليها."),
        url: `${CLINIC_INFO.siteUrl}${ar ? getArabicPath("/urgence-dentaire-kenitra") : "/urgence-dentaire-kenitra"}`,
        provider: {
          "@id": `${CLINIC_INFO.siteUrl}/#clinic`,
        },
        areaServed: {
          "@type": "City",
          name: t("Kénitra", "القنيطرة"),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: displayedFaq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <PageStylesheet href="/assets/caliora-page-contact.css" />
      <JsonLd data={jsonLd} />
      <div className="page-wrapper">
        <Navbar variant="light-hero" />
        <main className="main">
          {/* 1. Hero compact d'action immédiate (< 5 sec) */}
          <section className="section urg-hero">
            <div className="container">
              <div className="urg-hero-grid">
                <div className="urg-hero-main mimosa-hero-enter">
                  <div className="urg-badge-pill">
                    <span className="urg-badge-dot" aria-hidden="true" />
                    <span>{t("Urgence · Sur appel", "طوارئ الأسنان · اتصل أولاً")}</span>
                  </div>

                  <h1 className="heading is-large urg-hero-title">
                    {t("Urgence dentaire à Kénitra", "طوارئ الأسنان بالقنيطرة")}
                  </h1>

                  <p className="paragraph is-large urg-hero-desc">
                    {t("Abcès dentaire, rage de dents ou dent cassée ? Appelez le cabinet du Quartier Mimosa pour confirmer le premier créneau disponible avant de vous déplacer.", "هل تعاني من خراج أو ألم شديد في الأسنان أو كسر في سن؟ اتصل بعيادتنا في حي ميموزا للتأكد من أقرب موعد متاح قبل التوجه إليها.")}
                  </p>

                  <div className="urg-hero-actions">
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="urg-btn-primary"
                    >
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{t("Appeler :", "اتصل على:")} <bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi></span>
                    </a>

                    <a
                      href={ar ? clinicWhatsAppInArabic("مرحباً، لدي حالة طارئة في الأسنان وأرغب في معرفة أقرب موعد متاح.") : CLINIC_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="urg-btn-secondary"
                    >
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                      <span>{t("Écrire sur WhatsApp", "راسلنا عبر واتساب")}</span>
                    </a>
                  </div>

                  <div className="urg-hero-hours">
                    <span>{clinic.hours.weekdays}</span>
                    <span className="urg-hero-hours-sep" aria-hidden="true">
                      ·
                    </span>
                    <span>{clinic.hours.saturday}</span>
                  </div>
                  <p className="paragraph">
                    <Link href={ar ? getArabicPath("/tarifs-mutuelles") : "/tarifs-mutuelles"} style={{ textDecoration: "underline" }}>
                      {t("Tarifs et devis", "تكلفة الفحص والعلاج")}
                    </Link>
                    {" · "}
                    <Link href={ar ? getArabicPath("/contact-acces-kenitra") : "/contact-acces-kenitra"} style={{ textDecoration: "underline" }}>
                      {t("Plan d’accès", "الوصول إلى العيادة")}
                    </Link>
                    {" · "}
                    <Link
                      href={ar ? "/urgence-dentaire-kenitra" : "/ar/urgence-dentaire"}
                      hrefLang={ar ? "fr-MA" : "ar-MA"}
                      lang={ar ? "fr" : "ar"}
                      dir={ar ? "ltr" : "rtl"}
                      style={{ textDecoration: "underline" }}
                    >
                      {t("العربية", "Français")}
                    </Link>
                  </p>
                </div>

                <UrgenceHeroLiveVisual language={language} />
              </div>
            </div>
          </section>

          {/* Ruban d'information continu en mouvement */}
          <div className="urg-marquee-strip" aria-hidden="true">
            <div className="urg-marquee-track">
              <span>{t("Urgence dentaire à Kénitra · Appelez avant de venir", "طوارئ الأسنان بالقنيطرة · اتصل قبل التوجه إلى العيادة")}</span>
              <span>·</span>
              <span>{t("Examen au cabinet", "الفحص في العيادة")}</span>
              <span>·</span>
              <span>{t("Radio numérique sur place", "أشعة رقمية في العيادة")}</span>
              <span>·</span>
              <span>{t("À 4 min de la Gare LGV Al Boraq", "بالقرب من محطة القطار بالقنيطرة")}</span>
              <span>·</span>
              <span>{t("Parking devant l’entrée · Quartier Mimosa", "حي ميموزا · القنيطرة")}</span>
              <span>·</span>
              <span>{t("Urgence dentaire à Kénitra · Appelez avant de venir", "طوارئ الأسنان بالقنيطرة · اتصل قبل التوجه إلى العيادة")}</span>
              <span>·</span>
              <span>{t("Examen au cabinet", "الفحص في العيادة")}</span>
              <span>·</span>
              <span>{t("Radio numérique sur place", "أشعة رقمية في العيادة")}</span>
              <span>·</span>
              <span>{t("À 4 min de la Gare LGV Al Boraq", "بالقرب من محطة القطار بالقنيطرة")}</span>
              <span>·</span>
              <span>{t("Parking devant l’entrée · Quartier Mimosa", "حي ميموزا · القنيطرة")}</span>
            </div>
          </div>

          {/* 2. Triage visuel interactif 2x3 des motifs pris en charge + Note sécurité médicale */}
          <section className="section light-subtle">
            <div className="container">
              <div className="urg-section-head">
                <div className="label-text">{t("Triage interactif", "التوجيه حسب الأعراض")}</div>
                <h2 className="heading is-medium" style={{ margin: "0.35rem 0 0.5rem" }}>
                  {t("Sélectionnez votre symptôme", "اختر العَرَض الذي تشعر به")}
                </h2>
                <p className="paragraph" style={{ margin: 0, maxWidth: "40rem" }}>
                  {t("Touchez le motif correspondant pour voir le premier réflexe et contacter directement le secrétariat.", "اختر ما يصف حالتك لمعرفة الخطوة الأولى والتواصل مباشرة مع فريق الاستقبال.")}
                </p>
              </div>

              <div className="urg-safety-note" role="note">
                <div className="urg-safety-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <p className="paragraph" style={{ margin: 0, fontSize: "0.92rem" }}>
                  <strong>{t("Contactez les secours locaux sans attendre", "اتصل بخدمات الطوارئ المحلية فوراً")}</strong>{" "}
                  {t("si vous avez du mal à respirer ou à avaler, un gonflement important du visage ou du cou, un saignement abondant qui ne s’arrête pas ou un traumatisme important du visage. Dans ces situations, n’attendez pas une réponse sur WhatsApp.", "إذا واجهت صعوبة في التنفس أو البلع، أو تورماً شديداً في الوجه أو الرقبة، أو نزيفاً غزيراً لا يتوقف، أو إصابة قوية في الوجه. في هذه الحالات لا تنتظر رداً على واتساب.")}
                </p>
              </div>

              <UrgenceTriageInteractive language={language} />

              <p className="paragraph" style={{ marginTop: "1.5rem" }}>
                <Link
                  href={ar ? getArabicPath("/blog/dents-de-sagesse-kenitra") : "/blog/dents-de-sagesse-kenitra"}
                  style={{ textDecoration: "underline" }}
                >
                  {t("Dent de sagesse douloureuse : quand consulter et comment se décide une extraction ?", "ألم ضرس العقل: متى تستشير الطبيب وكيف يُتخذ قرار الخلع؟")}
                </Link>
              </p>
            </div>
          </section>

          {/* 3. Bandeau "Comment ça se passe ?" (3 étapes rassurantes) */}
          <section className="section">
            <div className="container">
              <div className="urg-section-head">
                <div className="label-text">{t("Parcours patient", "خطوات الزيارة")}</div>
                <h2 className="heading is-medium" style={{ margin: "0.35rem 0 0" }}>
                  {t("Comment se passe votre prise en charge ?", "ماذا يحدث بعد اتصالك بالعيادة؟")}
                </h2>
              </div>

              <div className="urg-steps-grid">
                {steps.map((step, idx) => (
                  <ScrollReveal key={step.num} delayMs={idx * 90}>
                    <div className="urg-step-card">
                      <div className="urg-step-top">
                        <span className="urg-step-num">{step.num}</span>
                        <span className="urg-step-line" aria-hidden="true" />
                      </div>
                      <h3 className="heading is-xsmall" style={{ margin: "0.75rem 0 0.4rem" }}>
                        {step.title}
                      </h3>
                      <p className="paragraph" style={{ margin: 0, fontSize: "0.94rem" }}>
                        {step.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Accordéon unique : Questions fréquentes & Premiers gestes */}
          <section className="section light-subtle">
            <div className="container is-narrow">
              <div
                className="primary-content-block w-variant-adbe5150-d616-cdde-dc48-8577423528b3"
                style={{ marginBottom: "2.25rem" }}
              >
                <div className="label-text">{t("Informations pratiques", "معلومات عملية")}</div>
                <h2 className="heading is-medium" style={{ marginTop: "0.35rem" }}>
                  {t("Questions fréquentes & premiers gestes", "أسئلة شائعة والخطوات الأولى")}
                </h2>
              </div>
              <CalioraFaqList items={displayedFaq} />
              <p className="paragraph">
                {t("Sources des conseils généraux :", "مصادر الإرشادات العامة:")}{" "}
                <a
                  href="https://www.ameli.fr/assure/sante/themes/douleurs-dentaires-bouche/bons-reflexes-quand-consulter"
                  style={{ textDecoration: "underline" }}
                >
                  {t("Assurance Maladie – quand consulter", "التأمين الصحي الفرنسي — متى تطلب الاستشارة؟")}
                </a>
                {" · "}
                <a
                  href="https://www.nhs.uk/nhs-services/dentists/how-to-find-an-nhs-dentist-in-an-emergency/"
                  style={{ textDecoration: "underline" }}
                >
                  {t("NHS – urgences dentaires", "الخدمة الصحية البريطانية — طوارئ الأسنان")}
                </a>
                {" · "}
                <a href="https://www.nhs.uk/conditions/knocked-out-tooth/" style={{ textDecoration: "underline" }}>
                  {t("NHS – dent expulsée", "الخدمة الصحية البريطانية — خروج السن بسبب صدمة")}
                </a>
              </p>
            </div>
          </section>

          {/* 5. Accès immédiat & Carte Google Maps */}
          <section className="section">
            <div className="container">
              <ScrollReveal>
                <div className="urg-access-card urg-access-split">
                  <div className="urg-access-info">
                    <div className="label-text">{t("Accès immédiat · Kénitra", "الوصول إلى العيادة · القنيطرة")}</div>
                    <h2 className="heading is-medium" style={{ margin: "0.35rem 0 0.65rem" }}>
                      {t("Venir au cabinet Mimosa Smile", "كيف تصل إلى عيادة ميموزا سمايل؟")}
                    </h2>
                    <p className="paragraph" style={{ margin: "0 0 1rem" }}>
                      {clinic.address.full}
                    </p>
                    <ul className="urg-access-list">
                      <li>{t("À 4 min de la Gare LGV Al Boraq", "بالقرب من محطة القطار بالقنيطرة")}</li>
                      <li>{t("Stationnement devant l’entrée (Av. Chakib Arslan)", "الاستفسار عن ركن السيارات قرب المدخل (شارع شكيب أرسلان)")}</li>
                      <li>{t("Bureau 01 en rez-de-chaussée accessible PMR", "المكتب 01 في الطابق الأرضي، ويمكن لذوي الحركة المحدودة الوصول إليه")}</li>
                    </ul>
                    <div className="urg-access-actions">
                      <a
                        href={CLINIC_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="urg-btn-secondary"
                      >
                        {t("Ouvrir dans Google Maps ↗", "فتح الموقع على خرائط Google ↗")}
                      </a>
                    </div>
                  </div>

                  <iframe
                    className="caliora-map-frame urg-map-frame"
                    title={t("Carte Google Maps Urgence Dentaire Mimosa Smile Kénitra", "موقع عيادة طوارئ الأسنان ميموزا سمايل بالقنيطرة على خرائط Google")}
                    src={clinic.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </ScrollReveal>
            </div>
          </section>

          <Footer language={language} pathname="/urgence-dentaire-kenitra" />
        </main>
        <FloatingCTA language={language} />
      </div>
    </>
  );
}

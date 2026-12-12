"use client";

import type { SiteLanguage } from "@/data/locales";

import { useState } from "react";
import Link from "next/link";
import { getArabicPath } from "@/data/locales";
import { CtaButton } from "@/components/ui/CtaButton";

const TREATMENT_CARDS = [
  {
    tag: "Urgence sur appel",
    title: "Urgence dentaire Kénitra",
    description:
      "Appelez en cas de rage de dent, d’abcès ou de dent cassée pour connaître les disponibilités et les frais de consultation.",
    image: "/assets/caliora/69e0c6cccc3d18982bbe1100_dentique-15.avif",
    alt: "Urgence dentaire Kénitra tarifs transparents",
    href: "/urgence-dentaire-kenitra",
    metrics: [
      { label: "Créneau", value: "Sur appel" },
      { label: "Confort", value: "Anesthésie douce" },
      { label: "Tarif", value: "À confirmer" },
    ],
  },
  {
    tag: "Implants 3D",
    title: "Implants & Couronne Zircone",
    description:
      "Plan de traitement écrit détaillant scanner Cone Beam 3D, implant dentaire titane CE et couronne zircone fixe.",
    image: "/assets/mimosa-soin-detartrage.jpg",
    alt: "Implant dentaire 3D et couronne zircone Kénitra",
    href: "/soins/implantologie-3d-kenitra",
    metrics: [
      { label: "Imagerie", value: "Cone Beam 3D" },
      { label: "Implant", value: "Titane CE" },
      { label: "Paiement", value: "Échelonné" },
    ],
  },
  {
    tag: "Sourire E-max",
    title: "Facettes & Blanchiment",
    description:
      "Le prix d’un blanchiment dentaire ou de facettes E-max est précisé après le bilan esthétique, avec un essai en bouche si indiqué.",
    image: "/assets/mimosa-soin-facettes.jpg",
    alt: "Facettes dentaires E-max Kénitra",
    href: "/soins/facettes-esthetique-kenitra",
    metrics: [
      { label: "Céramique", value: "E-max fine" },
      { label: "Aperçu", value: "Essai mock-up" },
      { label: "Visites", value: "2 à 3 séances" },
    ],
  },
  {
    tag: "Orthodontie 3D",
    title: "Gouttières & Aligneurs",
    description:
      "Aligneurs transparents amovibles et suivi orthodontique sur empreinte optique numérique sans pâte.",
    image: "/assets/mimosa-spec-orthodontie.jpg",
    alt: "Aligneurs invisibles et gouttières Kénitra",
    href: "/soins/orthodontie-aligneurs-kenitra",
    metrics: [
      { label: "Empreinte", value: "Optique 3D" },
      { label: "Patients", value: "Adulte & Ado" },
      { label: "Modalité", value: "Semestrielle" },
    ],
  },
];

const TREATMENT_CARDS_AR = [
  {
    tag: "الطوارئ بعد الاتصال",
    title: "طوارئ الأسنان بالقنيطرة",
    description:
      "اتصل إذا كنت تعاني من ألم شديد في الأسنان أو خراج أو كسر في السن للاستفسار عن المواعيد المتاحة وتكلفة الاستشارة.",
    image: "/assets/caliora/69e0c6cccc3d18982bbe1100_dentique-15.avif",
    alt: "استشارة طوارئ الأسنان بالقنيطرة",
    href: "/urgence-dentaire-kenitra",
    metrics: [
      { label: "الموعد", value: "بعد الاتصال" },
      { label: "الراحة", value: "بحسب الحاجة بعد الفحص" },
      { label: "التكلفة", value: "تؤكدها العيادة" },
    ],
  },
  {
    tag: "زراعة بتخطيط ثلاثي الأبعاد",
    title: "زراعة الأسنان وتيجان الزيركون",
    description:
      "توضح خطة العلاج المكتوبة مراحل الزراعة والتاج المقترح والتكلفة. وقد يطلب الطبيب تصويراً ثلاثي الأبعاد عند الحاجة.",
    image: "/assets/mimosa-soin-detartrage.jpg",
    alt: "زراعة الأسنان وتاج الزيركون بالقنيطرة",
    href: "/soins/implantologie-3d-kenitra",
    metrics: [
      { label: "التصوير", value: "ثلاثي الأبعاد عند الحاجة" },
      { label: "الزرعة", value: "يحدد الطبيب نوعها ومواصفاتها" },
      { label: "الدفع", value: "يُناقش مع العيادة" },
    ],
  },
  {
    tag: "قشور إي ماكس (E-max) لتجميل الابتسامة",
    title: "قشور الأسنان والتبييض",
    description:
      "تُحدَّد تكلفة تبييض الأسنان أو قشور إي ماكس بعد الفحص التجميلي، مع تجربة نموذج داخل الفم عند الحاجة.",
    image: "/assets/mimosa-soin-facettes.jpg",
    alt: "قشور الأسنان إي ماكس بالقنيطرة",
    href: "/soins/facettes-esthetique-kenitra",
    metrics: [
      { label: "الخزف", value: "قشور إي ماكس رقيقة" },
      { label: "المعاينة", value: "نموذج تجريبي" },
      { label: "الزيارات", value: "جلستان إلى ثلاث" },
    ],
  },
  {
    tag: "تقويم الأسنان بتخطيط رقمي ثلاثي الأبعاد",
    title: "قوالب التقويم الشفاف",
    description:
      "قوالب شفافة قابلة للإزالة ومتابعة لتقويم الأسنان اعتماداً على مسح رقمي ثلاثي الأبعاد من دون معجون الطبعات.",
    image: "/assets/mimosa-spec-orthodontie.jpg",
    alt: "أجهزة تقويم الأسنان الشفافة بالقنيطرة",
    href: "/soins/orthodontie-aligneurs-kenitra",
    metrics: [
      { label: "المسح", value: "رقمي ثلاثي الأبعاد" },
      { label: "المرضى", value: "البالغون والمراهقون" },
      { label: "الدفع", value: "يُناقش مع العيادة" },
    ],
  },
];

type FeeCategory = "tous" | "bilan" | "prothese" | "esthetique" | "orthodontie";

const FEE_FILTERS: { id: FeeCategory; label: string }[] = [
  { id: "tous", label: "Tous les soins" },
  { id: "bilan", label: "Bilan & Détartrage" },
  { id: "prothese", label: "Implants & Zircone" },
  { id: "esthetique", label: "Facettes & Éclat" },
  { id: "orthodontie", label: "Aligneurs 3D" },
];

const FEE_FILTERS_AR: { id: FeeCategory; label: string }[] = [
  { id: "tous", label: "جميع العلاجات" },
  { id: "bilan", label: "الفحص وإزالة الجير" },
  { id: "prothese", label: "الزراعة والزيركون" },
  { id: "esthetique", label: "القشور والتبييض" },
  { id: "orthodontie", label: "التقويم الشفاف" },
];

const FEE_ROWS: {
  category: Exclude<FeeCategory, "tous">;
  act: string;
  protocol: string;
  modality: string;
}[] = [
  {
    category: "bilan",
    act: "Consultation & Bilan Dentaire",
    protocol:
      "Examen des dents et des gencives. Une radio peut être indiquée après l’examen.",
    modality: "Demandez le tarif du bilan et si une radio éventuelle est comprise.",
  },
  {
    category: "bilan",
    act: "Détartrage & Soin des Gencives",
    protocol:
      "Nettoyage du tartre et polissage selon l’état des dents et des gencives.",
    modality: "Le prix du détartrage dépend du bilan et du nombre de séances nécessaires. Demandez un devis après l’examen.",
  },
  {
    category: "bilan",
    act: "Consultation d’urgence",
    protocol: "Examen du problème et radio si nécessaire, selon la situation.",
    modality: "Confirmez le prix de la consultation au téléphone. Les soins supplémentaires sont chiffrés séparément.",
  },
  {
    category: "prothese",
    act: "Implant Titane & Couronne Zircone",
    protocol:
      "Étude Cone Beam 3D, pose de l’implant titane CE et couronne zircone définitive.",
    modality: "Le prix d’un implant dentaire dépend du bilan, de la pose et de la couronne. Vérifiez ce que comprend chaque étape du devis.",
  },
  {
    category: "prothese",
    act: "Couronne Zircone / Inlay Céramique",
    protocol:
      "Empreinte optique 3D sans pâte et prothèse céramique usinée sur mesure.",
    modality: "Le montant varie selon la restauration retenue, les matériaux et le nombre de dents.",
  },
  {
    category: "esthetique",
    act: "Facettes Dentaires E-max",
    protocol:
      "Étude esthétique, essai en bouche sur maquette puis collage pelliculaire E-max.",
    modality: "Devis forfaitaire selon le nombre de dents traitées.",
  },
  {
    category: "orthodontie",
    act: "Aligneurs Invisibles & Orthodontie",
    protocol:
      "Scan optique 3D, série de gouttières transparentes et contrôles périodiques.",
    modality: "Le prix d’un appareil dentaire dépend du plan et du suivi. Demandez si les contrôles et la contention sont compris.",
  },
];

const FEE_ROWS_AR: {
  category: Exclude<FeeCategory, "tous">;
  act: string;
  protocol: string;
  modality: string;
}[] = [
  {
    category: "bilan",
    act: "الاستشارة وفحص الأسنان",
    protocol:
      "فحص الأسنان واللثة. قد يطلب الطبيب صورة بالأشعة بعد الفحص.",
    modality: "اسأل عن تكلفة الفحص وعما إذا كانت الأشعة مشمولة عند الحاجة إليها.",
  },
  {
    category: "bilan",
    act: "إزالة الجير وعلاج اللثة",
    protocol:
      "إزالة الجير وتلميع الأسنان بحسب حالة الأسنان واللثة.",
    modality: "تتحدد تكلفة إزالة الجير بعد فحص الأسنان واللثة، بحسب العلاج اللازم وعدد الجلسات.",
  },
  {
    category: "bilan",
    act: "استشارة طارئة",
    protocol: "فحص المشكلة وتصوير بالأشعة إذا اقتضت الحالة.",
    modality: "اسأل العيادة عن سعر الاستشارة وما يشمله، وتكلفة أي علاج إضافي.",
  },
  {
    category: "prothese",
    act: "زرعة تيتانيوم وتاج زيركون",
    protocol:
      "فحص وتخطيط للعلاج، وتصوير ثلاثي الأبعاد عند الحاجة، ثم تركيب الزرعة والتاج حسب الحالة.",
    modality: "تختلف التكلفة بحسب عدد الزرعات ونوع التاج والتصوير والعلاجات التحضيرية اللازمة. اسأل عمّا يتضمنه تقدير التكلفة في كل مرحلة.",
  },
  {
    category: "prothese",
    act: "تاج من الزيركون أو ترميم خزفي جزئي",
    protocol:
      "مسح رقمي للأسنان وترميم خزفي يُصنع بحسب مقاس السن.",
    modality: "تختلف التكلفة وفق نوع الترميم والمواد المستعملة وعدد الأسنان.",
  },
  {
    category: "esthetique",
    act: "قشور الأسنان إي ماكس",
    protocol:
      "تقييم تجميلي وتجربة نموذج في الفم قبل تثبيت قشور إي ماكس الرقيقة.",
    modality: "عرض سعر حسب عدد الأسنان التي يشملها العلاج.",
  },
  {
    category: "orthodontie",
    act: "تقويم الأسنان الشفاف",
    protocol:
      "مسح ضوئي ثلاثي الأبعاد وسلسلة من القوالب الشفافة ومراجعات دورية.",
    modality: "تعتمد تكلفة جهاز التقويم على خطة العلاج والمتابعة. اسأل إن كانت المراجعات ومثبّت التقويم مشمولة.",
  },
];

export function TarifsTreatmentsGridSection({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  return (
    <section id="treatments" className="section dark-base">
      <div className="container">
        <div className="treatments-grid-wrap w-dyn-list">
          <div role="list" className="treatments-grid-list is-fullview w-dyn-items">
            {(language === "ar-MA" ? TREATMENT_CARDS_AR : TREATMENT_CARDS).map((card) => (
              <div
                key={card.title}
                role="listitem"
                className="treatment-grid-item is-fullview w-dyn-item"
              >
                <div className="treatment-card">
                  <div className="treatment-card-media">
                    <div className="treatment-card-detail-wrap">
                      {card.metrics.map((m) => (
                        <div key={m.label} className="treatment-card-detail">
                          <div className="label-text with-opacity">{m.label}</div>
                          <div className="label-text">{m.value}</div>
                        </div>
                      ))}
                      <div className="treatment-card-overlay"></div>
                    </div>
                    <div className="treatment-card-tag">
                      <div className="paragraph">{card.tag}</div>
                    </div>
                    <img
                      alt={card.alt}
                      loading="lazy"
                      src={card.image}
                      className="reveal-content-image"
                    />
                  </div>
                  <div className="treatment-card-content">
                    <h2 className="heading is-medium">{card.title}</h2>
                    <div className="treatment-card-about">
                      <p className="paragraph">{card.description}</p>
                    </div>
                    <div className="treatment-card-action">
                      <CtaButton
                        label={t("Voir le soin", "تفاصيل العلاج")}
                        href={language === "ar-MA" ? getArabicPath(card.href) : card.href}
                        variant="secondary"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="section-mesh-bg">
        <div className="section-mesh-bg-overlay"></div>
        <img
          loading="lazy"
          src="/assets/mimosa-forest-background.svg"
          alt=""
          className="cover-image"
        />
      </div>
    </section>
  );
}

export function TarifsTableSection({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const [activeCategory, setActiveCategory] = useState<FeeCategory>("tous");

  const rows = language === "ar-MA" ? FEE_ROWS_AR : FEE_ROWS;
  const visibleRows =
    activeCategory === "tous"
      ? rows
      : rows.filter((r) => r.category === activeCategory);

  return (
    <section className="section" id="tableau-honoraires">
      <div className="container">
        <div className="primary-content-block">
          <div className="primary-content-title">
            <h2 className="heading is-medium">
              {t("Ce qui détermine le prix des soins", "ما الذي يحدد تكلفة علاج الأسنان؟")}
            </h2>
          </div>
          <p
            className="paragraph is-large"
            style={{ marginTop: "0.75rem", marginBottom: "2rem" }}
          >
            {t("Le cabinet confirme le tarif de consultation sur demande. Pour les soins proposés après le bilan, le devis écrit précise les actes et ce qu’ils comprennent. Demandez les justificatifs nécessaires à votre dossier et vérifiez les conditions auprès de votre organisme.", "تؤكد العيادة سعر الاستشارة عند الطلب. بعد الفحص، يبيّن عرض السعر المكتوب العلاج المقترح وما يشمله. اطلب الوثائق اللازمة لملفك وتحقق من شروط التعويض لدى جهة التغطية الصحية.")}
          </p>
          <h3 className="heading is-small">
            {t("Implants dentaires : comment vérifier la prise en charge ?", "هل يمكن التعويض عن زراعة الأسنان؟")}
          </h3>
          <p className="paragraph" style={{ marginTop: "0.75rem", marginBottom: "2rem" }}>
            {t("Pour savoir si une partie de votre traitement implantaire peut être prise en charge par la CNOPS, la CNSS ou votre assurance, transmettez le devis à votre organisme et vérifiez ses conditions. Demandez au cabinet les justificatifs nécessaires à votre dossier.", "لمعرفة ما إذا كانت كنوبس أو الصندوق الوطني للضمان الاجتماعي أو التأمين يتحمّل جزءاً من تكلفة زراعة الأسنان، قدّم عرض السعر إلى جهة التغطية واستفسر عن شروط التعويض. واطلب من العيادة الوثائق اللازمة لملفك.")}
          </p>
          <h3 className="heading is-small">
            {t("Quelles questions poser avant d’accepter un devis ?", "ما الأسئلة التي يمكن طرحها قبل قبول عرض السعر؟")}
          </h3>
          <p className="paragraph" style={{ marginTop: "0.75rem" }}>
            {t("Demandez le tarif de la consultation et si l’imagerie éventuellement nécessaire est comprise. Pour un implant, vérifiez ce que le devis prévoit pour l’implant, le pilier et la couronne. Pour une couronne ou un bridge, demandez le nombre d’éléments, le matériau, les soins préalables et si un provisoire ou le suivi sont compris.", "اسأل عن تكلفة الاستشارة، وما إذا كان السعر يشمل صور الأشعة عند الحاجة إليها. في حالة الزرعة، تحقق مما يشمله العرض للزرعة والدعامة والتاج. وبالنسبة للتاج أو الجسر، اسأل عن عدد القطع والمادة والعلاجات التحضيرية، وعما إذا كانت التركيبة المؤقتة أو المتابعة مشمولة.")}
          </p>
          <p className="paragraph" style={{ marginTop: "0.75rem", marginBottom: "2rem" }}>
            {t("Pour un détartrage, demandez ce qui est prévu après l’examen et si d’autres soins sont nécessaires. Vérifiez avec le cabinet les modalités de paiement et avec votre organisme les conditions de remboursement ; le montant dépend du bilan et des soins retenus.", "بالنسبة لإزالة الجير، اسأل عما يقترحه الطبيب بعد الفحص وما إذا كانت هناك علاجات أخرى لازمة. استفسر من العيادة عن طرق الدفع ومن جهة التغطية عن شروط التعويض؛ تتحدد التكلفة بحسب الفحص والعلاج المقترح.")}
          </p>
        </div>

        <div className="caliora-fee-controls">
          <div
            className="caliora-fee-pills"
            role="group"
            aria-label={t("Filtrer par catégorie de soin", "تصفية حسب نوع العلاج")}
          >
            {(language === "ar-MA" ? FEE_FILTERS_AR : FEE_FILTERS).map((f) => {
              const active = activeCategory === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`caliora-fee-pill${active ? " active" : ""}`}
                  aria-pressed={active}
                  onClick={() => setActiveCategory(f.id)}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <span id="feeFilterStatus" className="label-text" aria-live="polite">
            {language === "ar-MA" ? <>عدد النتائج: {visibleRows.length}</> : <>{visibleRows.length} {visibleRows.length > 1 ? "actes affichés" : "acte affiché"}</>}
          </span>
        </div>

        <div className="caliora-fee-table-wrap">
          <table className="caliora-fee-table">
            <thead>
              <tr>
                <th>{t("Acte ou Spécialité", "العلاج أو التخصص")}</th>
                <th>{t("Ce que le soin peut comprendre", "ما يمكن أن يشمله العلاج")}</th>
                <th>{t("Ce qui fait varier le devis", "ما الذي يغيّر تكلفة العلاج؟")}</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => (
                <tr key={row.act}>
                  <td>
                    <strong>{row.act}</strong>
                  </td>
                  <td>{row.protocol}</td>
                  <td>{row.modality}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="paragraph" style={{ marginTop: "1.5rem" }}>
          <Link href={language === "ar-MA" ? getArabicPath("/soins/implantologie-3d-kenitra") : "/soins/implantologie-3d-kenitra"} style={{ textDecoration: "underline" }}>
            {t("Bilan et devis d’implant dentaire", "فحص زراعة الأسنان وعرض السعر")}
          </Link>
          {" · "}
          <Link href={language === "ar-MA" ? getArabicPath("/soins/protheses-dentaires-kenitra") : "/soins/protheses-dentaires-kenitra"} style={{ textDecoration: "underline" }}>
            {t("Comparer les options de prothèse dentaire", "مقارنة خيارات تركيبات الأسنان")}
          </Link>
          {" · "}
          <Link href={language === "ar-MA" ? getArabicPath("/soins/soins-conservateurs-kenitra") : "/soins/soins-conservateurs-kenitra"} style={{ textDecoration: "underline" }}>
            {t("Détartrage et soins des gencives", "إزالة الجير والعناية باللثة")}
          </Link>
          {" · "}
          <Link href={language === "ar-MA" ? getArabicPath("/contact-acces-kenitra") : "/contact-acces-kenitra"} style={{ textDecoration: "underline" }}>
            {t("Demander le tarif d’une consultation", "الاستفسار عن سعر الاستشارة")}
          </Link>
        </p>
      </div>
    </section>
  );
}

import type { SiteLanguage } from "@/data/locales";

const APPROACH_IMAGES = [
  {
    src: "/assets/mimosa-soin-adapte.webp",
    alt: "Salle de soins de la clinique Mimosa Smile à Kénitra",
  },
  {
    src: "/assets/mimosa-sterilisation-classe-b.webp",
    alt: "Autoclave et instruments dentaires emballés pour une stérilisation sûre",
  },
  {
    src: "/assets/mimosa-devis-transparent.webp",
    alt: "Devis de soins dentaires présenté pendant une consultation",
  },
];

const APPROACH_STATS = [
  {
    icon: "/assets/caliora/69de0ffe702ebed50fb9d927_tooth-icon.svg",
    alt: "Symbole de dent",
    text: "Protocole doux adapté à chacun",
    label: "CONFORT",
    value: "Soin adapté",
  },
  {
    icon: "/assets/caliora/69e521b92dbb828caa0acf6d_protection.svg",
    alt: "Stérilisation contrôlée",
    text: "Hygiène stricte sous sachets scellés",
    label: "ASEPSIE",
    value: "Classe B",
  },
  {
    icon: "/assets/caliora/69e2004be3b2d87c7730a82c_76de53169fdcee8455774c02f7d2b550_checkmark.svg",
    alt: "Devis transparent",
    text: "Plan de soin chiffré par écrit",
    label: "TRANSPARENCE",
    value: "Devis J0",
  },
];

export function HumanApproachSection({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const ar = language === "ar-MA";
  const t = (fr: string, arabic: string) => ar ? arabic : fr;
  return (
    <section id="notre-approche" className="section dark-subtle">
      <div className="container">
        <div className="primary-content-block w-variant-adbe5150-d616-cdde-dc48-8577423528b3">
          <div className="primary-content-title">
            <h2 className="heading is-large">{t("Soin tout en douceur", "علاج يراعي راحتك")}</h2>
          </div>
          <div className="home-human-intro">
            <p className="paragraph is-large">
              {t("Au cabinet Mimosa Smile du Dr. Oubaidi à Kénitra, technologie 3D et gestes adaptés accompagnent votre confort pendant les soins.", "في عيادة ميموزا سمايل للدكتور العبيدي بالقنيطرة، نستخدم التقنية ثلاثية الأبعاد ونكيّف خطوات العلاج لمراعاة راحتك.")}
            </p>
          </div>
          <div className="spacing w-variant-ece6450b-87b0-9820-ed54-1d28ab1173ad"></div>
        </div>
        <div className="stats-wrap">
          <div className="stats-col">
            <div className="stats-cms-image-wrapper w-dyn-list">
              <div role="list" className="stats-cms-image-list w-dyn-items">
                {APPROACH_IMAGES.map((img, index) => (
                  <div
                    key={img.src}
                    role="listitem"
                    className="stats-cms-image-item w-dyn-item mimosa-transparent-image"
                  >
                    <img
                      src={img.src}
                      loading="lazy"
                      alt={ar ? ["غرفة العلاج في عيادة ميموزا سمايل بالقنيطرة", "جهاز التعقيم وأدوات الأسنان في أغلفتها", "عرض سعر العلاج أثناء الاستشارة"][index] : img.alt}
                      className="cover-image fit-to-top"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="stats-col">
            <div className="stats-layout">
              <div className="stats-cms-wrapper w-dyn-list">
                <div role="list" className="stats-cms-list w-dyn-items">
                  {APPROACH_STATS.map((stat, index) => (
                    <div
                      key={stat.label}
                      role="listitem"
                      className="stats-cms-item w-dyn-item"
                    >
                      <div className="stat-content">
                        <img
                          src={stat.icon}
                          loading="lazy"
                          alt=""
                          className="stat-logo-symbol engagement-icon"
                        />
                        <div className="paragraph is-small">{ar ? ["خطوات علاج ملائمة لكل مريض", "أدوات معقّمة في أغلفة محكمة", "خطة علاج وتكلفة مكتوبة"][index] : stat.text}</div>
                      </div>
                      <div className="stat-item-label">
                        <div className="label-text">{ar ? ["الراحة", "التعقيم", "الشفافية"][index] : stat.label}</div>
                        <div className="large-number-text">{ar ? ["علاج ملائم", "الفئة B", "تكلفة موضّحة مسبقًا"][index] : stat.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

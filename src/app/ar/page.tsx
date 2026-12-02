import Link from "next/link";
import { buildPageMetadata } from "@/data/seo";
import { ArabicClinicLocation, ArabicPage } from "./ArabicPage";
import styles from "./arabic.module.css";

export const metadata = buildPageMetadata({
  title: "طبيب أسنان بالقنيطرة | عيادة ميموزا سمايل · د. يونس العبيدي",
  description:
    "عيادة ميموزا سمايل لطب الأسنان في حي ميموزا بالقنيطرة. الفحص، تنظيف الأسنان، علاج التسوس وزراعة الأسنان. احجز موعدك بالهاتف أو واتساب.",
  path: "/ar",
  language: "ar-MA",
});

const services = [
  {
    name: "فحص الأسنان وتنظيفها",
    detail: "فحص الأسنان واللثة وتنظيف الجير وعلاج التسوس. يحدد الطبيب العلاج المناسب بعد الفحص.",
    href: "/soins/soins-conservateurs-kenitra",
  },
  {
    name: "زراعة الأسنان والتيجان",
    detail: "تقييم خيارات تعويض السن المفقود، بما فيها الزرعة والتاج على الزرعة، وشرح مراحل العلاج والتكلفة.",
    href: "/soins/implantologie-3d-kenitra",
  },
  {
    name: "تقويم الأسنان",
    detail: "تقييم اصطفاف الأسنان ومناقشة الخيارات المناسبة، ومنها القوالب الشفافة القابلة للإزالة.",
    href: "/soins/orthodontie-aligneurs-kenitra",
  },
  {
    name: "تبييض الأسنان والقشور الخزفية",
    detail: "استشارة لتقييم صحة الأسنان واللثة ومناقشة خيارات التبييض والقشور بحسب حالة الأسنان.",
    href: "/soins/facettes-esthetique-kenitra",
  },
];

export default function ArabicHomePage() {
  return (
    <ArabicPage
      current="/ar"
      frenchPath="/"
      title="طبيب أسنان بالقنيطرة"
      intro="عيادة ميموزا سمايل للدكتور يونس العبيدي في حي ميموزا. نتحدث معك عن احتياجاتك ونشرح لك خيارات العلاج بعد الفحص."
      image="/assets/mimosa-hero-kenitra.jpg"
    >
      <section className={styles.section} aria-labelledby="ar-services">
        <h2 id="ar-services">خدمات طب الأسنان في عيادتنا</h2>
        <div className={styles.cards}>
          {services.map(({ name, detail, href }) => (
            <article className={styles.card} key={href}>
              <h3>{name}</h3>
              <p>{detail}</p>
              <Link href={href} hrefLang="fr-MA" className={styles.textLink}>
                تفاصيل الخدمة بالفرنسية
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.split} aria-labelledby="ar-find-us">
        <div>
          <h2 id="ar-find-us">زيارة عيادة ميموزا سمايل</h2>
          <p>لحجز موعد أو السؤال عن توفر موعد عاجل، تواصل معنا قبل التوجه إلى العيادة.</p>
          <div className={styles.inlineLinks}>
            <Link href="/ar/contact" className={styles.textLink}>التواصل والوصول إلى العيادة</Link>
            <Link href="/ar/urgence-dentaire" className={styles.textLink}>طوارئ الأسنان</Link>
          </div>
        </div>
        <ArabicClinicLocation />
      </section>
    </ArabicPage>
  );
}

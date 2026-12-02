import Link from "next/link";
import { buildPageMetadata } from "@/data/seo";
import { ArabicClinicLocation, ArabicPage } from "../ArabicPage";
import styles from "../arabic.module.css";

export const metadata = buildPageMetadata({
  title: "طوارئ الأسنان بالقنيطرة | عيادة ميموزا سمايل",
  description:
    "هل تحتاج إلى موعد عاجل للأسنان بالقنيطرة؟ اتصل بعيادة ميموزا سمايل في حي ميموزا أو راسلها على واتساب لمعرفة أقرب موعد متاح.",
  path: "/ar/urgence-dentaire",
  language: "ar-MA",
});

export default function ArabicEmergencyPage() {
  return (
    <ArabicPage
      current="/ar/urgence-dentaire"
      frenchPath="/urgence-dentaire-kenitra"
      title="طوارئ الأسنان بالقنيطرة"
      intro="إذا احتجت إلى موعد مستعجل، اتصل بعيادة ميموزا سمايل أو راسلنا على واتساب للتأكد من توفر موعد قبل التوجه إلى العيادة."
      image="/assets/caliora/69e0c6cccc3d18982bbe1100_dentique-15.avif"
      urgent
    >
      <section className={styles.section} aria-labelledby="ar-urgent-reasons">
        <h2 id="ar-urgent-reasons">أسباب طلب موعد عاجل</h2>
        <ul className={styles.reasonList}>
          <li>ألم الأسنان أو الضرس</li>
          <li>تورّم في اللثة أو الوجه، أو الاشتباه في خراج</li>
          <li>كسر سن أو سقوط تاج أو حشوة</li>
        </ul>
        <p>عند الاتصال، أخبرنا بموعد بدء الأعراض وما إذا كانت مرتبطة بإصابة أو بعلاج سابق. التقييم والتكلفة يتحددان بعد الفحص.</p>
      </section>

      <section className={styles.split} aria-labelledby="ar-urgent-access">
        <div>
          <h2 id="ar-urgent-access">الوصول إلى العيادة</h2>
          <p>تقع العيادة في حي ميموزا بالقرب من محطة القطار فائق السرعة بالقنيطرة.</p>
          <div className={styles.inlineLinks}>
            <Link href="/ar/contact" className={styles.textLink}>العنوان وطرق التواصل</Link>
            <Link href="/tarifs-mutuelles" hrefLang="fr-MA" className={styles.textLink}>التعرفة والتقدير المكتوب بالفرنسية</Link>
          </div>
        </div>
        <ArabicClinicLocation />
      </section>
    </ArabicPage>
  );
}

import Link from "next/link";
import { CLINIC_INFO } from "@/data/clinic-info";
import { buildPageMetadata } from "@/data/seo";
import { ArabicClinicLocation, ArabicPage } from "../ArabicPage";
import styles from "../arabic.module.css";

export const metadata = buildPageMetadata({
  title: "حجز موعد وعنوان عيادة ميموزا سمايل لطب الأسنان بالقنيطرة",
  description:
    "احجز موعداً بالهاتف أو واتساب لدى الدكتور يونس العبيدي. تعرّف على عنوان عيادة ميموزا سمايل بحي ميموزا وأوقات العمل وطريق الوصول.",
  path: "/ar/contact",
  language: "ar-MA",
});

export default function ArabicContactPage() {
  return (
    <ArabicPage
      current="/ar/contact"
      frenchPath="/contact-acces-kenitra"
      title="حجز موعد والوصول إلى العيادة"
      intro="عيادة ميموزا سمايل للدكتور يونس العبيدي، حي ميموزا بالقنيطرة. اتصل بنا أو راسلنا على واتساب لتحديد الموعد."
      image="/assets/mimosa-clinic-reception.jpg"
    >
      <section className={styles.split} aria-labelledby="ar-contact-title">
        <div>
          <h2 id="ar-contact-title">التواصل مع العيادة</h2>
          <p>اذكر سبب طلب الموعد والوقت المناسب لك، وسيساعدك فريق العيادة في تحديد أقرب موعد متاح.</p>
          <ul className={styles.contactList}>
            <li>
              الهاتف الثابت:{" "}
              <a href={CLINIC_INFO.phoneHref} className={styles.textLink}>
                <bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi>
              </a>
            </li>
            <li>
              الهاتف المحمول:{" "}
              <a href={CLINIC_INFO.mobileHref} className={styles.textLink}>
                <bdi dir="ltr">{CLINIC_INFO.mobileDisplay}</bdi>
              </a>
            </li>
            <li>
              البريد الإلكتروني:{" "}
              <a href={`mailto:${CLINIC_INFO.email}`} className={styles.textLink}>
                <bdi dir="ltr">{CLINIC_INFO.email}</bdi>
              </a>
            </li>
          </ul>
          <Link href="/ar/urgence-dentaire" className={styles.textLink}>كيفية طلب موعد عاجل للأسنان</Link>
        </div>
        <ArabicClinicLocation />
      </section>
    </ArabicPage>
  );
}

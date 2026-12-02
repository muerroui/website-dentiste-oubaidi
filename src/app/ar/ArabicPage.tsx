import Link from "next/link";
import type { ReactNode } from "react";
import { CLINIC_INFO } from "@/data/clinic-info";
import styles from "./arabic.module.css";

const AR_ROUTES = [
  { href: "/ar", label: "الرئيسية" },
  { href: "/ar/urgence-dentaire", label: "طوارئ الأسنان" },
  { href: "/ar/contact", label: "التواصل والوصول" },
] as const;

const whatsappMessages = {
  appointment: "مرحباً، أود حجز موعد لدى عيادة ميموزا سمايل بالقنيطرة.",
  urgent: "مرحباً، أحتاج إلى استشارة عاجلة للأسنان. هل يمكن إخباري بأقرب موعد متاح؟",
};

export function ArabicActions({
  mode = "appointment",
}: {
  mode?: keyof typeof whatsappMessages;
}) {
  const whatsapp = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappMessages[mode])}`;

  return (
    <div className={styles.actions}>
      <a href={CLINIC_INFO.phoneHref} className={styles.primary}>
        اتصل بالعيادة <bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi>
      </a>
      <a
        href={whatsapp}
        className={styles.secondary}
        target="_blank"
        rel="noopener noreferrer"
      >
        راسلنا على واتساب
      </a>
    </div>
  );
}

export function ArabicClinicLocation() {
  return (
    <div className={styles.infoBox}>
      <p>
        23 شارع شكيب أرسلان، إقامة خديجة أم المؤمنين، مكتب 01، حي ميموزا،
        القنيطرة 14000.
      </p>
      <p>
        من الاثنين إلى الجمعة: <bdi dir="ltr">09:00–19:30</bdi>
        <br />
        السبت: <bdi dir="ltr">09:00–14:30</bdi>
      </p>
      <a
        className={styles.textLink}
        href={CLINIC_INFO.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        عرض العنوان على خرائط Google
      </a>
    </div>
  );
}

interface ArabicPageProps {
  current: (typeof AR_ROUTES)[number]["href"];
  frenchPath: string;
  title: string;
  intro: string;
  image: string;
  children: ReactNode;
  urgent?: boolean;
}

export function ArabicPage({
  current,
  frenchPath,
  title,
  intro,
  image,
  children,
  urgent = false,
}: ArabicPageProps) {
  return (
    <div className={styles.site} lang="ar-MA" dir="rtl">
      <a href="#ar-content" className={styles.skip}>انتقل إلى المحتوى</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/ar" className={styles.brand} aria-label="عيادة ميموزا سمايل، الرئيسية">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-mimosa-smile.svg" alt="" width={40} height={40} />
            <span>
              <strong dir="ltr">MIMOSA SMILE</strong>
              <span>د. يونس العبيدي · القنيطرة</span>
            </span>
          </Link>
          <nav aria-label="القائمة الرئيسية" className={styles.nav}>
            {AR_ROUTES.map((route) => (
              <Link
                href={route.href}
                key={route.href}
                aria-current={route.href === current ? "page" : undefined}
              >
                {route.label}
              </Link>
            ))}
          </nav>
          <Link href={frenchPath} hrefLang="fr-MA" lang="fr" className={styles.language}>
            Français
          </Link>
        </div>
      </header>

      <main id="ar-content" className={styles.main}>
        <div className={styles.hero}>
          <div className={styles.heroBody}>
            <h1>{title}</h1>
            <p>{intro}</p>
            <ArabicActions mode={urgent ? "urgent" : "appointment"} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.heroImage} src={image} alt="" fetchPriority="high" />
        </div>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong dir="ltr">MIMOSA SMILE</strong>
            <p>عيادة طب الأسنان للدكتور يونس العبيدي · حي ميموزا، القنيطرة</p>
            <a href={CLINIC_INFO.phoneHref}><bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi></a>
          </div>
          <nav aria-label="روابط التذييل">
            <Link href="/ar/contact">العنوان وأوقات العمل</Link>
            <Link href="/ar/urgence-dentaire">طوارئ الأسنان</Link>
            <Link href={frenchPath} hrefLang="fr-MA" lang="fr">Français</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

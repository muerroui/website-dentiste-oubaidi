import Link from "next/link";
import { CLINIC_INFO } from "@/data/clinic-info";
import { FOOTER_LINK_GROUPS, NAV_PAGES, NAV_PAGES_AR, NAV_SOINS, NAV_SOINS_AR } from "@/data/navigation";

import { getArabicPath, getFrenchPath, getLocalizedPath, getLocalizedWhatsapp, type SiteLanguage } from "@/data/locales";

export function Footer({ language = "fr-MA", pathname = "/" }: { language?: SiteLanguage; pathname?: string } = {}) {
  const ar = language === "ar-MA";
  const t = (fr: string, arabic: string) => ar ? arabic : fr;
  const linkTo = (path: string) => getLocalizedPath(path, language);
  const labels = new Map([
    ...NAV_PAGES.map(({ href }, index) => [href, NAV_PAGES_AR[index]] as const),
    ...NAV_SOINS.map(({ href }, index) => [href, NAV_SOINS_AR[index].title] as const),
  ]);
  return (
    <footer className="footer">
      <div className="container in-footer">
        <div className="footer-layout">
          <div className="footer-brand">
            <Link href={linkTo("/")} className="footer-logo w-inline-block">
              <img
                src="/assets/logo-mimosa-smile-white.svg"
                loading="lazy"
                alt={t("Logo Mimosa Smile Kénitra", "شعار ميموزا سمايل بالقنيطرة")}
                className="footer-brand-logo-image"
              />
              <div className="logo-name">
                <div className="footer-brand-name-text">
                  <strong>{t(CLINIC_INFO.brandName, "ميموزا سمايل")}</strong>
                </div>
                <div className="footer-brand-slogan">
                  {t("Dr. Oubaidi · Clinique Dentaire Kénitra", "د. العبيدي · عيادة طب الأسنان بالقنيطرة")}
                </div>
              </div>
            </Link>
          </div>

          <div className="footer-primary">
            <div className="footer-contact-wrap">
              <div className="footer-contact-block">
                <div className="footer-label-text">{t("Prise de rendez-vous", "حجز موعد")}</div>
                <a href={CLINIC_INFO.phoneHref} className="footer-link-medium">
                  {t("Fixe : ", "الهاتف الثابت: ")}<bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi>
                </a>
                <a href={CLINIC_INFO.mobileHref} className="footer-link-medium">
                  {t("Mobile : ", "الهاتف المحمول: ")}<bdi dir="ltr">{CLINIC_INFO.mobileDisplay}</bdi>
                </a>
                <a
                  href={getLocalizedWhatsapp(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link-medium"
                >
                  {t("WhatsApp : ", "واتساب: ")}<bdi dir="ltr">{CLINIC_INFO.whatsappDisplay}</bdi>
                </a>
              </div>

              <div className="footer-contact-block">
                <div className="footer-label-text">
                  {t("Adresse & Accès au cabinet", "عنوان العيادة وطريق الوصول")}
                </div>
                <Link
                  href={linkTo("/contact-acces-kenitra")}
                  className="footer-link-medium"
                >
                  {ar ? "حي ميموزا، القنيطرة" : CLINIC_INFO.address.district + " — " + CLINIC_INFO.address.city}
                </Link>
                <Link
                  href={linkTo("/contact-acces-kenitra")}
                  className="footer-link-medium is-address"
                >
                  {t(CLINIC_INFO.address.full, "23 شارع شكيب أرسلان، إقامة خديجة أم المؤمنين، مكتب 01، القنيطرة 14000")}
                </Link>
                  <Link href={ar ? getFrenchPath(pathname) : getArabicPath(pathname)} className="footer-link-medium" lang={ar ? "fr" : "ar"} hrefLang={ar ? "fr-MA" : "ar-MA"}>
                    {t("العربية", "Français")}
                  </Link>
              </div>
            </div>

            <div className="footer-main-links">
              {FOOTER_LINK_GROUPS.map((group, index) => (
                <div key={group.title} className="footer-links-layout">
                  <div className="footer-label-text">{ar ? ["الصفحات والأدلة", "العلاجات والتخصصات"][index] : group.title}</div>
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={linkTo(link.href)}
                      className="footer-link-large"
                    >
                      {ar ? labels.get(link.href) ?? link.label : link.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="subfooter">
            <div className="footer-small-links is-left">
              <span className="footer-small-link">
                {t(CLINIC_INFO.legal.copyright, "© 2026 ميموزا سمايل القنيطرة · د. العبيدي")}
              </span>
              <span className="footer-small-link is-hide-mobile">
                {t(CLINIC_INFO.legal.order, "الهيئة الوطنية لأطباء الأسنان بالمغرب")}
              </span>
            </div>
            <div className="footer-small-links is-right is-hide-mobile">
              <Link href={linkTo("/contact-acces-kenitra")} className="footer-small-link">
                {t("Accès & Google Maps", "الوصول وخرائط Google")}
              </Link>
              <Link href="/sitemap.xml" className="footer-small-link">
                {t("Plan du site", "خريطة الموقع")}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-background">
        <div className="footer-overlay"></div>
        <img
          src="/assets/mimosa-forest-background.svg"
          loading="lazy"
          alt=""
          className="cover-image"
        />
      </div>
    </footer>
  );
}

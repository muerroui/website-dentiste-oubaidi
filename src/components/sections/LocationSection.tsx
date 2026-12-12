import type { SiteLanguage } from "@/data/locales";
import Link from "next/link";
import { getArabicPath } from "@/data/locales";
import { CLINIC_INFO_AR } from "@/data/clinic-info-ar";
import { CLINIC_INFO } from "@/data/clinic-info";

interface LocationSectionProps {
  variant?: "home" | "row";
  language?: SiteLanguage;
}

export function LocationSection({ variant = "home", language = "fr-MA" }: LocationSectionProps) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const ar = language === "ar-MA";
  const clinic = ar ? CLINIC_INFO_AR : CLINIC_INFO;
  if (variant === "row") {
    return (
      <section className="section no-paddings">
        <div className="locations-component">
          <div className="container">
            <div className="locations-wrap w-dyn-list">
              <div role="list" className="locations-list w-dyn-items">
                <div
                  role="listitem"
                  className="location-row-item w-variant-26da8ba5-1df1-e710-61b7-2bc53447d434 w-dyn-item"
                >
                  <div className="location-row-background">
                    <div className="parallax-wrap">
                      <img
                        src="/assets/mimosa-banner-location-1.png"
                        loading="eager"
                        alt={t("Clinique Mimosa Smile Quartier Mimosa Kénitra", "عيادة ميموزا سمايل في حي ميموزا بالقنيطرة")}
                        className="parallax-image"
                      />
                    </div>
                  </div>
                  <Link
                    href={ar ? getArabicPath("/contact-acces-kenitra") : "/contact-acces-kenitra"}
                    className="location-link-block is-2nd w-inline-block"
                  >
                    <div className="location-title">
                      <h2 className="heading is-small">
                        {t("Mimosa — Clinique à Kénitra", "ميموزا سمايل — عيادة الأسنان بالقنيطرة")}
                      </h2>
                      <img
                        loading="lazy"
                        src="/assets/caliora/69d91148a58b88b54b0d9a1b_arrow-dark-2.svg"
                        alt=""
                        className="location-icon"
                      />
                    </div>
                    <div className="spacing w-variant-ece6450b-87b0-9820-ed54-1d28ab1173ad"></div>
                    <div className="location-address">
                      <p className="paragraph is-medium">
                        {clinic.address.full}
                      </p>
                      <p className="paragraph is-medium">
                        {t("Tél :", "الهاتف:")} <bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi>
                      </p>
                    </div>
                    <div className="location-opening">
                      <p className="paragraph is-small">
                        {clinic.hours.weekdays}
                      </p>
                      <p className="paragraph is-small">
                        {clinic.hours.saturday}
                      </p>
                    </div>
                  </Link>
                </div>

                <div
                  role="listitem"
                  className="location-row-item w-variant-26da8ba5-1df1-e710-61b7-2bc53447d434 w-dyn-item"
                >
                  <div className="location-row-background">
                    <div className="parallax-wrap">
                      <img
                        src="/assets/mimosa-clinic-reception.jpg"
                        loading="eager"
                        alt={t("Urgences dentaires et accès Gare LGV Kénitra", "موقع عيادة ميموزا سمايل بالقنيطرة")}
                        className="parallax-image"
                      />
                    </div>
                  </div>
                  <Link
                    href={ar ? getArabicPath("/urgence-dentaire-kenitra") : "/urgence-dentaire-kenitra"}
                    className="location-link-block is-2nd w-inline-block"
                  >
                    <div className="location-title">
                      <h2 className="heading is-small">
                        {t("Accès Gare LGV & Urgences", "الوصول من محطة القطار بالقنيطرة وطوارئ الأسنان")}
                      </h2>
                      <img
                        loading="lazy"
                        src="/assets/caliora/69d91148a58b88b54b0d9a1b_arrow-dark-2.svg"
                        alt=""
                        className="location-icon"
                      />
                    </div>
                    <div className="spacing w-variant-ece6450b-87b0-9820-ed54-1d28ab1173ad"></div>
                    <div className="location-address">
                      <p className="paragraph is-medium">
                        {t("À 4 min de la Gare LGV Al Boraq", "بالقرب من محطة القطار بالقنيطرة")}
                      </p>
                      <p className="paragraph is-medium">
                        {t("Parking facile devant la clinique", "الاستفسار عن ركن السيارات قرب العيادة")}
                      </p>
                    </div>
                    <div className="location-opening">
                      <p className="paragraph is-small">
                        {t("Urgence dentaire · Selon disponibilité", "طوارئ الأسنان بالقنيطرة حسب المواعيد المتاحة")}
                      </p>
                      <p className="paragraph is-small">
                        {t("WhatsApp :", "واتساب:")} <bdi dir="ltr">{CLINIC_INFO.whatsappDisplay}</bdi>
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section no-paddings home-location-section">
      <div className="locations-component">
        <div className="container">
          <div className="locations-wrap w-dyn-list">
            <div role="list" className="locations-list w-dyn-items">
              <div role="listitem" className="location-item w-dyn-item">
                <Link
                  href={ar ? getArabicPath("/contact-acces-kenitra") : "/contact-acces-kenitra"}
                  className="location-link-block w-inline-block"
                >
                  <div className="location-title">
                    <h2 className="heading is-small">
                      {t("Mimosa — Clinique à Kénitra", "ميموزا سمايل — عيادة الأسنان بالقنيطرة")}
                    </h2>
                    <img
                      loading="lazy"
                      src="/assets/caliora/69d91148a58b88b54b0d9a1b_arrow-dark-2.svg"
                      alt=""
                      className="location-icon"
                    />
                  </div>
                  <div className="spacing w-variant-ece6450b-87b0-9820-ed54-1d28ab1173ad"></div>
                  <div className="location-address">
                    <p className="paragraph is-medium">
                      {clinic.address.full}
                    </p>
                    <p className="paragraph is-medium">
                      {t("Tél :", "الهاتف:")} <bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi>
                    </p>
                  </div>
                  <div className="location-opening">
                    <p className="paragraph is-small">
                      {clinic.hours.weekdays}
                    </p>
                    <p className="paragraph is-small">
                      {clinic.hours.saturday}
                    </p>
                  </div>
                </Link>
              </div>
              <div role="listitem" className="location-item w-dyn-item">
                <Link
                  href={ar ? getArabicPath("/urgence-dentaire-kenitra") : "/urgence-dentaire-kenitra"}
                  className="location-link-block w-inline-block"
                >
                  <div className="location-title">
                    <h2 className="heading is-small">
                      {t("Accès Gare LGV & Urgences", "الوصول من محطة القطار بالقنيطرة وطوارئ الأسنان")}
                    </h2>
                    <img
                      loading="lazy"
                      src="/assets/caliora/69d91148a58b88b54b0d9a1b_arrow-dark-2.svg"
                      alt=""
                      className="location-icon"
                    />
                  </div>
                  <div className="spacing w-variant-ece6450b-87b0-9820-ed54-1d28ab1173ad"></div>
                  <div className="location-address">
                    <p className="paragraph is-medium">
                      {t("À 4 min de la Gare LGV Kénitra", "بالقرب من محطة القطار بالقنيطرة")}
                    </p>
                    <p className="paragraph is-medium">
                      {t("Parking facile · WhatsApp", "تواصل عبر واتساب")} <bdi dir="ltr">{CLINIC_INFO.whatsappDisplay}</bdi>
                    </p>
                  </div>
                  <div className="location-opening">
                    <p className="paragraph is-small">
                      {t("Urgence dentaire · Selon disponibilité", "طوارئ الأسنان بالقنيطرة حسب المواعيد المتاحة")}
                    </p>
                    <p className="paragraph is-small">
                      {t("Devis dentaire écrit avant chaque soin", "تقدير مكتوب لتكلفة العلاج قبل البدء")}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="spacing"></div>
        <div className="locations-image">
          <div className="parallax-wrap">
            <img
              src="/assets/mimosa-clinic-reception.jpg"
              loading="lazy"
              alt={t("Intérieur architectural et réception lumineuse de la clinique Mimosa Smile Dentiste à Kénitra", "فضاء الاستقبال بعيادة ميموزا سمايل لطب الأسنان بالقنيطرة")}
              className="parallax-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import { CtaButton } from "@/components/ui/CtaButton";

import { getLocalizedPath, type SiteLanguage } from "@/data/locales";

interface BookVisitCtaSectionProps {
  language?: SiteLanguage;
  badge?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function BookVisitCtaSection({
  language = "fr-MA",
  badge = language === "ar-MA" ? "احجز موعدك" : "Réserver votre créneau",
  title = language === "ar-MA" ? "احجز زيارتك للعيادة" : "Planifier votre visite",
  description = language === "ar-MA" ? "أرسل طلب موعد عبر الاستمارة، أو تواصل مع فريق العيادة بالهاتف أو واتساب لمعرفة المواعيد المتاحة." : "Envoyez une demande de rendez-vous via le formulaire, ou contactez le cabinet par téléphone ou WhatsApp pour connaître les disponibilités.",
  ctaLabel = language === "ar-MA" ? "حجز موعد" : "Prendre rendez-vous",
  ctaHref = "/contact-acces-kenitra",
}: BookVisitCtaSectionProps) {
  return (
    <section
      className="section book-visit-section"
      aria-labelledby="book-visit-title"
    >
      <div className="container">
        <div className="book-visit-card">
          <div className="book-visit-content">
            <div className="book-visit-pill">
              <span>{badge}</span>
            </div>

            <h2 id="book-visit-title" className="book-visit-heading">
              {title}
            </h2>

            <p className="book-visit-description">{description}</p>

            <div className="book-visit-actions">
              <CtaButton label={ctaLabel} href={getLocalizedPath(ctaHref, language)} />
            </div>
          </div>

          <div className="book-visit-stage" aria-hidden="true">
            <img
              src="/assets/mimosa-book-visit-illustration.svg"
              alt=""
              loading="lazy"
              className="book-visit-svg-illustration"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

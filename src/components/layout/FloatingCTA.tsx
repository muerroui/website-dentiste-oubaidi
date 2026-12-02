import { CLINIC_INFO } from "@/data/clinic-info";

import { getLocalizedWhatsapp, type SiteLanguage } from "@/data/locales";

export function FloatingCTA({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const ar = language === "ar-MA";
  return (
    <div className="mobile-sticky-cta">
      <a href={CLINIC_INFO.phoneHref} className="mobile-sticky-btn is-call">
        {ar ? "اتصل بالعيادة" : "Appeler Cabinet"}
      </a>
      <a
        href={getLocalizedWhatsapp(language)}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-btn is-whatsapp"
      >
        {ar ? "موعد عبر واتساب" : "RDV WhatsApp"}
      </a>
    </div>
  );
}

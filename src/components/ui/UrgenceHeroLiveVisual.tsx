"use client";

import { useEffect, useState } from "react";
import type { SiteLanguage } from "@/data/locales";
import { CLINIC_INFO } from "@/data/clinic-info";

function getMoroccoOpenStatus(language: SiteLanguage): { isOpen: boolean; label: string; sub: string } {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Casablanca",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 10);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const mins = (hour === 24 ? 0 : hour) * 60 + minute;

  if (weekday === "Sun") {
    return {
      isOpen: false,
      label: t("Hors horaires habituels", "خارج أوقات العمل المعتادة"),
      sub: t("Autre rendez-vous possible selon disponibilité : appelez", "قد يتاح موعد آخر حسب التوفر: اتصل بالعيادة"),
    };
  }
  const closeMin = weekday === "Sat" ? 870 : 1170;
  if (mins >= 540 && mins < closeMin) {
    return {
      isOpen: true,
      label: t("Dans les horaires habituels", "ضمن أوقات العمل المعتادة"),
      sub: t("Appelez pour confirmer un créneau, notamment les jours fériés", "اتصل لتأكيد الموعد، خاصة في أيام العطل"),
    };
  }
  return {
    isOpen: false,
    label: t("Hors horaires habituels", "خارج أوقات العمل المعتادة"),
    sub: t("Autre rendez-vous possible selon disponibilité : appelez", "قد يتاح موعد آخر حسب التوفر: اتصل بالعيادة"),
  };
}

export function UrgenceHeroLiveVisual({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const [status, setStatus] = useState<{
    isOpen: boolean;
    label: string;
    sub: string;
  } | null>(null);

  useEffect(() => {
    setStatus(getMoroccoOpenStatus(language));
    const id = setInterval(() => setStatus(getMoroccoOpenStatus(language)), 60_000);
    return () => clearInterval(id);
  }, [language]);

  return (
    <aside className="urg-live-panel mimosa-hero-enter is-delayed">
      {/* Ondes radar continues */}
      <div className="urg-radar-stage" aria-hidden="true">
        <span className="urg-radar-ring is-1" />
        <span className="urg-radar-ring is-2" />
        <span className="urg-radar-ring is-3" />
        <div className="urg-radar-core">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>

        <div className="urg-floating-chip is-top">
          <span className="urg-chip-dot" />
          <span>{t("Créneaux sur appel", "اتصل لمعرفة المواعيد المتاحة")}</span>
        </div>
        <div className="urg-floating-chip is-bottom">
          <span>{t("Gare LGV · 4 min", "بالقرب من محطة القطار بالقنيطرة")}</span>
        </div>
      </div>

      <div className="urg-live-status-box">
        <div className="urg-live-status-row">
          <span
            className={`urg-live-indicator${status?.isOpen ? " is-open" : ""}`}
            aria-hidden="true"
          />
          <div>
            <div className="urg-live-status-title">
              {status ? status.label : t("Accueil prioritaire · Dr. Oubaidi", "استقبال الحالات الطارئة · الدكتور العبيدي")}
            </div>
            <div className="urg-live-status-sub">
              {status
                ? status.sub
                : t("23 Av. Chakib Arslan, Quartier Mimosa, Kénitra", "23 شارع شكيب أرسلان، حي ميموزا، القنيطرة")}
            </div>
          </div>
        </div>
        <div className="urg-live-meta">
          <span>{t(CLINIC_INFO.address.district, "حي ميموزا")}</span>
          <span aria-hidden="true">·</span>
          <span>{t("Parking devant l’entrée", "الاستفسار عن ركن السيارات قرب المدخل")}</span>
        </div>
      </div>
    </aside>
  );
}

"use client";

import { useState } from "react";
import type { SiteLanguage } from "@/data/locales";

interface RouteOption {
  id: string;
  label: string;
  duration: string;
  distance: string;
  hint: string;
}

const ROUTES: RouteOption[] = [
  {
    id: "lgv",
    label: "Gare LGV",
    duration: "4 min",
    distance: "1,4 km",
    hint: "Via Av. Mohamed V → Av. Chakib Arslan · Parking devant l’entrée",
  },
  {
    id: "centre",
    label: "Centre-Ville",
    duration: "6 min",
    distance: "2,1 km",
    hint: "Direction Quartier Mimosa · Résidence Khadija Oum Al Mouminine",
  },
  {
    id: "mehdia",
    label: "Bir Rami / Mehdia",
    duration: "10 min",
    distance: "4,8 km",
    hint: "Accès direct Av. Chakib Arslan · Bureau 01, Kénitra 14000",
  },
];

const ROUTES_AR: RouteOption[] = [
  {
    id: "lgv",
    label: "محطة القطار بالقنيطرة",
    duration: "4 دقائق",
    distance: "1.4 كم",
    hint: "عبر شارع محمد الخامس ثم شارع شكيب أرسلان. استفسر عن ركن السيارات قرب المدخل.",
  },
  {
    id: "centre",
    label: "وسط المدينة",
    duration: "6 دقائق",
    distance: "2.1 كم",
    hint: "في اتجاه حي ميموزا، إقامة خديجة أم المؤمنين.",
  },
  {
    id: "mehdia",
    label: "بئر الرامي / المهدية",
    duration: "المدة حسب نقطة الانطلاق",
    distance: "",
    hint: "الوصول مباشرة عبر شارع شكيب أرسلان، المكتب 01، القنيطرة 14000.",
  },
];

export function AccessRouteWidget({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const routes = language === "ar-MA" ? ROUTES_AR : ROUTES;
  const [activeId, setActiveId] = useState<string>(routes[0].id);
  const activeRoute = routes.find((r) => r.id === activeId) ?? routes[0];

  return (
    <div
      className="access-route-card"
      aria-label={t("Simulateur de trajet vers Mimosa Smile Kénitra", "مسارات الوصول إلى عيادة ميموزا سمايل بالقنيطرة")}
    >
      <div className="access-route-tabs" role="tablist" aria-label={t("Point de départ", "نقطة الانطلاق")}>
        {routes.map((route) => {
          const isActive = route.id === activeId;
          return (
            <button
              key={route.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`access-route-tab${isActive ? " is-active" : ""}`}
              onClick={() => setActiveId(route.id)}
            >
              {route.label}
            </button>
          );
        })}
      </div>

      <div className="access-route-visual" key={activeRoute.id}>
        <div className="access-route-node is-origin">
          <span className="access-route-dot" aria-hidden="true" />
          <span>{activeRoute.label}</span>
        </div>

        <div className="access-route-track" aria-hidden="true">
          <span className="access-route-line" />
          <span className="access-route-badge">
            {activeRoute.duration}{activeRoute.distance ? ` · ${activeRoute.distance}` : ""}
          </span>
        </div>

        <div className="access-route-node is-dest">
          <span className="access-route-beacon" aria-hidden="true" />
          <span>{t("Mimosa Smile", "ميموزا سمايل")}</span>
        </div>
      </div>

      <p className="access-route-hint">{activeRoute.hint}</p>
    </div>
  );
}

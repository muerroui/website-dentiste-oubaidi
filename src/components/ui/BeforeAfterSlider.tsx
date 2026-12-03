"use client";

import { useState } from "react";
import type { SiteLanguage } from "@/data/locales";

export function BeforeAfterSlider({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const [position, setPosition] = useState(50);
  const ar = language === "ar-MA";
  const t = (fr: string, arabic: string) => ar ? arabic : fr;

  return (
    <section
      className="section home-before-after"
      aria-labelledby="before-after-title"
    >
      <div className="container">
        <header className="before-after-header">
          <p className="before-after-eyebrow">{t("Aperçu esthétique", "لمحة عن تجميل الأسنان")}</p>
          <h2 id="before-after-title" className="heading is-medium">
            {t("Éclat naturel, sourire préservé", "إشراقة طبيعية مع الحفاظ على ابتسامتك")}
          </h2>
          <p className="paragraph">
            {t("Comparez un sourire avant soin à gauche et après éclaircissement médical à droite.", "قارن بين الابتسامة قبل التبييض على اليمين وبعد التبييض الطبي على اليسار.")}
          </p>
        </header>
        <div
          className="before-after-slider"
          aria-label={t("Comparateur avant après des sourires", "مقارنة الابتسامة قبل التبييض وبعده")}
          style={{ "--compare-position": `${position}%` } as React.CSSProperties}
        >
          <div className="before-after-viewport">
            <img
              className="before-after-layer before-after-before"
              src="/assets/sourire-selection-avant.webp"
              alt={t("Sourire avant traitement", "الابتسامة قبل العلاج")}
              loading="lazy"
            />
            <div
              className="before-after-after-layer"
              style={{ clipPath: ar ? `inset(0 ${position}% 0 0)` : `inset(0 0 0 ${position}%)` }}
            >
              <img
                className="before-after-layer before-after-after"
                src="/assets/sourire-selection-apres.webp"
                alt={t("Sourire après traitement", "الابتسامة بعد العلاج")}
                loading="lazy"
              />
            </div>
            <div className="before-after-divider" aria-hidden="true"></div>
            <input
              id="before-after-control"
              className="before-after-control"
              type="range"
              min={0}
              max={100}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label={t("Position de comparaison avant après", "موضع المقارنة قبل العلاج وبعده")}
              aria-valuetext={ar ? `${position}٪ قبل العلاج، ${100 - position}٪ بعده` : `${position}% avant, ${100 - position}% après`}
            />
          </div>
        </div>
        <p className="before-after-note">
          {t("Visuel pédagogique illustratif : chaque protocole esthétique est validé après bilan clinique personnalisé.", "صورة توضيحية. تُحدّد خطة التجميل المناسبة بعد فحص سريري لكل حالة.")}
        </p>
      </div>
    </section>
  );
}

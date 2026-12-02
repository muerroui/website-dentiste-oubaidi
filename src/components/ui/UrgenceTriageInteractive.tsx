"use client";

import { useState } from "react";
import type { SiteLanguage } from "@/data/locales";
import { CLINIC_INFO } from "@/data/clinic-info";

interface TriageCase {
  id: string;
  title: string;
  desc: string;
  immediateTip: string;
}

const TRIAGE_CASES: TriageCase[] = [
  {
    id: "rage",
    title: "Rage de dents aiguë",
    desc: "Douleur lancinante, pulsatile ou réveillant la nuit, sensibilité au chaud/froid.",
    immediateTip:
      "Évitez le chaud/froid et ne posez jamais d’aspirine sur la gencive. Un pansement calmant ou traitement canalaire soulage rapidement.",
  },
  {
    id: "abces",
    title: "Abcès & gonflement",
    desc: "Joue ou gencive enflée, boule douloureuse ou sensation de pression.",
    immediateTip:
      "Appliquez du froid à l’extérieur de la joue (10 min). Ne percez jamais la gencive et consultez rapidement pour drainer l’infection.",
  },
  {
    id: "cassee",
    title: "Dent cassée ou expulsée",
    desc: "Choc, chute ou fracture dentaire nécessitant une prise en charge rapide.",
    immediateTip:
      "Si la dent est expulsée, tenez-la par la couronne et conservez-la dans du lait ou sérum physiologique sans frotter la racine.",
  },
  {
    id: "saignement",
    title: "Saignement persistant",
    desc: "Saignement gingival abondant ou suite opératoire difficile à calmer.",
    immediateTip:
      "Mordez fermement une compresse stérile propre pendant 15 à 20 minutes sans rincer vigoureusement.",
  },
  {
    id: "couronne",
    title: "Couronne ou plombage tombé",
    desc: "Prothèse descellée, facette décollée ou obturation perdue.",
    immediateTip:
      "Gardez la couronne propre dans une boîte et n’utilisez surtout pas de colle ménagère. Nous la rescellons proprement au cabinet.",
  },
  {
    id: "extraction",
    title: "Douleur après extraction",
    desc: "Douleur persistante ou alvéolite quelques jours après une extraction.",
    immediateTip:
      "Ne fumez pas et ne faites pas de bains de bouche agressifs. Un pansement alvéolaire apaisant calme la douleur dès la pose.",
  },
];

const TRIAGE_CASES_AR: TriageCase[] = [
  {
    id: "rage",
    title: "ألم شديد في الأسنان",
    desc: "ألم نابض أو حاد يوقظك ليلاً، أو حساسية تجاه المشروبات الساخنة والباردة.",
    immediateTip:
      "تجنب ما يثير الألم من حرارة أو برودة، ولا تضع الأسبرين مباشرة على اللثة. بعد الفحص يحدد الطبيب ما إذا كانت ضمادة مهدئة أو معالجة عصب السن مناسبة.",
  },
  {
    id: "abces",
    title: "خراج وتورّم",
    desc: "تورم الخد أو اللثة، أو كتلة مؤلمة أو إحساس بالضغط.",
    immediateTip:
      "ضع كمادة باردة على الخد من الخارج لعشر دقائق. تجنب ثقب اللثة، واطلب فحصاً سريعاً ليقيّم الطبيب الحاجة إلى تصريف الخراج.",
  },
  {
    id: "cassee",
    title: "سن مكسور أو مخلوع بسبب صدمة",
    desc: "إصابة أو سقوط أو كسر في السن يتطلب تقييماً سريعاً.",
    immediateTip:
      "إذا خرج سن دائم من مكانه، أمسكه من التاج واحفظه في الحليب أو محلول ملحي دون فرك الجذر. اتصل فوراً بطبيب أسنان.",
  },
  {
    id: "saignement",
    title: "نزيف مستمر",
    desc: "نزيف غزير من اللثة أو نزيف يصعب إيقافه بعد العلاج.",
    immediateTip:
      "اضغط على شاش معقّم نظيف بالعض لمدة 15 إلى 20 دقيقة وتجنب المضمضة القوية. إذا كان النزيف غزيراً ولا يتوقف، اطلب المساعدة فوراً.",
  },
  {
    id: "couronne",
    title: "سقوط تاج أو حشوة",
    desc: "انفصال تركيبة أو قشرة تجميلية أو سقوط حشوة.",
    immediateTip:
      "احفظ التاج نظيفاً في علبة وتجنب استعمال الغراء المنزلي. يفحص الطبيب السن ويقرر إن كان تثبيت التاج من جديد ممكناً.",
  },
  {
    id: "extraction",
    title: "ألم بعد خلع السن",
    desc: "ألم مستمر أو التهاب السنخ بعد أيام من خلع السن.",
    immediateTip:
      "تجنب التدخين وغسول الفم المهيّج. بعد التقييم، قد يضع الطبيب ضمادة مهدئة في موضع الخلع.",
  },
];
function renderCaseIcon(id: string) {
  switch (id) {
    case "rage":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case "abces":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
    case "cassee":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9.5 9l5 5" />
        </svg>
      );
    case "saignement":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    case "couronne":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
  }
}

export function UrgenceTriageInteractive({ language = "fr-MA" }: { language?: SiteLanguage } = {}) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const cases = language === "ar-MA" ? TRIAGE_CASES_AR : TRIAGE_CASES;
  const [selectedId, setSelectedId] = useState<string>(cases[0].id);
  const selected =
    cases.find((c) => c.id === selectedId) ?? cases[0];

  const waHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    t(`Bonjour Cabinet Mimosa Smile (Dr. Oubaidi, Kénitra), j'ai une urgence : ${selected.title}. Pouvez-vous me recevoir aujourd'hui ?`, `مرحباً، عيادة ميموزا سمايل (الدكتور العبيدي، القنيطرة). لدي حالة طارئة: ${selected.title}. ما أقرب موعد متاح؟`)
  )}`;

  return (
    <div className="urg-triage-wrap">
      <div className="urg-cases-grid" role="tablist" aria-label={t("Motifs d'urgence", "أسباب طوارئ الأسنان")}>
        {cases.map((item, idx) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`urg-case-card is-interactive${
                isSelected ? " is-selected" : ""
              }`}
              onClick={() => setSelectedId(item.id)}
            >
              <div className="urg-case-icon" aria-hidden="true">
                {renderCaseIcon(item.id)}
              </div>
              <div className="urg-case-body">
                <div className="urg-case-top-row">
                  <span className="urg-case-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {isSelected && (
                    <span className="urg-case-active-tag">{t("Sélectionné", "محدد")}</span>
                  )}
                </div>
                <h3 className="heading is-xsmall" style={{ margin: "0.2rem 0 0.3rem" }}>
                  {item.title}
                </h3>
                <p className="paragraph" style={{ margin: 0, fontSize: "0.9rem" }}>
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Panneau dynamique réagissant au motif sélectionné */}
      <div className="urg-triage-live-box" key={selected.id}>
        <div className="urg-triage-live-info">
          <span className="label-text">{t("Conseil immédiat", "ماذا تفعل الآن؟")} · {selected.title}</span>
          <p className="paragraph" style={{ margin: "0.35rem 0 0" }}>
            {selected.immediateTip}
          </p>
        </div>
        <div className="urg-triage-live-actions">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="urg-btn-primary"
          >
            {t("WhatsApp :", "واتساب:")} {selected.title} ↗
          </a>
        </div>
      </div>
    </div>
  );
}

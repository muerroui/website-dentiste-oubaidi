"use client";

import { useState } from "react";
import { CLINIC_INFO } from "@/data/clinic-info";
import type { SiteLanguage } from "@/data/locales";

const labels = {
  "fr-MA": {
    heading: "Demander un avis clinique",
    intro: "Une question suite à cet article ? Écrivez directement au cabinet du Dr. Oubaidi à Kénitra.",
    name: "Nom complet",
    phone: "Téléphone",
    phoneExample: "Téléphone (ex. 06 61 ...)",
    need: "Soin souhaité",
    needExample: "Ex. Couronne zircone, bilan...",
    send: "Contacter sur WhatsApp",
    call: "Ou appeler :",
    reassurance: "Disponibilités sur appel · Quartier Mimosa, Kénitra",
    greeting: "Bonjour Cabinet Mimosa Smile (Dr. Oubaidi, Kénitra),",
    subject: (title: string) => `Suite à votre article « ${title} », je souhaite un rendez-vous :`,
    defaultName: "Patient",
    nameField: "Nom",
    needField: "Besoin",
  },
  "ar-MA": {
    heading: "اطلب رأي طبيب الأسنان",
    intro: "هل لديك سؤال بعد قراءة المقال؟ راسل عيادة الدكتور العبيدي بالقنيطرة مباشرة.",
    name: "الاسم الكامل",
    phone: "رقم الهاتف (اختياري)",
    phoneExample: "رقم الهاتف",
    need: "الاستفسار (اختياري)",
    needExample: "مثلاً: سؤال عن تاج الأسنان أو الفحص",
    send: "تواصل عبر واتساب",
    call: "أو اتصل على",
    reassurance: "التواصل خلال أوقات العمل · حي ميموزا، القنيطرة",
    greeting: "مرحبًا، أود التواصل مع عيادة ميموزا سمايل بالقنيطرة.",
    subject: (title: string) => `بعد قراءتي لمقالكم «${title}»، أود الاستفسار عن:`,
    defaultName: "مريض",
    nameField: "الاسم",
    needField: "الطلب",
  },
} as const;

interface ArticleSidebarFormProps {
  articleTitle: string;
  language?: SiteLanguage;
}

export function ArticleSidebarForm({ articleTitle, language = "fr-MA" }: ArticleSidebarFormProps) {
  const copy = labels[language];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      copy.greeting,
      copy.subject(articleTitle),
      `- ${copy.nameField} : ${name.trim() || copy.defaultName}`,
    ];
    if (phone.trim()) lines.push(`- ${copy.phone} : ${phone.trim()}`);
    if (need.trim()) lines.push(`- ${copy.needField} : ${need.trim()}`);

    const url = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mimosa-sidebar-consult-card">
      <div className="mimosa-sidebar-icon-badge" aria-hidden="true">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </div>

      <h2 className="heading is-small" style={{ margin: 0 }}>
        {copy.heading}
      </h2>
      <p className="paragraph mimosa-sidebar-sub">
        {copy.intro}
      </p>

      <form onSubmit={handleSubmit} className="mimosa-sidebar-form">
        <input
          type="text"
          className="mimosa-sidebar-input"
          placeholder={copy.name}
          aria-label={copy.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label htmlFor="article-sidebar-phone" className="field-label">{copy.phone}</label>
        <input
          id="article-sidebar-phone"
          type="tel"
          className="mimosa-sidebar-input"
          placeholder={copy.phoneExample}
          aria-label={copy.phone}
          dir="ltr"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          type="text"
          className="mimosa-sidebar-input"
          placeholder={copy.needExample}
          aria-label={copy.need}
          value={need}
          onChange={(e) => setNeed(e.target.value)}
        />
        <button type="submit" className="mimosa-sidebar-submit">
          {copy.send}
        </button>
        <a href={CLINIC_INFO.phoneHref} className="mimosa-sidebar-call-link">
          {copy.call} <bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi>
        </a>
        <div className="mimosa-sidebar-reassurance">
          {copy.reassurance}
        </div>
      </form>
    </div>
  );
}

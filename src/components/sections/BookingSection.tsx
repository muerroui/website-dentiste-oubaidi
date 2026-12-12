"use client";

import { useState } from "react";
import type { SiteLanguage } from "@/data/locales";
import { CLINIC_INFO } from "@/data/clinic-info";
import { ContactQuickButtons } from "@/components/ui/CtaButton";
import { ClinicHoursCard } from "@/components/ui/ClinicHoursCard";

const CARE_OPTIONS = [
  "Bilan & Contrôle",
  "Détartrage Doux",
  "Facettes E-max",
  "Implant Dentaire 3D",
];

const CARE_OPTIONS_AR = [
  "فحص الأسنان والمتابعة",
  "إزالة الجير",
  "قشور إي ماكس",
  "زراعة الأسنان بتخطيط ثلاثي الأبعاد",
  "ألم أو حالة مستعجلة",
  "علاج آخر أو لست متأكداً",
];

const TIME_OPTIONS = [
  { value: "Dès que possible (urgence)", label: "Dès que possible" },
  { value: "Matinée (09h00 – 13h00)", label: "Matinée (09h–13h)" },
  { value: "Après-midi / Fin de journée", label: "Après-midi / Soir" },
  { value: "Samedi (09h00 – 14h30)", label: "Samedi" },
];

const TIME_OPTIONS_AR = [
  { value: "في أقرب موعد متاح", label: "في أقرب موعد متاح" },
  { value: "صباحاً (09:00–13:00)", label: "صباحاً (09:00–13:00)" },
  { value: "بعد الظهر أو آخر النهار", label: "بعد الظهر أو آخر النهار" },
  { value: "السبت (09:00–14:30)", label: "السبت" },
];

const PRIORITY_OPTIONS = [
  "Douleur aiguë ou urgence dentaire",
  "Éclat du sourire et esthétique E-max",
  "Bilan complet et détartrage",
  "Devis écrit avant traitement planifié",
];

const PRIORITY_OPTIONS_AR = [
  "ألم شديد أو حالة طارئة",
  "تبييض الأسنان أو تركيب قشور إي ماكس",
  "فحص كامل وإزالة الجير",
  "تقدير مكتوب لتكلفة العلاج قبل البدء",
];
interface BookingSectionProps {
  showHours?: boolean;
  language?: SiteLanguage;
}

export function BookingSection({ showHours = false, language = "fr-MA" }: BookingSectionProps) {
  const t = (fr: string, ar: string) => language === "ar-MA" ? ar : fr;
  const ar = language === "ar-MA";
  const careOptions = ar ? CARE_OPTIONS_AR : CARE_OPTIONS;
  const timeOptions = ar ? TIME_OPTIONS_AR : TIME_OPTIONS;
  const priorityOptions = ar ? PRIORITY_OPTIONS_AR : PRIORITY_OPTIONS;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneStatus, setPhoneStatus] = useState<"idle" | "ok" | "error">("idle");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [selectedCare, setSelectedCare] = useState(ar ? "" : careOptions[0]);
  const [selectedTime, setSelectedTime] = useState(timeOptions[0].value);
  const [priorities, setPriorities] = useState<string[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [nameError, setNameError] = useState(false);

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validateMaPhone = (raw: string): boolean => {
    const trimmed = raw.trim().replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15));
    if (!trimmed) {
      setPhoneStatus("idle");
      return true;
    }
    const cleaned = trimmed.replace(/[\s.-]/g, "");
    const valid = /^(?:0|\+?212)?[5-7]\d{8}$/.test(cleaned);
    setPhoneStatus(valid ? "ok" : "error");
    return valid;
  };

  const togglePriority = (item: string) => {
    setPriorities((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);
    if (!validateMaPhone(phone)) return;

    const lines = [
      t("Bonjour Cabinet Mimosa Smile (Dr. Oubaidi, Kénitra),", "مرحباً، عيادة ميموزا سمايل (الدكتور العبيدي، القنيطرة)،"),
      t("Je souhaite demander un rendez-vous :", "أود طلب موعد:"),
      `- ${t("Patient :", "الاسم:")} ${name.trim() || t("Patient", "المريض")}`,
      `- ${t("Disponibilité :", "الموعد المفضل:")} ${selectedTime}`,
    ];
    if (selectedCare) lines.push(`- ${t("Soin souhaité :", "العلاج المطلوب:")} ${selectedCare}`);
    if (priorities.length) lines.push(`- ${t("Priorité :", "الأولوية:")} ${priorities.join(ar ? "، " : ", ")}`);
    if (phone.trim()) lines.push(`- ${t("Téléphone :", "الهاتف:")} ${phone.trim()}`);
    if (email.trim()) lines.push(`- ${t("Email :", "البريد الإلكتروني:")} ${email.trim()}`);
    if (message.trim()) lines.push(`- ${t("Motif :", "سبب الاستشارة:")} ${message.trim()}`);

    setSubmitted(true);
    const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section light-strong">
      <div className="container">
        <div id="form-section" className="flex-wrap">
          <div className="col-2">
            <div className="contact-cta-wrap">
              <h2 className="heading is-large">{t("Réserver votre créneau", "حجز موعد عند طبيب الأسنان")}</h2>
              <ContactQuickButtons language={language} />
              {showHours && <ClinicHoursCard language={language} />}
            </div>
          </div>

          <div className="col-2">
            <div className="form-layout">
              <div className="the-form w-form">
                <form
                  id="wf-form-Request-form"
                  name="wf-form-Request-form"
                  onSubmit={handleSubmit}
                >
                  <div
                    className={`form-field-wrap${
                      focusedField === "Name" ? " is-focused" : ""
                    }${name.trim() ? " has-value" : ""}`}
                  >
                    <label htmlFor="Name" className="field-label">
                      {t("Nom complet", "الاسم الكامل (مطلوب)")}
                    </label>
                    <input
                      className="field w-input"
                      maxLength={256}
                      name="Name"
                      type="text"
                      id="Name"
                      value={name}
                      onChange={(e) => { setName(e.target.value); setNameError(false); }}
                      onFocus={() => setFocusedField("Name")}
                      onBlur={() => setFocusedField(null)}
                      required
                      aria-invalid={nameError}
                    />
                    {nameError && <div className="field-helper-feedback is-error" role="alert">{t("Veuillez saisir votre nom.", "يرجى إدخال الاسم الكامل.")}</div>}
                  </div>

                  <div
                    className={`form-field-wrap${
                      focusedField === "Phone" ? " is-focused" : ""
                    }${phone.trim() ? " has-value" : ""}`}
                  >
                    <label htmlFor="Phone" className="field-label">
                      {t("Téléphone", "رقم الهاتف (اختياري)")}
                    </label>
                    <input
                      className="field w-input"
                      maxLength={256}
                      name="Phone"
                      type="tel"
                      dir="ltr"
                      id="Phone"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneStatus === "error") {
                          validateMaPhone(e.target.value);
                        }
                      }}
                      onFocus={() => setFocusedField("Phone")}
                      onBlur={() => {
                        setFocusedField(null);
                        validateMaPhone(phone);
                      }}
                      aria-invalid={phoneStatus === "error"}
                    />
                    <div
                      className={`field-helper-feedback${
                        phoneStatus === "error"
                          ? " is-error"
                          : phoneStatus === "ok"
                          ? " is-ok"
                          : ""
                      }`}
                      aria-live="polite"
                    >
                      {phoneStatus === "error"
                        ? t("Format attendu : 10 chiffres marocains (ex. 06 12 34 56 78).", "أدخل رقم هاتف مغربياً، مثل 06 12 34 56 78 أو +212 6 12 34 56 78.")
                        : phoneStatus === "ok"
                        ? t("Numéro valide pour le rappel du secrétariat.", "رقم صالح لتواصل فريق الاستقبال معك.")
                        : ""}
                    </div>
                  </div>

                  <div
                    className={`form-field-wrap${
                      focusedField === "Email" ? " is-focused" : ""
                    }${email.trim() ? " has-value" : ""}`}
                  >
                    <label htmlFor="Email-3" className="field-label">
                      {t("E-mail (optionnel)", "البريد الإلكتروني (اختياري)")}
                    </label>
                    <input
                      className="field w-input"
                      maxLength={256}
                      name="Email"
                      type="email"
                      dir="ltr"
                      id="Email-3"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField("Email")}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>

                  <div
                    className={`form-field-wrap${
                      focusedField === "Message" ? " is-focused" : ""
                    }${message.trim() ? " has-value" : ""}`}
                  >
                    <label htmlFor="Message" className="field-label">
                      {t("Motif de la consultation", "سبب الاستشارة")}
                    </label>
                    <textarea
                      className="field message w-input"
                      maxLength={5000}
                      name="Message"
                      id="Message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onFocus={() => setFocusedField("Message")}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>

                  <div className="form-field-wrap is-radio">
                    <label className="field-label is-2nd">
                      {t("Type de soin souhaité", "سبب الزيارة (اختياري)")}
                    </label>
                    <div className="tab-form-wrap">
                      {careOptions.map((option) => {
                        const checked = selectedCare === option;
                        return (
                          <label
                            key={option}
                            className={`tab-form-field w-radio${
                              checked ? " is-checked" : ""
                            }`}
                          >
                            <div
                              className={`w-form-formradioinput w-form-formradioinput--inputType-custom tab-form-button w-radio-input${
                                checked ? " w--redirected-checked" : ""
                              }`}
                            ></div>
                            <input
                              type="radio"
                              name="Tab"
                              value={option}
                              checked={checked}
                              onChange={() => setSelectedCare(option)}
                              style={{
                                opacity: 0,
                                position: "absolute",
                                zIndex: -1,
                              }}
                            />
                            <span className="radio-label w-form-label">
                              {option}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="form-field-wrap is-radio">
                    <label className="field-label is-2nd">
                      {t("Quand souhaitez-vous consulter ?", "متى ترغب في زيارة العيادة؟")}
                    </label>
                    <div className="radio_wrap">
                      {timeOptions.map((opt) => {
                        const checked = selectedTime === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`radio-field w-radio${
                              checked ? " is-checked" : ""
                            }`}
                          >
                            <div
                              className={`w-form-formradioinput w-form-formradioinput--inputType-custom radio-button w-radio-input${
                                checked ? " w--redirected-checked" : ""
                              }`}
                            ></div>
                            <input
                              type="radio"
                              name="Radio"
                              value={opt.value}
                              checked={checked}
                              onChange={() => setSelectedTime(opt.value)}
                              style={{
                                opacity: 0,
                                position: "absolute",
                                zIndex: -1,
                              }}
                            />
                            <span className="radio-label w-form-label">
                              {opt.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="form-field-wrap">
                    <div className="dropdown w-dropdown">
                      <button
                        type="button"
                        className="field-dropdown w-dropdown-toggle"
                        style={{ width: "100%", textAlign: "start" }}
                        aria-expanded={dropdownOpen}
                        onClick={() => setDropdownOpen((prev) => !prev)}
                      >
                        <div className="form-span">
                          {priorities.length
                            ? (ar ? `الأولويات المحددة: ${priorities.length}` : `${priorities.length} priorité(s) sélectionnée(s)`)
                            : t("Quelle est votre priorité ?", "ما أولويتك؟")}
                        </div>
                        <img
                          src="/assets/caliora/69e272697fdc6cdab5865880_angle-small-down.svg"
                          loading="lazy"
                          alt=""
                          className="form-select-icon"
                        />
                      </button>
                      <nav
                        className={`dropdown-list w-dropdown-list${
                          dropdownOpen ? " is-open" : ""
                        }`}
                      >
                        {priorityOptions.map((p) => {
                          const checked = priorities.includes(p);
                          return (
                            <label key={p} className="w-checkbox checkbox-wrap">
                              <div
                                className={`w-checkbox-input w-checkbox-input--inputType-custom checkbox-icon${
                                  checked ? " w--redirected-checked" : ""
                                }`}
                              ></div>
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => togglePriority(p)}
                                style={{
                                  opacity: 0,
                                  position: "absolute",
                                  zIndex: -1,
                                }}
                              />
                              <span className="w-form-label">{p}</span>
                            </label>
                          );
                        })}
                      </nav>
                    </div>
                  </div>

                  <div className="button-form-wrap">
                    <input
                      type="submit"
                      value={t("Envoyer sur WhatsApp", "متابعة الطلب عبر واتساب")}
                      className="form-submit-button w-button"
                    />
                    <div className="submit-button-infotext">
                      {ar && <>ستُفتح محادثة واتساب لتراجع الرسالة وترسلها. لا يتأكد الموعد إلا بعد رد العيادة.<br /></>}
                      {t("Pour connaître les disponibilités, appelez le", "للاستفسار عن المواعيد المتاحة، اتصل بالعيادة على")} <bdi dir="ltr">{CLINIC_INFO.phoneDisplay}</bdi>.
                    </div>
                  </div>
                </form>
                {submitted && (
                  <div className="success-message w-form-done" style={{ display: "block" }}>
                    <div className="label-text">
                      {t("Merci ! Votre récapitulatif est prêt sur WhatsApp.", "إذا فُتحت محادثة واتساب، راجع الرسالة وأرسلها.")}
                      <br />
                      {t("Notre secrétariat vous répond rapidement.", "لتأكيد الموعد، انتظر رد العيادة أو اتصل بها. إذا لم تُفتح المحادثة، حاول مجدداً أو اتصل بالعيادة.")}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

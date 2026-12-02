import { CLINIC_INFO } from "./clinic-info";
import { clinicWhatsAppInArabic } from "./clinic-info-ar";

export type SiteLanguage = "fr-MA" | "ar-MA";

const LOCALIZED_PATHS = [
  ["/", "/ar"],
  ["/urgence-dentaire-kenitra", "/ar/urgence-dentaire"],
  ["/contact-acces-kenitra", "/ar/contact"],
] as const;

export function isArabicPath(path: string) {
  return path === "/ar" || path.startsWith("/ar/");
}

export function getArabicPath(href: string) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const path = href.split(/[?#]/)[0];
  if (isArabicPath(path)) return href;
  const specialPath = LOCALIZED_PATHS.find(([fr]) => fr === path)?.[1];
  return (specialPath ?? `/ar${path}`) + href.slice(path.length);
}

export function getFrenchPath(path: string) {
  return LOCALIZED_PATHS.find(([, ar]) => ar === path)?.[0] ?? (isArabicPath(path) ? path.slice(3) : path);
}

export function getLocalizedPath(path: string, language: SiteLanguage) {
  return language === "ar-MA" ? getArabicPath(path) : path;
}

export function getLocalizedWhatsapp(language: SiteLanguage) {
  if (language === "fr-MA") return CLINIC_INFO.whatsappHref;
  return clinicWhatsAppInArabic("مرحباً، أود حجز موعد لدى عيادة ميموزا سمايل لطب الأسنان بالقنيطرة.");
}

export function getLanguageAlternates(path: string) {
  const fr = getFrenchPath(path);
  const ar = getArabicPath(fr);
  return {
    "fr-MA": new URL(fr, CLINIC_INFO.siteUrl).href,
    "ar-MA": new URL(ar, CLINIC_INFO.siteUrl).href,
    "x-default": new URL(fr, CLINIC_INFO.siteUrl).href,
  };
}

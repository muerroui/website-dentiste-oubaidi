import { CLINIC_INFO } from "./clinic-info";

export type SiteLanguage = "fr-MA" | "ar-MA";

const LOCALIZED_PAGES = [
  { fr: "/", ar: "/ar" },
  { fr: "/urgence-dentaire-kenitra", ar: "/ar/urgence-dentaire" },
  { fr: "/contact-acces-kenitra", ar: "/ar/contact" },
] as const;

export const ARABIC_PATHS = LOCALIZED_PAGES.map(({ ar }) => ar);

export function getArabicPath(path: string) {
  return LOCALIZED_PAGES.find(({ fr }) => fr === path)?.ar ?? "/ar";
}

export function getLanguageAlternates(path: string) {
  const pair = LOCALIZED_PAGES.find(({ fr, ar }) => fr === path || ar === path);
  if (!pair) return undefined;

  return {
    "fr-MA": new URL(pair.fr, CLINIC_INFO.siteUrl).href,
    "ar-MA": new URL(pair.ar, CLINIC_INFO.siteUrl).href,
    "x-default": new URL(pair.fr, CLINIC_INFO.siteUrl).href,
  };
}

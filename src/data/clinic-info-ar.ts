import { CLINIC_INFO } from "./clinic-info";

export const CLINIC_INFO_AR = {
  doctorFullName: "الدكتور يونس العبيدي",
  address: {
    district: "حي ميموزا",
    full: "23 شارع شكيب أرسلان، إقامة خديجة أم المؤمنين، المكتب رقم 01، القنيطرة 14000",
  },
  hours: {
    weekdays: "من الاثنين إلى الجمعة: 09:00–19:30",
    saturday: "السبت: 09:00–14:30",
    summary: "العيادة مفتوحة من الاثنين إلى الجمعة من 09:00 إلى 19:30، والسبت حتى 14:30.",
  },
  mapsEmbedUrl: CLINIC_INFO.mapsEmbedUrl.replace("hl=fr", "hl=ar"),
};

export function clinicWhatsAppInArabic(message: string) {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

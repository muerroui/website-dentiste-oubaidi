import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { UrgencePage } from "@/components/templates/UrgencePage";

export const metadata: Metadata = buildPageMetadata({
  title: "طوارئ الأسنان بالقنيطرة: ألم الأسنان والخراج والسن المكسور | ميموزا سمايل",
  description: "تبحث عن طبيب أسنان مستعجل بالقنيطرة بسبب ألم شديد أو خراج أو كسر في سن؟ اتصل بعيادة الدكتور العبيدي في حي ميموزا للاستفسار عن أقرب موعد متاح.",
  path: "/ar/urgence-dentaire",
  language: "ar-MA",
});

export default function Page() {
  return <UrgencePage language="ar-MA" />;
}

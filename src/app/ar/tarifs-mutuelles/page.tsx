import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { TarifsPage } from "@/components/templates/TarifsPage";

export const metadata: Metadata = buildPageMetadata({
  title: "أسعار طبيب الأسنان بالقنيطرة وعروض العلاج والتعويض | ميموزا سمايل",
  description: "ما الذي يحدد تكلفة الاستشارة وإزالة الجير وزراعة الأسنان والتقويم بالقنيطرة؟ تعرّف على ما يشمله العلاج وكيف تطلب تقديرًا مكتوبًا لتكلفته من العيادة.",
  path: "/ar/tarifs-mutuelles",
  language: "ar-MA",
});

export default function Page() {
  return <TarifsPage language="ar-MA" />;
}

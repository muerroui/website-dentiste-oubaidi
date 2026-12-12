import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { TarifsPage } from "@/components/templates/TarifsPage";

export const metadata: Metadata = buildPageMetadata({
  title: "أسعار طبيب الأسنان بالقنيطرة وعروض العلاج والتعويض | ميموزا سمايل",
  description: "كم تبلغ تكلفة استشارة طبيب الأسنان أو العلاج بالقنيطرة؟ تعرّف على العوامل المؤثرة في السعر، واطلب تقديراً مكتوباً بعد الفحص من عيادة ميموزا سمايل.",
  path: "/ar/tarifs-mutuelles",
  language: "ar-MA",
});

export default function Page() {
  return <TarifsPage language="ar-MA" />;
}

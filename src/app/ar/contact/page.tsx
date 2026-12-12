import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { ContactPage } from "@/components/templates/ContactPage";

export const metadata: Metadata = buildPageMetadata({
  title: "حجز موعد عند طبيب الأسنان بالقنيطرة وعنوان العيادة | ميموزا سمايل",
  description: "احجز موعداً في عيادة ميموزا سمايل بالقنيطرة بالهاتف أو واتساب. تعرف على أوقات العمل وعنوان العيادة وطريقة الوصول من محطة القطار بالقنيطرة.",
  path: "/ar/contact",
  language: "ar-MA",
});

export default function Page() {
  return <ContactPage language="ar-MA" />;
}

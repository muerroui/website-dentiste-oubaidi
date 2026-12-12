import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { HomeTemplate } from "@/components/templates/HomeTemplate";

export const metadata: Metadata = buildPageMetadata({
  title: "طبيب أسنان بالقنيطرة | عيادة ميموزا سمايل – الدكتور العبيدي",
  description: "عيادة ميموزا سمايل لطب الأسنان في حي ميموزا بالقنيطرة تستقبل الكبار والأطفال. اتصل بالعيادة لمعرفة المواعيد المتاحة وحجز موعد.",
  path: "/ar",
  language: "ar-MA",
});

export default function ArabicHomePage() {
  return <HomeTemplate language="ar-MA" />;
}

import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { BlogIndexTemplate } from "@/components/templates/BlogIndexTemplate";

export const metadata: Metadata = buildPageMetadata({
  title: "نصائح طبيب الأسنان بالقنيطرة | ميموزا سمايل",
  description:
    "مقالات عيادة ميموزا سمايل عن صحة الفم والأسنان. تعرّف على علاج اللثة، وزراعة الأسنان، والتيجان، والفينير، والتقويم قبل زيارة طبيب الأسنان بالقنيطرة.",
  path: "/ar/blog",
  language: "ar-MA",
});

export default function ArabicBlogIndexPage() {
  return <BlogIndexTemplate language="ar-MA" />;
}

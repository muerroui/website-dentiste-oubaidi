import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLINIC_INFO } from "@/data/clinic-info";
import { getArabicPath } from "@/data/locales";
import { buildPageMetadata } from "@/data/seo";
import { ARTICLES_DATA_AR, getArabicArticleBySlug } from "@/data/articles-ar";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { PageStylesheet } from "@/components/layout/PageStylesheet";

const language = "ar-MA";
const baseUrl = CLINIC_INFO.siteUrl;

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES_DATA_AR.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArabicArticleBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/ar/blog/${article.slug}`,
    type: "article",
    image: `${baseUrl}${article.heroImage}`,
    language,
  });
}

export default async function ArabicBlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArabicArticleBySlug(slug);
  if (!article) notFound();

  const articleUrl = `${baseUrl}/ar/blog/${article.slug}`;
  const clinicId = `${baseUrl}/#clinic`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["BlogPosting", "MedicalWebPage"],
        headline: article.title,
        description: article.seoDescription,
        inLanguage: language,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        image: `${baseUrl}${article.heroImage}`,
        url: articleUrl,
        author: article.byClinic
          ? { "@type": "Organization", "@id": clinicId, name: "عيادة ميموزا سمايل" }
          : {
              "@type": "Person",
              name: "الدكتور يونس العبيدي",
              jobTitle: "طبيب أسنان",
              url: `${baseUrl}${getArabicPath("/contact-acces-kenitra#dr-oubaidi")}`,
            },
        ...(article.sources && { citation: article.sources.map(({ href }) => href) }),
        publisher: { "@id": clinicId },
        mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${baseUrl}/ar` },
          { "@type": "ListItem", position: 2, name: "المقالات والنصائح", item: `${baseUrl}/ar/blog` },
          { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
        ],
      },
    ],
  };

  return (
    <>
      <PageStylesheet href="/assets/caliora-page-treatment_dental-implants.css" />
      <JsonLd data={articleJsonLd} />
      <ArticleTemplate article={article} language={language} />
    </>
  );
}

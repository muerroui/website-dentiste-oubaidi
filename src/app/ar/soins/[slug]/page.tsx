import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLINIC_INFO } from "@/data/clinic-info";
import { buildPageMetadata } from "@/data/seo";
import { getArabicSoinBySlug, SOINS_DATA_AR } from "@/data/soins-ar";
import { JsonLd } from "@/components/seo/JsonLd";
import { SoinTemplate } from "@/components/templates/SoinTemplate";
import { PageStylesheet } from "@/components/layout/PageStylesheet";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SOINS_DATA_AR.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const soin = getArabicSoinBySlug(slug);
  if (!soin) return {};

  return buildPageMetadata({
    title: soin.seoTitle,
    description: soin.seoDescription,
    path: `/ar/soins/${slug}`,
    image: `${CLINIC_INFO.siteUrl}${soin.cardImage}`,
    language: "ar-MA",
  });
}

export default async function ArabicSoinDetailPage({ params }: Props) {
  const { slug } = await params;
  const soin = getArabicSoinBySlug(slug);
  if (!soin) notFound();

  const soinJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalProcedure", "Service"],
        name: soin.title,
        description: soin.seoDescription,
        procedureType: soin.procedureType,
        url: `${CLINIC_INFO.siteUrl}/ar/soins/${slug}`,
        provider: { "@id": `${CLINIC_INFO.siteUrl}/#clinic` },
        areaServed: { "@type": "City", name: "القنيطرة" },
      },
      {
        "@type": "FAQPage",
        inLanguage: "ar-MA",
        mainEntity: soin.faq.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <PageStylesheet href="/assets/caliora-page-condition_detail.css" />
      <JsonLd data={soinJsonLd} />
      <SoinTemplate soin={soin} language="ar-MA" />
    </>
  );
}

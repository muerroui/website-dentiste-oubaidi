import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLINIC_INFO } from "@/data/clinic-info";
import { buildPageMetadata } from "@/data/seo";
import { getSeoGuide, SEO_GUIDES } from "@/data/seo-guides";
import { SeoGuidePage } from "@/components/templates/SeoGuidePage";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return SEO_GUIDES.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getSeoGuide((await params).slug);
  return guide ? buildPageMetadata({ title: `${guide.ar.title} | ميموزا سمايل`, description: guide.ar.description, path: `/ar/guides/${guide.slug}`, image: `${CLINIC_INFO.siteUrl}${guide.image}`, language: "ar-MA" }) : {};
}
export default async function Page({ params }: Props) {
  const guide = getSeoGuide((await params).slug);
  if (!guide) notFound();
  return <SeoGuidePage guide={guide} language="ar-MA" />;
}

import type { MetadataRoute } from "next";
import { CLINIC_INFO } from "@/data/clinic-info";
import { SOINS_DATA } from "@/data/soins";
import { ARTICLES_DATA } from "@/data/articles";
import { getArabicPath, getLanguageAlternates } from "@/data/locales";
import { SEO_GUIDES } from "@/data/seo-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CLINIC_INFO.siteUrl;
  const updated = new Date("2026-12-02");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tarifs-mutuelles`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/urgence-dentaire-kenitra`,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact-acces-kenitra`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const soinRoutes: MetadataRoute.Sitemap = SOINS_DATA.map((soin) => ({
    url: `${baseUrl}/soins/${soin.slug}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES_DATA.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const guideRoutes: MetadataRoute.Sitemap = SEO_GUIDES.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date("2026-12-13"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  const frenchRoutes = [...staticRoutes, ...soinRoutes, ...articleRoutes, ...guideRoutes];
  const arabicRoutes = frenchRoutes.map((route) => ({
    url: `${baseUrl}${getArabicPath(new URL(route.url).pathname)}`,
    lastModified: updated,
  }));

  return [...frenchRoutes, ...arabicRoutes].map((route) => {
    const languages = getLanguageAlternates(new URL(route.url).pathname);
    return languages ? { ...route, alternates: { languages } } : route;
  });
}

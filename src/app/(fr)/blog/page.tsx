import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { BlogIndexTemplate } from "@/components/templates/BlogIndexTemplate";

export const metadata: Metadata = buildPageMetadata({
  title: "Conseils dentaires : soins, implants et orthodontie | Mimosa Smile",
  description:
    "Les guides du cabinet Mimosa Smile pour préparer votre consultation : gencives, implants, couronnes, facettes et orthodontie.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return <BlogIndexTemplate language="fr-MA" />;
}

import Link from "next/link";
import { getLocalizedPath, type SiteLanguage } from "@/data/locales";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  language?: SiteLanguage;
}

export function Breadcrumb({ items, language = "fr-MA" }: BreadcrumbProps) {
  return (
    <nav aria-label={language === "ar-MA" ? "مسار التصفح" : "Fil d’Ariane"} className="caliora-breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            {idx > 0 && (
              <span className="caliora-breadcrumb-sep" aria-hidden="true">
                /
              </span>
            )}
            {item.href && !isLast ? (
              <Link href={getLocalizedPath(item.href, language)}>{item.label}</Link>
            ) : (
              <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

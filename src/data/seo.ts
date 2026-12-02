import type { Metadata } from "next";
import { CLINIC_INFO } from "./clinic-info";
import { getLanguageAlternates, type SiteLanguage } from "./locales";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  language?: SiteLanguage;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  image = `${CLINIC_INFO.siteUrl}/assets/mimosa-hero-kenitra.jpg`,
  language = "fr-MA",
}: BuildMetadataOptions): Metadata {
  const canonicalUrl =
    path === "/" ? `${CLINIC_INFO.siteUrl}/` : `${CLINIC_INFO.siteUrl}${path}`;

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates(path),
    },
    openGraph: {
      type,
      locale: language.replace("-", "_"),
      siteName: language === "ar-MA" ? "ميموزا سمايل · عيادة طب الأسنان بالقنيطرة" : CLINIC_INFO.fullName,
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: image,
          alt: title,
        },
      ],
    },
    other: {
      "geo.region": CLINIC_INFO.geo.region,
      "geo.placename": CLINIC_INFO.geo.placename,
    },
  };
}

export function getGlobalClinicSchema() {
  const postalAddress = {
    "@type": "PostalAddress",
    streetAddress: CLINIC_INFO.address.street,
    addressLocality: CLINIC_INFO.address.city,
    addressRegion: CLINIC_INFO.address.region,
    postalCode: CLINIC_INFO.address.postalCode,
    addressCountry: CLINIC_INFO.address.country,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Dentist", "MedicalClinic", "LocalBusiness"],
        "@id": `${CLINIC_INFO.siteUrl}/#clinic`,
        name: CLINIC_INFO.gbpName,
        alternateName: CLINIC_INFO.fullName,
        url: `${CLINIC_INFO.siteUrl}/`,
        email: CLINIC_INFO.email,
        logo: `${CLINIC_INFO.siteUrl}/assets/logo-mimosa-smile.svg`,
        image: `${CLINIC_INFO.siteUrl}/assets/mimosa-hero-kenitra.jpg`,
        telephone: CLINIC_INFO.phoneSchema,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: CLINIC_INFO.phoneSchema,
            contactType: "customer service",
            areaServed: "MA",
            availableLanguage: ["fr", "ar"],
          },
          {
            "@type": "ContactPoint",
            telephone: CLINIC_INFO.mobileSchema,
            contactType: "emergency",
            areaServed: "MA",
            availableLanguage: ["fr", "ar"],
          },
        ],
        medicalSpecialty: "Dentistry",
        areaServed: {
          "@type": "City",
          name: "Kénitra",
        },
        sameAs: [...CLINIC_INFO.sameAs],
        founder: {
          "@id": `${CLINIC_INFO.siteUrl}/#physician`,
        },
        priceRange: "$$",
        currenciesAccepted: "MAD",
        paymentAccepted:
          "Espèces, Carte Bancaire, Chèque, Règlement échelonné par étape clinique",
        address: postalAddress,
        geo: {
          "@type": "GeoCoordinates",
          latitude: CLINIC_INFO.geo.latitude,
          longitude: CLINIC_INFO.geo.longitude,
        },
        hasMap: CLINIC_INFO.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "19:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday"],
            opens: "09:00",
            closes: "14:30",
          },
        ],
      },
      {
        "@type": "Physician",
        "@id": `${CLINIC_INFO.siteUrl}/#physician`,
        name: CLINIC_INFO.doctorFullName,
        jobTitle: "Chirurgien-Dentiste",
        medicalSpecialty: "Dentistry",
        telephone: CLINIC_INFO.phoneSchema,
        url: `${CLINIC_INFO.siteUrl}/`,
        worksFor: {
          "@id": `${CLINIC_INFO.siteUrl}/#clinic`,
        },
        address: postalAddress,
      },
    ],
  };
}

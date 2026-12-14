import type { Metadata } from "next";
import type { SiteLanguage } from "@/data/locales";
import { Geist, Geist_Mono, Lora, Noto_Sans_Arabic } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { getGlobalClinicSchema } from "@/data/seo";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-mimosa-display",
  display: "swap",
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-mimosa-arabic",
  display: "swap",
  preload: false,
});

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://mimosasmile.ma"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [{ url: "/assets/favicon-mimosa-smile.svg", type: "image/svg+xml" }],
  },
};

export function SiteDocument({
  children,
  language,
}: Readonly<{
  children: React.ReactNode;
  language: SiteLanguage;
}>) {
  return (
    <html
      lang={language}
      dir={language === "ar-MA" ? "rtl" : "ltr"}
      className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} ${language === "ar-MA" ? arabic.variable : ""} w-mod-js`}
    >
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MKPCRWSJ" />
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Geist:wght@300;400;500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="/assets/caliora-shared.css"
          precedence="shared"
        />
        <JsonLd data={getGlobalClinicSchema()} />
        {language === "ar-MA" && <link rel="stylesheet" href="/assets/mimosa-rtl.css" precedence="rtl" />}
      </head>
      <body>
        <MotionProvider />
        {children}
      </body>
    </html>
  );
}

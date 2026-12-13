import Link from "next/link";
import { ARTICLES_DATA } from "@/data/articles";
import { ARTICLES_DATA_AR } from "@/data/articles-ar";
import { getLocalizedPath, type SiteLanguage } from "@/data/locales";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { HeroPrimary } from "@/components/sections/HeroSection";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { BookVisitCtaSection } from "@/components/sections/BookVisitCtaSection";
import { PageStylesheet } from "@/components/layout/PageStylesheet";
import { BLOG_TOPIC_DISCLAIMER, BLOG_TOPIC_GUIDES } from "@/data/blog-topic-guides";
import { SEO_GUIDES } from "@/data/seo-guides";
import styles from "./BlogIndexTemplate.module.css";

const copy = {
  "fr-MA": {
    title: "Conseils & Santé Dentaire",
    intro: "Comprendre les soins dentaires et préparer votre consultation, des soins des gencives aux implants et à l’orthodontie.",
    imageAlt: "Guides santé bucco-dentaire et conseils dentiste Kénitra",
    cta: "Prendre rendez-vous",
    clinicGuides: "Les guides du cabinet Mimosa Smile",
    home: "Accueil",
    blog: "Blog & Conseils",
    collection: "Nos dossiers d’information dentaire",
    badge: "Besoin d’un avis clinique ?",
    visitTitle: "Planifier votre visite",
    visitDescription: "Une question suite à votre lecture ? Prenez rendez-vous au Quartier Mimosa à Kénitra ou échangez directement avec notre secrétariat.",
  },
  "ar-MA": {
    title: "نصائح لصحة الفم والأسنان",
    intro: "تعرّف على علاجات الأسنان واستعد لزيارتك، من العناية باللثة إلى زراعة الأسنان وتقويمها.",
    imageAlt: "دليل صحة الفم والأسنان من عيادة ميموزا سمايل بالقنيطرة",
    cta: "احجز موعدًا",
    clinicGuides: "أدلة عيادة ميموزا سمايل",
    home: "الرئيسية",
    blog: "المقالات والنصائح",
    collection: "مقالاتنا عن صحة الأسنان",
    badge: "هل تحتاج إلى رأي طبيب الأسنان؟",
    visitTitle: "احجز زيارتك للعيادة",
    visitDescription: "إذا بقي لديك سؤال بعد القراءة، احجز موعدًا في حي ميموزا بالقنيطرة أو تواصل مباشرة مع فريق استقبال العيادة.",
  },
};

export function BlogIndexTemplate({ language }: { language: SiteLanguage }) {
  const labels = copy[language];
  const articles = language === "ar-MA" ? ARTICLES_DATA_AR : ARTICLES_DATA;
  const contact = getLocalizedPath("/contact-acces-kenitra", language);
  const topicGuides = BLOG_TOPIC_GUIDES[language];

  return (
    <>
      <PageStylesheet href="/assets/caliora-page-index.css" />
      <div className="page-wrapper">
        <Navbar variant="dark-hero" />
        <main className="main">
          <HeroPrimary
            language={language}
            title={labels.title}
            description={labels.intro}
            imageSrc="/assets/caliora/69e3bf2140147d374a8e30b0_dentique-16.avif"
            imageAlt={labels.imageAlt}
            ctaLabel={labels.cta}
            ctaHref={contact}
            exploreHref="#articles"
            socialProofLabel={labels.clinicGuides}
            showAvatars={false}
          />

          <section id="articles" className="section light-strong">
            <div className="container">
              <Breadcrumb
                language={language}
                items={[
                  { label: labels.home, href: getLocalizedPath("/", language) },
                  { label: labels.blog },
                ]}
              />
              <h2 className="heading is-large">{labels.collection}</h2>
              <div className={styles.topicGrid}>
                {topicGuides.map((guide) => (
                  <article key={guide.title} className={styles.topicCard}>
                    <h3 className="heading is-small">{guide.title}</h3>
                    <p className="paragraph">{guide.description}</p>
                    <div className={styles.topicLinks}>
                      <Link href={getLocalizedPath(guide.guideHref, language)}>
                        {guide.guide}
                      </Link>
                      <Link href={getLocalizedPath(guide.serviceHref, language)}>
                        {guide.service}
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
              <p className={styles.disclaimer}>{BLOG_TOPIC_DISCLAIMER[language]}</p>
              <div className="spacing"></div>
              <h2 className="heading is-medium">{language === "ar-MA" ? "أدلة عملية للاستعداد لزيارة طبيب الأسنان" : "Guides pratiques pour votre visite chez le dentiste"}</h2>
              <div className={styles.topicGrid}>
                {SEO_GUIDES.map((guide) => {
                  const text = language === "ar-MA" ? guide.ar : guide.fr;
                  return <article className={styles.topicCard} key={guide.slug}>
                    <h3 className="heading is-small"><Link href={getLocalizedPath(`/guides/${guide.slug}`, language)}>{text.title}</Link></h3>
                    <p className="paragraph">{text.description}</p>
                  </article>;
                })}
              </div>
              <div className="spacing"></div>
              <div className="blog-index-grid">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} variant="featured" language={language} />
                ))}
              </div>
            </div>
          </section>

          <BookVisitCtaSection
            language={language}
            badge={labels.badge}
            title={labels.visitTitle}
            description={labels.visitDescription}
            ctaLabel={labels.cta}
            ctaHref={contact}
          />
          <Footer language={language} pathname={getLocalizedPath("/blog", language)} />
        </main>
        <FloatingCTA language={language} />
      </div>
    </>
  );
}

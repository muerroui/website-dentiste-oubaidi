import Link from "next/link";
import { SEO_GUIDES, type SeoGuide } from "@/data/seo-guides";
import { getLocalizedPath, type SiteLanguage } from "@/data/locales";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { HeroPrimary } from "@/components/sections/HeroSection";
import { BookVisitCtaSection } from "@/components/sections/BookVisitCtaSection";
import { CalioraFaqList } from "@/components/ui/FaqAccordion";
import { PageStylesheet } from "@/components/layout/PageStylesheet";
import styles from "./BlogIndexTemplate.module.css";
import guideStyles from "./SeoGuidePage.module.css";

export function SeoGuidePage({ guide, language }: { guide: SeoGuide; language: SiteLanguage }) {
  const ar = language === "ar-MA";
  const copy = ar ? guide.ar : guide.fr;
  const pathname = getLocalizedPath(`/guides/${guide.slug}`, language);
  const related = SEO_GUIDES.filter((other) => other.slug !== guide.slug).slice(0, 3);
  return (
    <>
      <PageStylesheet href="/assets/caliora-page-index.css" />
      <div className={`page-wrapper ${guideStyles.page}`}>
        <Navbar variant="dark-hero" />
        <main className="main">
          <HeroPrimary language={language} title={copy.title} description={copy.intro}
            imageSrc={guide.image} imageAlt={copy.imageAlt}
            ctaLabel={ar ? "طلب موعد" : "Demander un rendez-vous"} ctaHref="/contact-acces-kenitra"
            socialProofLabel={ar ? "ميموزا سمايل · حي ميموزا، القنيطرة" : "Mimosa Smile · Quartier Mimosa, Kénitra"} showAvatars={false} />
          <section className="section">
            <div className="container is-narrow">
              <Breadcrumb language={language} items={[
                { label: ar ? "الرئيسية" : "Accueil", href: getLocalizedPath("/", language) },
                { label: ar ? "المقالات والنصائح" : "Conseils dentaires", href: getLocalizedPath("/blog", language) },
                { label: copy.title },
              ]} />
              <div className="w-richtext">
                {copy.sections.map((section) => <section key={section.title}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {guide.slug === "detartrage-soins-gencives-kenitra" && section === copy.sections[copy.sections.length - 1] && (
                    <p><Link href={getLocalizedPath("/tarifs-mutuelles", language)}>{ar ? "التعرّف على الأسعار وعرض تكلفة العلاج" : "Comprendre les tarifs et les devis"}</Link></p>
                  )}
                </section>)}
                <p>{ar ? "هذه المعلومات عامة ولا تغني عن الفحص أو التشخيص المناسب لحالتك." : "Ces informations générales ne remplacent pas un examen ni un diagnostic adapté à votre situation."}</p>
                <p><Link href={getLocalizedPath(guide.relatedHref, language)}>{copy.relatedLabel}</Link>{" · "}<Link href={getLocalizedPath("/tarifs-mutuelles", language)}>{ar ? "التكلفة والتغطية الصحية" : "Tarifs et couverture santé"}</Link></p>
                {guide.source && <p>{ar ? "مصدر للمعلومات الطبية: " : "Source médicale : "}<a href={guide.source.href} target="_blank" rel="noopener noreferrer">{guide.source.label}</a></p>}
              </div>
            </div>
          </section>
          <section className="section light-strong">
            <div className="container is-narrow">
              <h2 className="heading is-medium">{ar ? "أسئلة شائعة" : "Questions fréquentes"}</h2>
              <CalioraFaqList items={copy.faq} />
            </div>
          </section>
          <section className="section light-subtle">
            <div className="container">
              <h2 className="heading is-medium">{ar ? "أدلة أخرى لصحة الأسنان" : "D’autres guides pour préparer votre visite"}</h2>
              <div className={styles.topicGrid}>
                {related.map((item) => <article className={styles.topicCard} key={item.slug}>
                  <h3 className="heading is-small"><Link href={getLocalizedPath(`/guides/${item.slug}`, language)}>{ar ? item.ar.title : item.fr.title}</Link></h3>
                  <p className="paragraph">{ar ? item.ar.description : item.fr.description}</p>
                </article>)}
              </div>
            </div>
          </section>
          <BookVisitCtaSection language={language} />
          <Footer language={language} pathname={pathname} />
        </main>
        <FloatingCTA language={language} />
      </div>
    </>
  );
}

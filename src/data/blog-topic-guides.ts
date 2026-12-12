import type { SiteLanguage } from "./locales";

interface BlogTopicGuide {
  title: string;
  description: string;
  guide: string;
  guideHref: string;
  service: string;
  serviceHref: string;
}

export const BLOG_TOPIC_GUIDES: Record<SiteLanguage, BlogTopicGuide[]> = {
  "fr-MA": [
    {
      title: "Implant dentaire : préparer le bilan",
      description:
        "Un bilan implantaire examine les dents, les gencives et l’espace disponible. Le dentiste précise si une imagerie est utile et présente les étapes et le devis selon votre situation.",
      guide: "Lire le guide du bilan implantaire",
      guideHref: "/blog/bilan-implant-dentaire-3d-kenitra",
      service: "Voir l’implantologie à Kénitra",
      serviceHref: "/soins/implantologie-3d-kenitra",
    },
    {
      title: "Couronne, inlay ou bridge",
      description:
        "Une couronne recouvre une dent, tandis qu’un inlay ou un onlay restaure une partie de sa structure. Le choix dépend de l’examen; un bridge peut être discuté pour remplacer une dent absente.",
      guide: "Comparer couronne et inlay-onlay",
      guideHref: "/blog/couronne-zircone-ou-inlay-ceramique",
      service: "Découvrir les prothèses dentaires",
      serviceHref: "/soins/protheses-dentaires-kenitra",
    },
    {
      title: "Gencives, caries et détartrage",
      description:
        "Le saignement des gencives ou une douleur mérite un avis professionnel. Le guide explique les signes qui justifient une consultation et les questions à poser avant un soin.",
      guide: "Savoir quand consulter pour une gencive qui saigne",
      guideHref: "/blog/saignements-gencives-quand-consulter",
      service: "Voir les soins et la prévention",
      serviceHref: "/soins/soins-conservateurs-kenitra",
    },
    {
      title: "Facettes et éclaircissement dentaire",
      description:
        "Le comparatif E-max et composite présente les différences à discuter avec le dentiste. Un examen préalable permet de vérifier si un traitement esthétique correspond à la santé de vos dents.",
      guide: "Comparer facette E-max et composite",
      guideHref: "/blog/facettes-emax-ou-composite-esthetique",
      service: "Découvrir facettes et blanchiment",
      serviceHref: "/soins/facettes-esthetique-kenitra",
    },
    {
      title: "Aligneurs et appareils orthodontiques",
      description:
        "Les aligneurs et les appareils fixes ne répondent pas aux mêmes besoins. Le guide aide à préparer les questions sur le bilan, le suivi et les options discutées pour chaque cas.",
      guide: "Comparer aligneurs et appareils",
      guideHref: "/blog/aligneurs-invisibles-ou-appareil-discret",
      service: "Voir l’orthodontie à Kénitra",
      serviceHref: "/soins/orthodontie-aligneurs-kenitra",
    },
  ],
  "ar-MA": [
    {
      title: "زراعة الأسنان: التحضير للفحص",
      description:
        "يفحص طبيب الأسنان الأسنان واللثة والمساحة المتاحة قبل مناقشة الزراعة. ويحدد الفحص ما إذا كانت الصور الطبية مفيدة، ثم يشرح المراحل والتكلفة حسب الحالة.",
      guide: "اقرأ دليل فحص زراعة الأسنان",
      guideHref: "/blog/bilan-implant-dentaire-3d-kenitra",
      service: "تعرف على زراعة الأسنان بالقنيطرة",
      serviceHref: "/soins/implantologie-3d-kenitra",
    },
    {
      title: "التاج أو الترميم الجزئي أو الجسر",
      description:
        "يغطي التاج الجزء الظاهر من السن، بينما يعيد الترميم الجزئي بناء جزء منه. يعتمد الاختيار على الفحص، ويمكن مناقشة الجسر عند غياب سن.",
      guide: "قارن بين التاج والترميم الجزئي",
      guideHref: "/blog/couronne-zircone-ou-inlay-ceramique",
      service: "اكتشف تركيبات الأسنان",
      serviceHref: "/soins/protheses-dentaires-kenitra",
    },
    {
      title: "اللثة والتسوس وتنظيف الأسنان",
      description:
        "يستحق نزيف اللثة أو ألم الأسنان رأياً مهنياً. يشرح الدليل متى يُنصح بحجز موعد وما الأسئلة التي يمكن طرحها قبل العلاج.",
      guide: "متى تستشير الطبيب عند نزيف اللثة؟",
      guideHref: "/blog/saignements-gencives-quand-consulter",
      service: "اكتشف العناية والوقاية",
      serviceHref: "/soins/soins-conservateurs-kenitra",
    },
    {
      title: "القشور وتبييض الأسنان",
      description:
        "يعرض الدليل الفرق بين قشور إي ماكس والترميم بالكومبوزيت لمناقشته مع طبيب الأسنان. ويساعد الفحص على التأكد من ملاءمة العلاج التجميلي لصحة الأسنان.",
      guide: "قارن بين قشور إي ماكس والترميم بالكومبوزيت",
      guideHref: "/blog/facettes-emax-ou-composite-esthetique",
      service: "اكتشف القشور والتبييض",
      serviceHref: "/soins/facettes-esthetique-kenitra",
    },
    {
      title: "التقويم الشفاف والأجهزة الثابتة",
      description:
        "لا تناسب القوالب الشفافة والأجهزة الثابتة الحالات نفسها. يساعدك الدليل على تحضير أسئلتك حول الفحص والمتابعة والخيارات الممكنة.",
      guide: "قارن بين القوالب وأجهزة التقويم",
      guideHref: "/blog/aligneurs-invisibles-ou-appareil-discret",
      service: "اكتشف تقويم الأسنان بالقنيطرة",
      serviceHref: "/soins/orthodontie-aligneurs-kenitra",
    },
  ],
};

export const BLOG_TOPIC_DISCLAIMER: Record<SiteLanguage, string> = {
  "fr-MA":
    "Ces contenus apportent des repères généraux et ne remplacent pas un examen clinique, un diagnostic ni un plan de soin personnalisé.",
  "ar-MA":
    "تقدم هذه المقالات معلومات عامة، ولا تغني عن الفحص السريري أو التشخيص أو خطة العلاج المناسبة لكل حالة.",
};

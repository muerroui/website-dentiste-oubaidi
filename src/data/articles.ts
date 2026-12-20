export type ArticleCategory =
  | "Prothèse & Implants"
  | "Prévention & Hygiène"
  | "Esthétique dentaire"
  | "Orthodontie"
  | "Urgences & Douleurs"
  | "تركيبات وزراعة الأسنان"
  | "الوقاية ونظافة الفم"
  | "تجميل الأسنان"
  | "تقويم الأسنان"
  | "الطوارئ وآلام الأسنان";

export interface ArticleSection {
  h2: string;
  paragraphs: string[];
  h3s?: {
    title: string;
    body: string;
  }[];
  bullets?: string[];
}

export interface ArticleFaqItem {
  question: string;
  answer: string;
}

export interface ArticleData {
  slug: string;
  title: string;
  category: ArticleCategory;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  heroImage: string;
  heroAlt: string;
  inlineImageAlt?: string;
  galleryImages: [string, string, string, string];
  sidebarSummary: {
    pole: string;
    expertise: string;
    keyIndicator: string;
    devis: string;
    duration: string;
  };
  leadTitle: string;
  leadIntro: string;
  sections: ArticleSection[];
  relatedSoin: {
    title: string;
    description: string;
    href: string;
    ctaLabel: string;
  };
  faq?: ArticleFaqItem[];
  sources?: { label: string; href: string }[];
  relatedLinks?: { label: string; href: string }[];
  byClinic?: boolean;
}

export const ARTICLES_DATA: ArticleData[] = [
  {
    slug: "couronne-zircone-ou-inlay-ceramique",
    title: "Inlay-onlay céramique ou couronne zircone : que choisir ?",
    category: "Prothèse & Implants",
    readingTime: "4 min",
    publishedAt: "2026-09-12",
    heroImage: "/assets/mimosa-blog-couronne-zircone-inlay.jpg",
    heroAlt: "Guide clinique couronne zircone et inlay-onlay céramique au cabinet Mimosa Smile",
    galleryImages: [
      "/assets/mimosa-blog-couronne-zircone-inlay.jpg",
      "/assets/mimosa-soin-couronnes.jpg",
      "/assets/mimosa-soins-composite-3d.jpg",
      "/assets/mimosa-soins-endodontie-3d.jpg",
    ],
    sidebarSummary: {
      pole: "Prothèse & Implants",
      expertise: "Prothèse dentaire fixe",
      keyIndicator: "Scan numérique 3D",
      devis: "Devis détaillé préalable",
      duration: "2 visites au cabinet",
    },
    excerpt: "Un inlay-onlay restaure une partie de la dent. Une couronne recouvre sa partie visible. L’état de la dent guide le choix.",
    seoTitle: "Inlay-onlay ou couronne zircone à Kénitra ? | Mimosa Smile",
    seoDescription: "Inlay, onlay et couronne zircone : comprenez les différences, les indications et les questions à poser avant votre consultation à Kénitra.",
    leadTitle: "Deux façons de restaurer une dent abîmée",
    leadIntro: "La quantité de dent saine restante, la présence d’une fissure et les forces exercées pendant la mastication orientent le choix de la restauration.",
    sections: [
      {
        h2: "Quand envisager un inlay-onlay ?",
        paragraphs: [
          "L’inlay s’insère dans la cavité. L’onlay peut aussi recouvrir une ou plusieurs pointes de la dent, les cuspides. Lorsque la dent garde suffisamment de structure, cette restauration partielle peut permettre de préserver davantage de tissu.",
        ]
      },
      {
        h2: "Quand une couronne peut-elle être préférable ?",
        paragraphs: [
          "La couronne recouvre la partie visible d’une dent préparée. Elle peut être envisagée pour une dent très fragilisée, selon ce que montre l’examen. La zircone fait partie des matériaux possibles.",
          "Une dent absente relève d’un autre bilan : le dentiste évalue les options de remplacement, par exemple une couronne sur implant ou, selon la situation, un bridge.",
        ]
      },
      {
        h2: "Que demander avant le devis ?",
        paragraphs: [
          "Demandez quelle partie de la dent peut être préservée, quel matériau est adapté, si un soin préalable est nécessaire et ce que le devis comprend. L’entretien et les contrôles contribuent à la durée de vie de la restauration.",
        ]
      },
    ],
    relatedSoin: {
      title: "Prothèses dentaires à Kénitra",
      description: "Comprendre les indications d’une couronne, d’un bridge et des autres prothèses avant le bilan.",
      href: "/soins/protheses-dentaires-kenitra",
      ctaLabel: "Voir les prothèses dentaires",
    },
    relatedLinks: [
      {
        label: "Comprendre les étapes de l’implant dentaire",
        href: "/soins/implantologie-3d-kenitra",
      },
      {
        label: "Comprendre les devis et la mutuelle",
        href: "/tarifs-mutuelles#tableau-honoraires",
      }
    ],
    sources: [
      {
        label: "NHS — Soins et restaurations dentaires",
        href: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/",
      }
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "facettes-emax-ou-composite-esthetique",
    title: "Facette E-max ou composite : que choisir ?",
    category: "Esthétique dentaire",
    readingTime: "5 min",
    publishedAt: "2026-09-24",
    heroImage: "/assets/mimosa-blog-facettes-emax-composite.jpg",
    heroAlt: "Comparatif facette pelliculaire céramique E-max et composite stratifié esthétique",
    galleryImages: [
      "/assets/mimosa-blog-facettes-emax-composite.jpg",
      "/assets/mimosa-soin-facettes.jpg",
      "/assets/mimosa-spec-facettes.jpg",
      "/assets/mimosa-facettes-blanchiment-3d.jpg",
    ],
    sidebarSummary: {
      pole: "Esthétique dentaire",
      expertise: "Sourire peu invasif",
      keyIndicator: "Essai mock-up préalable",
      devis: "Tarif écrit par dent",
      duration: "1 à 3 visites",
    },
    excerpt: "Pour corriger un éclat, une forme ou une teinte, comparez le composite, la facette céramique et la préparation de la dent.",
    seoTitle: "Facette E-max ou composite à Kénitra ? | Mimosa Smile",
    seoDescription: "Comparez facettes E-max et composite : préparation de la dent, entretien, rendu et devis avant un traitement esthétique à Kénitra.",
    leadTitle: "Le choix commence par l’examen de la dent",
    leadIntro: "Pour un éclat limité, un défaut de forme ou une gêne liée à la couleur, le dentiste regarde l’émail, l’occlusion et l’état des gencives avant de présenter les options.",
    sections: [
      {
        h2: "Le composite pour une correction ciblée",
        paragraphs: [
          "La résine composite est modelée directement sur la dent. Elle peut convenir à un petit éclat ou à une modification de forme. Selon la situation, la préparation est limitée. Le matériau peut se teinter ou nécessiter des retouches au fil du temps.",
        ]
      },
      {
        h2: "La facette E-max pour une restauration céramique sur mesure",
        paragraphs: [
          "Une facette recouvre la face visible de la dent. Selon sa position, son volume et sa teinte, le dentiste peut proposer une préparation de l’émail. Si de l’émail doit être retiré, ce geste est irréversible.",
          "Demandez si un essayage est indiqué, quelle préparation est prévue et comment entretenir les facettes. Les habitudes comme le grincement des dents peuvent influencer le choix.",
        ]
      },
      {
        h2: "Où se place le blanchiment ?",
        paragraphs: [
          "Un éclaircissement agit sur les dents naturelles. Une facette ou un composite déjà en place ne s’éclaircit pas de la même façon, d’où l’intérêt de discuter de l’ordre des soins avant de choisir la teinte d’une restauration.",
        ]
      },
    ],
    relatedSoin: {
      title: "Facettes et blanchiment dentaire à Kénitra",
      description: "Le bilan permet de discuter de votre objectif et de la préparation nécessaire, dent par dent.",
      href: "/soins/facettes-esthetique-kenitra",
      ctaLabel: "Voir les soins esthétiques",
    },
    relatedLinks: [
      {
        label: "Comprendre les devis et la mutuelle",
        href: "/tarifs-mutuelles#tableau-honoraires",
      }
    ],
    sources: [
      {
        label: "NHS — Soins et restaurations dentaires",
        href: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/",
      }
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "aligneurs-invisibles-ou-appareil-discret",
    title: "Aligneurs transparents ou bagues céramiques : que choisir ?",
    category: "Orthodontie",
    readingTime: "4 min",
    publishedAt: "2026-10-03",
    heroImage: "/assets/mimosa-blog-aligneurs-invisibles.jpg",
    heroAlt: "Gouttière orthodontique transparente et aligneurs invisibles pour adulte et ado",
    galleryImages: [
      "/assets/mimosa-blog-aligneurs-invisibles.jpg",
      "/assets/mimosa-spec-orthodontie.jpg",
      "/assets/mimosa-ortho-ceramique-3d.jpg",
      "/assets/mimosa-facettes-scanner-3d.jpg",
    ],
    sidebarSummary: {
      pole: "Orthodontie",
      expertise: "Aligneurs & Orthodontie",
      keyIndicator: "Empreinte sans pâte",
      devis: "Devis semestriel écrit",
      duration: "6 à 18 mois environ",
    },
    excerpt: "Comparez le port, l’entretien et le suivi des gouttières amovibles et des bagues céramiques, pour adultes et adolescents.",
    seoTitle: "Aligneurs transparents ou bagues à Kénitra ? | Mimosa Smile",
    seoDescription: "Gouttières amovibles ou appareil fixe ? Comparez les contraintes au quotidien, le bilan, la durée et la contention en orthodontie à Kénitra.",
    leadTitle: "Comparer les appareils en tenant compte du quotidien",
    leadIntro: "Les gouttières transparentes et les bagues céramiques répondent à des besoins différents. Le bilan analyse la position des dents, la façon dont elles se rencontrent et les déplacements à réaliser.",
    sections: [
      {
        h2: "Aligneurs transparents : un appareil amovible",
        paragraphs: [
          "Les gouttières se retirent pour manger et se brosser les dents. Le dentiste précise la durée de port quotidienne, la fréquence de changement et les consignes d’entretien. Un port régulier est nécessaire pour suivre le plan prévu.",
        ]
      },
      {
        h2: "Bagues en céramique : un appareil fixe",
        paragraphs: [
          "Les attaches restent en place pendant le repas et le brossage. Elles peuvent être proposées pour certains mouvements et demandent un nettoyage attentif autour des bagues et du fil. Le choix dépend de l’examen et des objectifs du traitement.",
        ]
      },
      {
        h2: "Durée, contrôles et contention",
        paragraphs: [
          "La durée et la fréquence des visites se discutent à partir du bilan. Après la phase active, la contention aide à maintenir l’alignement obtenu. Demandez si elle est incluse dans le devis et quelles seront les consignes de port.",
        ]
      },
    ],
    relatedSoin: {
      title: "Orthodontie et aligneurs à Kénitra",
      description: "Découvrez le bilan et le suivi prévus pour les adultes et les adolescents.",
      href: "/soins/orthodontie-aligneurs-kenitra",
      ctaLabel: "Voir les options d’orthodontie",
    },
    relatedLinks: [
      {
        label: "Comprendre les devis et la mutuelle",
        href: "/tarifs-mutuelles#tableau-honoraires",
      }
    ],
    sources: [
      {
        label: "NHS — Soins et restaurations dentaires",
        href: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/",
      }
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "bilan-implant-dentaire-3d-kenitra",
    title: "Bilan avant un implant dentaire à Kénitra : examen et imagerie 3D",
    category: "Prothèse & Implants",
    readingTime: "5 min",
    publishedAt: "2026-10-10",
    heroImage: "/assets/mimosa-blog-bilan-implant-3d.jpg",
    heroAlt: "Examen sur scanner dentaire Cone Beam 3D pour implant à Kénitra",
    galleryImages: [
      "/assets/mimosa-blog-bilan-implant-3d.jpg",
      "/assets/mimosa-spec-implants.jpg",
      "/assets/mimosa-implants-guide-3d.jpg",
      "/assets/mimosa-soin-couronnes.jpg",
    ],
    sidebarSummary: {
      pole: "Prothèse & Implants",
      expertise: "Chirurgie guidée 3D",
      keyIndicator: "Scanner Cone Beam 3D",
      devis: "Devis écrit par étape",
      duration: "Séance de 30 à 45 min",
    },
    excerpt: "Ce que le dentiste évalue avant la pose, quand une imagerie 3D aide et quelles étapes doivent figurer dans le devis.",
    seoTitle: "Bilan implant dentaire à Kénitra : examen et 3D | Mimosa Smile",
    seoDescription: "Que comprend un bilan implantaire à Kénitra ? Examen des gencives, imagerie Cone Beam si indiquée, volume osseux et devis du traitement.",
    leadTitle: "Évaluer les possibilités avant de planifier un implant",
    leadIntro: "Le bilan porte sur la dent manquante ou à remplacer, l’état bucco-dentaire et les antécédents médicaux. Il sert à établir si un implant convient et quelles autres options peuvent être discutées.",
    sections: [
      {
        h2: "Examen et informations à apporter",
        paragraphs: [
          "Indiquez vos traitements, antécédents, allergies et habitudes comme le tabac. Apportez vos anciens clichés si vous en avez. Le dentiste regarde les gencives, les dents voisines et la place disponible pour la future prothèse. Si des soins préalables sont indiqués, leur ordre est précisé.",
        ]
      },
      {
        h2: "Imagerie Cone Beam et volume osseux",
        paragraphs: [
          "Une imagerie 3D peut être indiquée pour apprécier le volume osseux et la proximité de structures comme un nerf ou un sinus. Si le volume paraît insuffisant, le dentiste discute d’une augmentation osseuse, d’une autre option de remplacement ou d’une orientation, selon le cas.",
        ]
      },
      {
        h2: "Bilan, pose et couronne sont des étapes distinctes",
        paragraphs: [
          "Le bilan précède la décision. Si l’implant est retenu, la racine artificielle est posée avant la prothèse définitive. Demandez quels examens, soins préalables, composants prothétiques et contrôles sont compris dans le devis.",
        ]
      },
    ],
    relatedSoin: {
      title: "Implants dentaires à Kénitra",
      description: "Consultez les étapes de la pose, de la cicatrisation et de la couronne sur implant.",
      href: "/soins/implantologie-3d-kenitra",
      ctaLabel: "Voir les implants dentaires",
    },
    relatedLinks: [
      {
        label: "Comparer les prothèses dentaires",
        href: "/soins/protheses-dentaires-kenitra",
      },
      {
        label: "Comprendre les devis et la mutuelle",
        href: "/tarifs-mutuelles#tableau-honoraires",
      }
    ],
    sources: [
      {
        label: "Mayo Clinic — Chirurgie implantaire et greffe osseuse",
        href: "https://www.mayoclinic.org/tests-procedures/dental-implant-surgery/about/pac-20384622",
      }
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "saignements-gencives-quand-consulter",
    title: "Gencive qui saigne au brossage : quand faut-il consulter ?",
    category: "Prévention & Hygiène",
    readingTime: "4 min",
    publishedAt: "2026-10-19",
    heroImage: "/assets/mimosa-blog-saignements-gencives.jpg",
    heroAlt: "Bilan parodontal et soin des gencives qui saignent à Kénitra",
    galleryImages: [
      "/assets/mimosa-blog-saignements-gencives.jpg",
      "/assets/mimosa-soins-composite-3d.jpg",
      "/assets/mimosa-spec-soins.jpg",
      "/assets/mimosa-soins-endodontie-3d.jpg",
    ],
    sidebarSummary: {
      pole: "Prévention & Hygiène",
      expertise: "Soin des gencives",
      keyIndicator: "Ultrasons doux ciblés",
      devis: "Bilan parodontal précis",
      duration: "Visite de 45 min",
    },
    excerpt: "Un saignement qui revient mérite un bilan. Repérez les signes à décrire au dentiste et comprenez la place du détartrage.",
    seoTitle: "Gencives qui saignent : quand consulter à Kénitra ? | Mimosa Smile",
    seoDescription: "Saignements au brossage : causes possibles, signes à signaler et bilan des gencives avant un éventuel détartrage à Kénitra.",
    leadTitle: "Un saignement répété mérite un examen",
    leadIntro: "Le saignement peut être un signe d’inflammation des gencives. Signalez sa fréquence au dentiste, ainsi que toute douleur, mauvaise haleine persistante ou mobilité dentaire.",
    sections: [
      {
        h2: "Gingivite et parodontite : quelle différence ?",
        paragraphs: [
          "La gingivite touche la gencive. La parodontite atteint les tissus qui soutiennent la dent, dont l’os. Un examen permet de distinguer ces situations et de proposer les soins et le suivi adaptés.",
          "Continuez l’hygiène buccale avec des gestes doux. Si le saignement persiste, prenez rendez-vous pour en chercher la cause.",
        ]
      },
      {
        h2: "Comment préparer le bilan ?",
        paragraphs: [
          "Notez depuis quand les gencives saignent, les endroits concernés et vos éventuels traitements. Selon l’examen, le dentiste peut proposer un détartrage ou des soins parodontaux plus approfondis.",
          "Si le saignement s’accompagne de fièvre, d’un gonflement important ou d’une douleur marquée, demandez rapidement un avis dentaire.",
        ]
      },
    ],
    relatedSoin: {
      title: "Détartrage et soins des gencives à Kénitra",
      description: "Découvrez ce que le dentiste examine avant de proposer un détartrage ou un suivi des gencives.",
      href: "/soins/soins-conservateurs-kenitra",
      ctaLabel: "Voir les soins préventifs",
    },
    relatedLinks: [
      {
        label: "Appeler pour une urgence dentaire à Kénitra",
        href: "/urgence-dentaire-kenitra",
      },
      { label: "Comprendre le détartrage et les soins des gencives", href: "/guides/detartrage-soins-gencives-kenitra" },
    ],
    sources: [
      {
        label: "NHS — Maladies des gencives",
        href: "https://www.nhs.uk/conditions/gum-disease/",
      }
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "dents-de-sagesse-kenitra",
    title: "Dent de sagesse à Kénitra : quand consulter et quand l’extraire ?",
    category: "Urgences & Douleurs",
    readingTime: "4 min",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    excerpt:
      "Douleur au fond de la bouche, gencive gonflée ou dent de sagesse incluse : quand demander un examen et comment se décide une extraction ?",
    seoTitle: "Dent de sagesse à Kénitra : douleur et extraction | Mimosa Smile",
    seoDescription:
      "Douleur ou gonflement autour d’une dent de sagesse à Kénitra ? Quand consulter, à quoi sert la radio et dans quels cas une extraction est envisagée.",
    heroImage: "/assets/mimosa-hero-kenitra.jpg",
    heroAlt: "Salle de soins dentaires de la clinique Mimosa Smile à Kénitra",
    inlineImageAlt: "Accueil du cabinet dentaire Mimosa Smile à Kénitra",
    galleryImages: [
      "/assets/accueil-clinique-mimosa-smile-kenitra.jpg",
      "/assets/mimosa-hero-kenitra.jpg",
      "/assets/entree-cabinet-dentaire-kenitra.jpg",
      "/assets/mimosa-blog-bilan-implant-3d.jpg",
    ],
    sidebarSummary: {
      pole: "Urgences & Douleurs",
      expertise: "Évaluation dentaire",
      keyIndicator: "Examen et radio si indiquée",
      devis: "Selon les actes proposés",
      duration: "Selon le bilan",
    },
    leadTitle: "Une dent de sagesse douloureuse mérite un examen",
    leadIntro:
      "La douleur au fond de la bouche peut venir d’une dent de sagesse, de la gencive autour ou d’une dent voisine. L’examen aide à en identifier la cause et à décider de la suite.",
    sections: [
      {
        h2: "Quand consulter pour une dent de sagesse ?",
        paragraphs: [
          "Prenez rendez-vous si la douleur persiste ou revient, si la gencive gonfle ou si vous avez du mal à ouvrir la bouche. En cas de fièvre ou de gonflement marqué, demandez rapidement un avis dentaire.",
          "Si un gonflement de la bouche ou du cou rend difficile la respiration ou la déglutition, allez aux urgences hospitalières.",
        ],
      },
      {
        h2: "Quand envisager l’extraction d’une dent de sagesse ?",
        paragraphs: [
          "Une dent de sagesse incluse ou partiellement sortie peut rester en place lorsqu’elle ne pose pas de problème. Des infections répétées, certaines caries ou une atteinte de la dent voisine peuvent conduire à discuter son extraction.",
          "Le dentiste examine la zone et peut proposer une radiographie pour voir la position de la dent et de ses racines. Selon la difficulté du cas, il explique les options, les risques et l’intérêt éventuel d’une orientation pour le geste.",
        ],
      },
      {
        h2: "Comment demander un bilan à Kénitra ?",
        paragraphs: [
          "Appelez le cabinet Mimosa Smile au Quartier Mimosa pour décrire vos symptômes et connaître les disponibilités. Signalez depuis quand vous avez mal, l’évolution du gonflement et les éventuelles difficultés à ouvrir la bouche. Apportez vos anciens clichés et la liste de vos traitements si vous les avez.",
          "Si une extraction est envisagée, demandez où elle serait réalisée et ce que le devis inclut : consultation, imagerie, acte et suivi selon le cas.",
        ],
      },
    ],
    relatedSoin: {
      title: "Urgence dentaire à Kénitra",
      description: "En cas de douleur ou de gonflement, retrouvez le numéro du cabinet et les informations utiles avant d’appeler.",
      href: "/urgence-dentaire-kenitra",
      ctaLabel: "Voir les contacts en cas d’urgence",
    },
    relatedLinks: [
      { label: "Coordonnées et accès au cabinet", href: "/contact-acces-kenitra" },
      { label: "Comprendre les devis et la mutuelle", href: "/tarifs-mutuelles#tableau-honoraires" },
      { label: "Comprendre le déroulement d’une extraction dentaire", href: "/guides/extraction-dentaire-dent-sagesse-kenitra" },
    ],
    sources: [
      { label: "NHS — Extraction des dents de sagesse", href: "https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/" },
      { label: "NHS — Douleur dentaire et signes d’urgence", href: "https://www.nhs.uk/symptoms/toothache/" },
    ],
    byClinic: true,
    faq: [
      {
        question: "Faut-il retirer une dent de sagesse qui ne fait pas mal ?",
        answer: "Pas systématiquement. L’examen permet de vérifier si elle gêne la dent voisine ou présente un autre problème. Une surveillance peut suffire.",
      },
      {
        question: "Quels coûts distinguer avant une extraction ?",
        answer: "Demandez quels frais concernent le bilan, les éventuelles radiographies, l’intervention et le suivi. Le devis dépend du geste retenu après l’examen.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return ARTICLES_DATA.find((a) => a.slug === slug);
}

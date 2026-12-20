export interface SoinSidebarDetail {
  icon: string;
  label: string;
  value: string;
  featured?: boolean;
}

export interface SoinFaqItem {
  question: string;
  answer: string;
}

export interface SoinRelatedLink {
  label: string;
  href: string;
  icon: string;
}

export interface SoinClinicalStep {
  number: string;
  title: string;
  description: string;
}

export interface SoinData {
  slug: string;
  title: string;
  shortTitle: string;
  accroche: string;
  heroSummary: string;
  seoTitle: string;
  seoDescription: string;
  procedureType: string;
  cardImage: string;
  heroImages: [string, string, string, string];
  sidebarDetails: SoinSidebarDetail[];
  contentTitle: string;
  leadParagraph: string;
  introParagraph: string;
  treatmentSections?: { title: string; paragraphs: string[] }[];
  section1Title: string;
  bulletGroup1: string[];
  clinicalStepsTitle: string;
  clinicalSteps: SoinClinicalStep[];
  section2Title: string;
  middleParagraphs: string[];
  bulletGroup2: string[];
  closingParagraph: string;
  aftercareSections?: { title: string; paragraphs: string[] }[];
  relatedArticleSlugs: string[];
  contentLinks?: Pick<SoinRelatedLink, "label" | "href">[];
  sources?: Pick<SoinRelatedLink, "label" | "href">[];
  associatedCard: {
    tag: string;
    title: string;
    description: string;
    image: string;
    metrics: { label: string; value: string }[];
    ctaLabel: string;
    ctaHref: string;
  };
  relatedLinks: SoinRelatedLink[];
  faq: SoinFaqItem[];
}

export const SOINS_DATA: SoinData[] = [
  {
    slug: "facettes-esthetique-kenitra",
    title: "Esthétique & Facettes",
    shortTitle: "Facettes et blanchiment dentaire à Kénitra",
    accroche: "Blanchiment dentaire et facette E-max sur mesure.",
    heroSummary:
      "Comparez les facettes dentaires et le blanchiment médical au cabinet Mimosa Smile à Kénitra. Le bilan permet de choisir l’option adaptée à vos dents et à votre objectif.",
    seoTitle:
      "Facettes et blanchiment dentaire à Kénitra | Mimosa Smile",
    seoDescription:
      "Blanchiment dentaire et facettes à Kénitra : comparez les options, le bilan esthétique et les éléments du devis. Contactez Mimosa Smile pour discuter du soin adapté à votre situation.",
    procedureType: "Cosmetic Dental Procedure",
    cardImage: "/assets/mimosa-spec-facettes.jpg",
    heroImages: [
      "/assets/mimosa-spec-facettes.jpg",
      "/assets/mimosa-facettes-blanchiment-3d.jpg",
      "/assets/mimosa-facettes-scanner-3d.jpg",
      "/assets/mimosa-soin-facettes.jpg",
    ],
    sidebarDetails: [
      {
        icon: "/assets/caliora/69e521b92dbb828caa0acf6d_protection.svg",
        label: "Domaine",
        value: "Esthétique à Kénitra",
        featured: true,
      },
      {
        icon: "/assets/caliora/69e522283d38d5087cfb2774_dentist.svg",
        label: "Matériau",
        value: "Facette E-max fine",
      },
      {
        icon: "/assets/caliora/69e521b93d38d5087cfb2260_tooth.svg",
        label: "Aperçu",
        value: "Essai mock-up en bouche",
      },
      {
        icon: "/assets/caliora/69e521b90f096bb95bb33f79_dental-care.svg",
        label: "Durée",
        value: "2 à 3 séances dédiées",
      },
    ],
    contentTitle: "Choisir entre facettes et blanchiment dentaire",
    leadParagraph:
      "Le blanchiment agit sur la teinte des dents naturelles. Une facette recouvre la face visible d’une dent et peut modifier sa forme ou son aspect. Le choix se fait après un examen des dents et des gencives.",
    introParagraph:
      "Pour un bord ébréché, une restauration en composite peut aussi être discutée. Lorsqu’un projet de facettes est retenu, un essai en bouche peut aider à choisir la forme et la teinte.",
    section1Title: "Indications esthétiques & avantages des facettes E-max",
    bulletGroup1: [
      "Empreinte optique numérique et simulation du sourire avant tout acte",
      "Facette céramique E-max translucide résistante au café et au thé",
      "Éclaircissement dentaire médical avec protection complète des gencives",
    ],
    clinicalStepsTitle: "Déroulement de votre traitement esthétique en 3 étapes",
    clinicalSteps: [
      {
        number: "01",
        title: "Bilan gingival & Empreinte optique 3D",
        description:
          "Examen complet de l’émail et des gencives, photographies du visage et scan optique 3D sans pâte pour concevoir votre futur sourire.",
      },
      {
        number: "02",
        title: "Essai du sourire en bouche (Mock-up)",
        description:
          "Pose temporaire d’une maquette sur vos dents sans les tailler afin de valider ensemble la longueur, la forme et la teinte naturelle.",
      },
      {
        number: "03",
        title: "Collage adhésif sous digue & Finitions",
        description:
          "Scellement micrométrique des facettes céramiques E-max ou séance d’éclaircissement médical au fauteuil, suivi d’un contrôle d’occlusion.",
      },
    ],
    section2Title: "Préparation de l’émail et devis des facettes",
    middleParagraphs: [
      "Lors de votre bilan initial à Kénitra, le Dr. Oubaidi contrôle la vitalité des dents et la santé des gencives avant de lancer le protocole esthétique.",
      "Avant la pose, le dentiste précise si l’émail doit être préparé. Demandez ce que le devis prévoit pour l’essayage, le collage et le suivi.",
    ],
    bulletGroup2: [
      "Rendu lumineux et nuancé respectant la texture naturelle de l’émail",
      "Préparation pelliculaire ultra-douce pour garder des dents saines",
      "Devis détaillé remis par écrit avec conseils d’entretien personnalisés",
    ],
    closingParagraph:
      "Le plan de soin précise la préparation, le nombre de dents concernées et les conseils d’entretien.",
    contentLinks: [{ label: "Devis pour les facettes et le blanchiment", href: "/tarifs-mutuelles#tableau-honoraires" }],
    relatedArticleSlugs: ["facettes-emax-ou-composite-esthetique"],
    associatedCard: {
      tag: "Esthétique à Kénitra",
      title: "Devis Soins Esthétiques",
      description:
        "Consultez nos formules dédiées au blanchiment dentaire médical, au composite esthétique et aux facettes céramiques E-max.",
      image: "/assets/mimosa-soin-facettes.jpg",
      metrics: [
        { label: "Céramique", value: "E-max haute finesse" },
        { label: "Simulation", value: "Essai en bouche" },
        { label: "Délai", value: "8 à 10 jours" },
      ],
      ctaLabel: "Voir les tarifs & devis",
      ctaHref: "/tarifs-mutuelles",
    },
    relatedLinks: [
      {
        label: "Blanchiment dentaire médical",
        href: "/soins/facettes-esthetique-kenitra",
        icon: "/assets/caliora/69de0ffe702ebed50fb9d927_tooth-icon.svg",
      },
      {
        label: "Comparatif facette E-max et composite",
        href: "/blog/facettes-emax-ou-composite-esthetique",
        icon: "/assets/caliora/69de0ff783da4e834d3bd900_gum.svg",
      },
      {
        label: "Détartrage doux préalable",
        href: "/soins/soins-conservateurs-kenitra",
        icon: "/assets/caliora/69de103275ea304932a1e4a0_mouth-mirror.svg",
      },
    ],
    faq: [
      {
        question: "Une facette peut-elle être posée sans tailler la dent ?",
        answer:
          "La préparation nécessaire dépend de la forme, de l’alignement et de l’état de la dent. Le bilan permet de préciser ce qui est possible avant de décider.",
      },
      {
        question: "Peut-on prévisualiser le résultat des facettes dentaires avant la pose ?",
        answer:
          "Tout à fait. Le Dr. Oubaidi applique une maquette provisoire (mock-up) directement sur vos dents afin de valider avec vous la longueur, la teinte et le rendu du sourire avant fabrication.",
      },
      {
        question: "Que vérifie-t-on avant un blanchiment dentaire ?",
        answer:
          "Le dentiste examine les dents et les gencives et vérifie si l’éclaircissement est adapté. Il vous explique le résultat réaliste et les effets indésirables possibles, dont une sensibilité temporaire.",
      },
    ],
  },
  {
    slug: "soins-conservateurs-kenitra",
    title: "Soins & Prévention",
    shortTitle: "Détartrage et soins des caries à Kénitra",
    accroche: "Détartrage, soin des caries et traitement des canaux.",
    heroSummary:
      "Détartrage, soin des caries et traitement des canaux à Kénitra. Le rendez-vous débute par un examen pour déterminer le soin nécessaire et adapter le confort à votre sensibilité.",
    seoTitle:
      "Détartrage et soins des caries à Kénitra | Mimosa Smile",
    seoDescription:
      "Détartrage et soin des gencives à Kénitra, soins des caries et traitement des canaux. Découvrez le déroulement du rendez-vous et les modalités du devis.",
    procedureType: "Restorative and Preventive Dental Care",
    cardImage: "/assets/mimosa-spec-soins.jpg",
    heroImages: [
      "/assets/mimosa-spec-soins.jpg",
      "/assets/mimosa-soin-detartrage.jpg",
      "/assets/mimosa-soins-endodontie-3d.jpg",
      "/assets/mimosa-soins-composite-3d.jpg",
    ],
    sidebarDetails: [
      {
        icon: "/assets/caliora/69e521b92dbb828caa0acf6d_protection.svg",
        label: "Domaine",
        value: "Prévention & Soins",
        featured: true,
      },
      {
        icon: "/assets/caliora/69e522283d38d5087cfb2774_dentist.svg",
        label: "Douceur",
        value: "Anesthésie progressive",
      },
      {
        icon: "/assets/caliora/69e521b93d38d5087cfb2260_tooth.svg",
        label: "Précision",
        value: "Endodontie mécanisée",
      },
      {
        icon: "/assets/caliora/69e521b90f096bb95bb33f79_dental-care.svg",
        label: "Asepsie",
        value: "Stérilisation Classe B",
      },
    ],
    contentTitle: "Comment se déroule un rendez-vous de détartrage ?",
    leadParagraph:
      "Le dentiste examine les dents et les gencives avant le nettoyage. Signalez si vos dents sont sensibles ou si vos gencives saignent au brossage, afin que le soin soit adapté.",
    introParagraph:
      "Le détartrage enlève la plaque et le tartre. Selon l’examen, le dentiste peut proposer un détartrage ou des soins parodontaux plus approfondis. Le bilan permet de préciser le soin nécessaire, le suivi des gencives et ce que comprend le devis. Si le rendez-vous concerne une carie ou une douleur, le dentiste vous explique le soin indiqué.",
    section1Title: "Détartrage, soins des gencives et des caries",
    bulletGroup1: [
      "Détartrage et polissage selon l’examen des dents et des gencives",
      "Soin des caries par composite dentaire esthétique invisible, sans mercure",
      "Dévitalisation par endodontie mécanisée sous digue et contrôle radio",
    ],
    clinicalStepsTitle: "Déroulement d’un soin conservateur en 3 étapes",
    clinicalSteps: [
      {
        number: "01",
        title: "Diagnostic visuel & Radio numérique basse dose",
        description:
          "Détection précise des caries débutantes ou de l’inflammation gingivale sur écran haute définition avec remise immédiate d’un devis écrit.",
      },
      {
        number: "02",
        title: "Anesthésie locale douce & Champ opératoire isolé",
        description:
          "Selon le soin, le dentiste peut adapter l’anesthésie locale et isoler la dent avec une digue.",
      },
      {
        number: "03",
        title: "Restauration biomimétique (Composite ou Inlay 3D)",
        description:
          "Reconstruction anatomique par composite stratifié invisible ou inlay-onlay céramique, suivie d’un polissage fin respectueux de l’occlusion.",
      },
    ],
    section2Title: "Inlay-onlay céramique & traçabilité de stérilisation Classe B",
    middleParagraphs: [
      "Pour une dent fragilisée mais encore saine à la racine, un inlay-onlay en céramique réalisé sur empreinte 3D permet d’éviter une couronne complète trop invasive.",
      "Chaque instrument passe par une chaîne de désinfection stricte sous sachets scellés et stérilisation en autoclave Classe B à traçabilité contrôlée.",
    ],
    bulletGroup2: [
      "Cliché radio numérique basse dose commenté directement sur écran",
      "Soin des gencives Kénitra contre les saignements et sensibilités",
      "Devis écrit précis remis avant chaque soin conservateur ou prothèse",
    ],
    closingParagraph:
      "La fréquence des contrôles dépend de l’état de vos dents et de vos gencives. Demandez lors du bilan quand revenir et ce que comprend le rendez-vous de suivi.",
    contentLinks: [{ label: "Devis de bilan et détartrage", href: "/tarifs-mutuelles#tableau-honoraires" }],
    relatedArticleSlugs: [
      "couronne-zircone-ou-inlay-ceramique",
      "saignements-gencives-quand-consulter",
      "dents-de-sagesse-kenitra",
    ],
    associatedCard: {
      tag: "Soin des Gencives",
      title: "Bilan & Détartrage Doux",
      description:
        "Découvrez ce qui est vérifié au bilan et comment demander un devis pour un détartrage ou un soin de carie.",
      image: "/assets/mimosa-soin-detartrage.jpg",
      metrics: [
        { label: "Durée", value: "45 min au cabinet" },
        { label: "Confort", value: "Ultrasons tièdes" },
        { label: "Contrôle", value: "Radio numérique" },
      ],
      ctaLabel: "Consulter les tarifs",
      ctaHref: "/tarifs-mutuelles",
    },
    relatedLinks: [
      {
        label: "Détartrage et modalités du devis",
        href: "/tarifs-mutuelles#tableau-honoraires",
        icon: "/assets/caliora/69de103275ea304932a1e4a0_mouth-mirror.svg",
      },
      {
        label: "Urgence dentaire Kénitra",
        href: "/urgence-dentaire-kenitra",
        icon: "/assets/caliora/69e530b6ff125f735c3efe9d_dental-chair.svg",
      },
      {
        label: "Implants & Couronne zircone",
        href: "/soins/implantologie-3d-kenitra",
        icon: "/assets/caliora/69de10396b8587204d65b53d_crown.svg",
      },
    ],
    faq: [
      {
        question: "Un détartrage peut-il provoquer une sensibilité ?",
        answer:
          "La sensibilité varie selon les personnes et l’état des gencives. Signalez-la avant la séance pour que le dentiste adapte le soin.",
      },
      {
        question: "En quoi consiste un traitement de canal (dévitalisation) ?",
        answer:
          "Lorsque la carie atteint la pulpe, le traitement de canal consiste à nettoyer puis obturer les canaux de la dent. Le dentiste précise après examen si ce soin est indiqué et comment il se déroule sous anesthésie locale.",
      },
      {
        question: "Le composite dentaire esthétique remplace-t-il bien l’amalgame ?",
        answer:
          "Oui. Nous n’employons aucun plombage gris au mercure : le composite dentaire adhère directement aux parois saines, préserve davantage la dent et imite parfaitement la teinte naturelle.",
      },
    ],
  },
  {
    slug: "implantologie-3d-kenitra",
    title: "Implants & Zircone",
    shortTitle: "Implants dentaires à Kénitra",
    accroche: "Implant dentaire 3D titane et couronne en zircone.",
    heroSummary:
      "Un bilan avec le Dr Oubaidi permet d’évaluer si un implant dentaire peut remplacer la racine d’une dent manquante, puis de préparer la couronne et le devis par étape.",
    seoTitle:
      "Implant dentaire à Kénitra : bilan et devis | Mimosa Smile",
    seoDescription:
      "Vous envisagez un implant dentaire à Kénitra ? Découvrez le bilan, les étapes et les éléments du devis, puis contactez le cabinet pour évaluer votre situation.",
    procedureType: "Dental Implant Surgery",
    cardImage: "/assets/mimosa-spec-implants.jpg",
    heroImages: [
      "/assets/mimosa-spec-implants.jpg",
      "/assets/mimosa-implants-guide-3d.jpg",
      "/assets/mimosa-implants-conebeam-3d.jpg",
      "/assets/mimosa-soin-couronnes.jpg",
    ],
    sidebarDetails: [
      {
        icon: "/assets/caliora/69e521b92dbb828caa0acf6d_protection.svg",
        label: "Domaine",
        value: "Implantologie Cone Beam",
        featured: true,
      },
      {
        icon: "/assets/caliora/69e522283d38d5087cfb2774_dentist.svg",
        label: "Implant",
        value: "Titane biocompatible",
      },
      {
        icon: "/assets/caliora/69e521b93d38d5087cfb2260_tooth.svg",
        label: "Couronne",
        value: "Zircone monolithique",
      },
      {
        icon: "/assets/caliora/69e521b90f096bb95bb33f79_dental-care.svg",
        label: "Budget",
        value: "Devis écrit échelonné",
      },
    ],
    contentTitle: "Implant dentaire : du bilan à la couronne",
    leadParagraph:
      "Le bilan évalue vos antécédents, l’état des gencives, l’espace disponible et le volume d’os. Le dentiste vous indique si une imagerie 3D est utile et si l’implant est une option adaptée.",
    introParagraph:
      "L’implant joue le rôle de racine artificielle. La couronne est la partie visible : elle est posée à une étape distincte de la chirurgie. Ces étapes font l’objet d’un plan expliqué avant le soin.",
    section1Title: "Les points à vérifier au bilan implantaire",
    bulletGroup1: [
      "Volume osseux et position des structures voisines, évalués par imagerie si nécessaire",
      "Choix de l’implant et informations sur sa traçabilité",
      "Évaluation des soins préalables et des alternatives à l’implant",
    ],
    clinicalStepsTitle: "Protocole implantaire 3D en 3 étapes maîtrisées",
    clinicalSteps: [
      {
        number: "01",
        title: "Bilan implantaire et devis",
        description:
          "Examen, imagerie si elle est indiquée et présentation du plan de traitement avec un devis par étape.",
      },
      {
        number: "02",
        title: "Pose de l’implant et cicatrisation",
        description:
          "La pose et la cicatrisation forment une étape distincte de celle de la couronne. Le calendrier se précise selon le bilan et l’évolution de la cicatrisation.",
      },
      {
        number: "03",
        title: "Scan optique 3D & Pose de la couronne en zircone",
        description:
          "Empreinte numérique sans pâte et fixation de la couronne zircone sur implant, ajustée à la teinte et à la mastication naturelles.",
      },
    ],
    section2Title: "Que comprend le devis ? Quand envisager une greffe osseuse ?",
    middleParagraphs: [
      "Si le volume d’os est insuffisant, une greffe osseuse peut être envisagée. Ce n’est pas une étape systématique. Le dentiste explique l’indication, les étapes supplémentaires et, le cas échéant, l’orientation vers un autre praticien.",
      "Le devis écrit distingue la pose de l’implant et la phase prothétique. Vérifiez avec le cabinet si le bilan, l’imagerie, le pilier, la couronne, le provisoire et les actes complémentaires sont inclus ou facturés séparément. Demandez également si les rendez-vous de suivi sont compris dans le devis ou facturés séparément.",
    ],
    bulletGroup2: [
      "Couronne zircone sur implant sans armature métallique ni ombre grise",
      "Scan optique 3D précis remplaçant les empreintes traditionnelles à la pâte",
      "Suivi post-implantaire attentif au Quartier Mimosa près de la Gare LGV",
    ],
    closingParagraph:
      "Sollicitez votre bilan pré-implantaire à Kénitra : vous repartez avec la lecture de votre scanner 3D et un devis clair adapté à votre cas.",
    aftercareSections: [
      {
        title: "Après la pose d’un implant : les suites possibles",
        paragraphs: [
          "Ces informations sont générales. Les consignes du chirurgien qui a réalisé l’intervention priment : elles peuvent varier selon votre situation et le geste effectué.",
          "Une gêne ou une douleur, un gonflement, des ecchymoses et un léger saignement peuvent survenir après la pose. Leur intensité varie d’une personne à l’autre.",
        ],
      },
      {
        title: "Entretien et hygiène autour de l’implant",
        paragraphs: [
          "Pendant la cicatrisation, suivez les indications du chirurgien pour nettoyer la zone opérée. Demandez quand reprendre le brossage habituel à cet endroit et si un produit de rinçage est indiqué.",
          "À long terme, l’entretien repose sur le brossage et le nettoyage quotidien des espaces autour de la couronne sur implant, associés aux soins professionnels. Demandez à votre dentiste de vous montrer les moyens de nettoyage adaptés.",
        ],
      },
      {
        title: "Pourquoi garder les rendez-vous de suivi ?",
        paragraphs: [
          "Les contrôles après la chirurgie permettent de vérifier la cicatrisation et de retirer les fils si nécessaire. Respectez le calendrier communiqué par l’équipe qui vous soigne.",
          "Une fois le traitement terminé, des contrôles et un entretien professionnel restent nécessaires. Leur fréquence est fixée avec votre dentiste pour surveiller l’implant et les tissus qui l’entourent.",
        ],
      },
      {
        title: "Quels signes doivent vous faire consulter ?",
        paragraphs: [
          "Contactez rapidement le chirurgien ou le cabinet en cas de fièvre, de douleur non soulagée par le traitement prescrit, de pus, de gencive rouge ou gonflée autour de l’implant, ou si l’implant semble bouger. Ces signes nécessitent un examen pour en rechercher la cause.",
          "Demandez une prise en charge médicale urgente si le saignement ne s’arrête pas ou si le visage ou le cou gonfle fortement. En cas de difficulté à respirer ou à avaler, contactez immédiatement les secours locaux ou rendez-vous aux urgences hospitalières.",
        ],
      },
    ],
    relatedArticleSlugs: [
      "bilan-implant-dentaire-3d-kenitra",
      "couronne-zircone-ou-inlay-ceramique",
    ],
    contentLinks: [
      { label: "Comparer implant, couronne et bridge dentaire", href: "/soins/protheses-dentaires-kenitra" },
      { label: "Modalités du devis implantaire", href: "/tarifs-mutuelles#tableau-honoraires" },
    ],
    associatedCard: {
      tag: "Implantologie Cone Beam",
      title: "Devis implant et couronne",
      description:
        "Découvrez le déroulé clinique et les modalités de règlement par étape pour un implant dentaire et sa couronne en zircone.",
      image: "/assets/mimosa-soin-couronnes.jpg",
      metrics: [
        { label: "Bilan", value: "Scanner 3D" },
        { label: "Traçabilité", value: "Titane CE" },
        { label: "Paiement", value: "Échelonné" },
      ],
      ctaLabel: "Voir les tarifs & devis",
      ctaHref: "/tarifs-mutuelles",
    },
    relatedLinks: [
      {
        label: "Prothèses, couronnes et bridges",
        href: "/soins/protheses-dentaires-kenitra",
        icon: "/assets/caliora/69de10396b8587204d65b53d_crown.svg",
      },
      {
        label: "Détartrage & Suivi gencives",
        href: "/soins/soins-conservateurs-kenitra",
        icon: "/assets/caliora/69de103275ea304932a1e4a0_mouth-mirror.svg",
      },
      {
        label: "Urgence dent fracturée",
        href: "/urgence-dentaire-kenitra",
        icon: "/assets/caliora/69e530b6ff125f735c3efe9d_dental-chair.svg",
      },
    ],
    faq: [
      {
        question: "De quoi dépend le prix d’un implant dentaire à Kénitra ?",
        answer:
          "Le prix d’un implant dentaire dépend du nombre d’implants, de l’imagerie et des soins préparatoires éventuels, de la pose, du pilier et de la couronne. Le devis écrit distingue chaque étape et les frais inclus.",
      },
      {
        question: "La pose d’un implant dentaire Kénitra est-elle douloureuse ?",
        answer:
          "L’anesthésie locale est utilisée pour limiter la douleur pendant la pose. La gêne après l’intervention varie selon les patients et le praticien explique les consignes adaptées au cas.",
      },
      {
        question: "Combien de semaines faut-il pour remplacer une dent manquante Kénitra ?",
        answer:
          "Le délai dépend de la cicatrisation et des étapes nécessaires. Le praticien vous indique au bilan si un provisoire est possible et à quel moment la couronne pourra être posée.",
      },
    ],
  },
  {
    slug: "orthodontie-aligneurs-kenitra",
    title: "Orthodontie & Aligneurs",
    shortTitle: "Orthodontie et aligneurs à Kénitra",
    accroche: "Aligneurs invisibles 3D et orthodontie sur mesure.",
    heroSummary:
      "À Kénitra, le bilan orthodontique permet de comparer les gouttières transparentes et les appareils fixes selon l’alignement des dents et les besoins de l’adulte ou de l’adolescent.",
    seoTitle:
      "Orthodontie à Kénitra : aligneurs et appareils dentaires | Mimosa Smile",
    seoDescription:
      "À Kénitra, comparez aligneurs transparents et appareil dentaire fixe. Le bilan précise les options, le suivi et le devis ; contactez le cabinet pour un rendez-vous.",
    procedureType: "Orthodontic Treatment",
    cardImage: "/assets/mimosa-spec-orthodontie.jpg",
    heroImages: [
      "/assets/mimosa-spec-orthodontie.jpg",
      "/assets/mimosa-ortho-coffret-3d.jpg",
      "/assets/mimosa-ortho-ceramique-3d.jpg",
      "/assets/mimosa-soin-blanchiment.jpg",
    ],
    sidebarDetails: [
      {
        icon: "/assets/caliora/69e521b92dbb828caa0acf6d_protection.svg",
        label: "Domaine",
        value: "Aligneurs & Orthodontie",
        featured: true,
      },
      {
        icon: "/assets/caliora/69e522283d38d5087cfb2774_dentist.svg",
        label: "Modélisation",
        value: "Empreinte optique 3D",
      },
      {
        icon: "/assets/caliora/69e521b93d38d5087cfb2260_tooth.svg",
        label: "Patients",
        value: "Adolescents & Adultes",
      },
      {
        icon: "/assets/caliora/69e521b90f096bb95bb33f79_dental-care.svg",
        label: "Maintien",
        value: "Contention sur mesure",
      },
    ],
    contentTitle: "Gouttières transparentes ou appareil fixe : comment choisir ?",
    leadParagraph:
      "Le bilan porte sur l’alignement des dents, les contacts à la fermeture et la santé des gencives. Une empreinte optique peut aider à préparer le traitement.",
    introParagraph:
      "Les aligneurs sont des gouttières amovibles. Les bagues céramiques sont fixées aux dents pendant le traitement. Le prix d’un appareil dentaire ou d’aligneurs, la durée et les contrôles dépendent des mouvements à réaliser et de l’état des dents et des gencives.",
    section1Title: "Liberté au quotidien & modélisation orthodontique 3D",
    bulletGroup1: [
      "Gouttière dentaire transparente amovible pour manger et brosser sans gêne",
      "Visualisation 3D du résultat d’alignement avant de débuter les séances",
      "Rendez-vous de contrôle espacés adaptés aux agendas scolaires et pros",
    ],
    clinicalStepsTitle: "Votre parcours d’alignement dentaire en 3 étapes",
    clinicalSteps: [
      {
        number: "01",
        title: "Empreinte optique 3D & Simulation virtuelle",
        description:
          "Numérisation complète des arcades sans pâte et présentation en 3D du mouvement progressif de vos dents jusqu’au sourire aligné.",
      },
      {
        number: "02",
        title: "Port des gouttières transparentes & Suivi régulier",
        description:
          "Si des aligneurs sont retenus, le dentiste précise la durée de port, le rythme de changement et les contrôles. Avec un appareil fixe, il explique l’entretien et les rendez-vous d’ajustement.",
      },
      {
        number: "03",
        title: "Contention discrète & Stabilisation durable",
        description:
          "En fin d’alignement actif, pose d’un fil de contention interne invisible et/ou gouttière nocturne pour pérenniser le résultat.",
      },
    ],
    section2Title: "Équilibre occlusal, hygiène facilitée & maintien à long terme",
    middleParagraphs: [
      "Des dents bien alignées améliorent le sourire mais protègent aussi l’émail contre l’usure, tout en rendant le passage de la brosse et du fil bien plus simple.",
      "En fin de parcours actif, une contention discrète (fil fin collé et/ou gouttière nocturne) maintient durablement la nouvelle position des dents.",
    ],
    bulletGroup2: [
      "Contrôle systématique des gencives et des caries avant la mise en place",
      "Forfait semestriel ou global présenté par écrit dès la consultation",
      "Consignes du cabinet en cas d’attache décollée ou de gouttière perdue",
    ],
    closingParagraph:
      "Prenez rendez-vous au Quartier Mimosa à Kénitra pour réaliser votre bilan optique 3D et choisir la solution d’alignement la plus adaptée.",
    contentLinks: [{ label: "Modalités du devis orthodontique", href: "/tarifs-mutuelles#tableau-honoraires" }],
    relatedArticleSlugs: ["aligneurs-invisibles-ou-appareil-discret"],
    associatedCard: {
      tag: "Aligneurs & Orthodontie",
      title: "Devis d’orthodontie",
      description:
        "Au bilan, demandez ce que comprend le devis : appareil choisi, contrôles et contention après le traitement.",
      image: "/assets/mimosa-spec-orthodontie.jpg",
      metrics: [
        { label: "Scan", value: "Optique 3D" },
        { label: "Gouttière", value: "Transparente" },
        { label: "Contrôles", value: "Toutes 6–8 sem." },
      ],
      ctaLabel: "Voir les tarifs & devis",
      ctaHref: "/tarifs-mutuelles",
    },
    relatedLinks: [
      {
        label: "Gouttière transparente 3D",
        href: "/soins/orthodontie-aligneurs-kenitra",
        icon: "/assets/caliora/69de1067bfdf0bbf8a67d60f_dental-checkup.svg",
      },
      {
        label: "Esthétique & Facettes",
        href: "/soins/facettes-esthetique-kenitra",
        icon: "/assets/caliora/69de0ff783da4e834d3bd900_gum.svg",
      },
      {
        label: "Détartrage & Soins doux",
        href: "/soins/soins-conservateurs-kenitra",
        icon: "/assets/caliora/69de103275ea304932a1e4a0_mouth-mirror.svg",
      },
    ],
    faq: [
      {
        question: "Que se passe-t-il si je perds un aligneur ou mon appareil de contention ?",
        answer: "Contactez le cabinet pour connaître la marche à suivre. Vous pouvez aussi demander, avant le traitement, si le remplacement d’un appareil perdu ou endommagé entraîne des frais supplémentaires.",
      },
      {
        question: "Combien de temps faut-il porter des aligneurs ?",
        answer:
          "La durée dépend des mouvements à réaliser et de la régularité du port. Le calendrier et la fréquence des contrôles sont précisés au bilan.",
      },
      {
        question: "Un adulte peut-il commencer un traitement orthodontique ?",
        answer:
          "Oui, selon l’état des dents, des gencives et de l’os qui les soutient. Le bilan permet d’identifier les options envisageables.",
      },
      {
        question: "Une gouttière dentaire transparente modifie-t-elle la façon de parler ?",
        answer:
          "Une gêne pour prononcer certains sons peut apparaître au début. La durée d’adaptation varie selon les personnes.",
      },
    ],
  },
  {
    slug: "protheses-dentaires-kenitra",
    title: "Prothèses dentaires",
    shortTitle: "Prothèses dentaires à Kénitra",
    accroche: "Couronnes, bridges et autres solutions expliquées au bilan.",
    heroSummary:
      "Une dent fragilisée ou manquante ? Comparez couronne, bridge et implant lors d’un bilan au cabinet Mimosa Smile, au Quartier Mimosa.",
    seoTitle: "Prothèses dentaires à Kénitra : couronnes et bridges | Mimosa Smile",
    seoDescription:
      "Couronne en zircone, bridge ou implant à Kénitra : comprendre les différences, préparer le bilan prothétique et savoir ce que précise le devis.",
    procedureType: "Dental Prosthetic Assessment",
    cardImage: "/assets/mimosa-soin-couronnes.jpg",
    heroImages: [
      "/assets/mimosa-soin-couronnes.jpg",
      "/assets/mimosa-blog-couronne-zircone-inlay.jpg",
      "/assets/mimosa-implants-conebeam-3d.jpg",
      "/assets/mimosa-soins-composite-3d.jpg",
    ],
    sidebarDetails: [
      {
        icon: "/assets/caliora/69de10396b8587204d65b53d_crown.svg",
        label: "Bilan",
        value: "Restauration ou remplacement",
        featured: true,
      },
      {
        icon: "/assets/caliora/69de103275ea304932a1e4a0_mouth-mirror.svg",
        label: "Devis",
        value: "Options expliquées avant le soin",
      },
    ],
    contentTitle: "Couronne, bridge ou implant : à quel besoin répond chaque option ?",
    leadParagraph:
      "Une couronne recouvre une dent fragilisée ou constitue la partie visible d’un implant. Un bridge remplace une ou plusieurs dents manquantes en prenant appui sur les dents voisines dans sa forme classique.",
    introParagraph:
      "Au Quartier Mimosa à Kénitra, le bilan avec le Dr Oubaidi permet d’examiner la dent et ses appuis, de comparer les solutions et de préciser celles qui peuvent être réalisées au cabinet ou nécessitent une orientation.",
    treatmentSections: [
      {
        title: "Couronne dentaire : protéger une dent fragilisée",
        paragraphs: [
          "La couronne recouvre la partie visible d’une dent préparée. Elle peut être envisagée pour une dent très fragilisée, selon ce que montre l’examen. La zircone fait partie des matériaux possibles.",
          "Avant le traitement, demandez quelle partie de la dent peut être préservée, quel matériau est adapté et si un soin préalable est nécessaire. Faites préciser les étapes prévues et les éléments inclus dans le devis : nombre de dents, matériau, provisoire et rendez-vous de suivi.",
          "L’entretien et les contrôles contribuent à la durée de vie de la restauration. Demandez au dentiste les consignes adaptées à votre couronne et le calendrier de suivi.",
        ],
      },
      {
        title: "Bridge dentaire : remplacer une dent manquante",
        paragraphs: [
          "Un bridge remplace une ou plusieurs dents manquantes en prenant appui sur les dents voisines dans sa forme classique. Sa pertinence dépend de l’état et de la solidité de ces appuis.",
          "Le bilan permet de préciser si les dents voisines peuvent servir d’appui et où l’acte pourra être réalisé. Demandez quels soins préalables seraient nécessaires, quelles étapes sont prévues et ce qu’implique l’entretien.",
          "Pour le devis, vérifiez le nombre d’éléments, le matériau, les travaux préparatoires, le provisoire et les modalités de suivi. Faites préciser les consignes d’entretien du bridge lors du bilan.",
        ],
      },
    ],
    section1Title: "Les autres options à comparer au bilan",
    bulletGroup1: [
      "Implant : racine artificielle placée dans l’os qui peut soutenir une couronne. Son indication dépend du bilan.",
      "Prothèse amovible : solution que le patient peut retirer pour l’entretien. Elle peut être discutée selon les dents manquantes.",
    ],
    clinicalStepsTitle: "Préparer le bilan et le devis",
    clinicalSteps: [
      { number: "01", title: "Examen et imagerie si nécessaire", description: "Le dentiste examine les dents restantes et les gencives, et indique s’il faut une radiographie pour préciser le choix." },
      { number: "02", title: "Comparaison des options", description: "Demandez quels appuis seraient utilisés, quels soins préalables seraient nécessaires et ce qu’implique l’entretien." },
      { number: "03", title: "Devis et suivi", description: "Le devis précise la solution retenue, le nombre d’éléments, le matériau et les étapes prévues." },
    ],
    section2Title: "Quels éléments font varier le prix d’une prothèse ?",
    middleParagraphs: [
      "Le coût varie selon la solution, le nombre de dents concernées, le matériau et les actes préalables éventuels. Pour comparer deux devis, vérifiez si le provisoire et les rendez-vous de suivi sont inclus.",
    ],
    bulletGroup2: ["Nombre d’éléments à fabriquer", "Matériau et travaux préparatoires", "Provisoire et modalités de suivi"],
    closingParagraph: "Pour votre rendez-vous, apportez vos radiographies ou anciens devis s’ils sont disponibles.",
    relatedArticleSlugs: ["couronne-zircone-ou-inlay-ceramique", "bilan-implant-dentaire-3d-kenitra"],
    contentLinks: [
      { label: "Bilan et devis d’implant dentaire à Kénitra", href: "/soins/implantologie-3d-kenitra" },
      { label: "Modalités de devis et mutuelles", href: "/tarifs-mutuelles#tableau-honoraires" },
    ],
    sources: [
      { label: "NHS — Couronnes et bridges dentaires", href: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/" },
      { label: "NHS — Prothèses dentaires amovibles", href: "https://www.nhs.uk/tests-and-treatments/dentures/" },
    ],
    associatedCard: {
      tag: "Prothèse à Kénitra",
      title: "Discuter des options et du devis",
      description: "Prenez rendez-vous pour un bilan des dents à restaurer ou à remplacer.",
      image: "/assets/mimosa-soin-couronnes.jpg",
      metrics: [{ label: "Bilan", value: "Sur rendez-vous" }, { label: "Budget", value: "Devis écrit" }],
      ctaLabel: "Voir les tarifs et modalités",
      ctaHref: "/tarifs-mutuelles#tableau-honoraires",
    },
    relatedLinks: [
      { label: "Implants dentaires", href: "/soins/implantologie-3d-kenitra", icon: "/assets/caliora/69de10396b8587204d65b53d_crown.svg" },
      { label: "Prendre rendez-vous", href: "/contact-acces-kenitra", icon: "/assets/caliora/69de103275ea304932a1e4a0_mouth-mirror.svg" },
    ],
    faq: [
      { question: "Faut-il choisir un bridge ou un implant ?", answer: "Un bridge s’appuie généralement sur les dents voisines, tandis qu’un implant est placé dans l’os pour soutenir une couronne. Le bilan tient compte des dents voisines, des gencives et de l’os, puis compare l’entretien et le devis de chaque option." },
      { question: "Quelle différence entre un inlay et une couronne ?", answer: "Un inlay restaure une partie de la dent. Une couronne recouvre la partie visible de la dent. Les indications dépendent de la quantité de tissu sain restant." },
      { question: "Puis-je obtenir un prix sans bilan ?", answer: "Le devis d’une prothèse dépend de la solution et des actes nécessaires. Le bilan permet de préciser le nombre d’éléments et ce qui est inclus." },
    ],
  },
];

export function getSoinBySlug(slug: string): SoinData | undefined {
  return SOINS_DATA.find((s) => s.slug === slug);
}

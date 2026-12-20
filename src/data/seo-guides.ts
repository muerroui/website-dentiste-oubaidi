export type GuideCopy = {
  title: string;
  description: string;
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
  faq: { question: string; answer: string }[];
  relatedLabel: string;
  imageAlt: string;
};

export type SeoGuide = {
  slug: string;
  image: string;
  relatedHref: string;
  source?: { label: string; href: string };
  fr: GuideCopy;
  ar: GuideCopy;
};

export const SEO_GUIDES: SeoGuide[] = [
  {
    slug: "dentiste-enfant-kenitra", image: "/assets/guide-dentiste-enfant.webp", relatedHref: "/soins/soins-conservateurs-kenitra",
    source: { label: "NHS — Children's teeth", href: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/" },
    fr: {
      title: "Dentiste pour enfants à Kénitra : préparer la visite",
      description: "Première visite chez le dentiste pour votre enfant à Kénitra : préparation, prévention et questions à poser au cabinet Mimosa Smile.",
      intro: "Une première visite permet à votre enfant de découvrir le cabinet et de parler de ses dents avec le dentiste. Le Dr Oubaidi reçoit les enfants au quartier Mimosa à Kénitra : indiquez leur âge et le motif lors de la prise de rendez-vous.",
      sections: [
        { title: "Quand prévoir la première visite ?", paragraphs: ["Une visite dès l’apparition des premières dents permet d’échanger sur le brossage et la prévention. Le dentiste adapte ensuite la fréquence des contrôles aux besoins de l’enfant.", "Si votre enfant a mal, présente un gonflement ou a subi un choc, contactez rapidement un dentiste et décrivez les symptômes. En cas de difficulté à respirer ou à avaler, demandez une aide médicale urgente."] },
        { title: "Comment préparer votre enfant ?", paragraphs: ["Expliquez simplement que le dentiste va regarder ses dents et répondre à ses questions. Apportez les informations médicales utiles et les anciennes radiographies si vous en avez.", "La visite dépend de l’âge et de la situation : le praticien examine la bouche, discute des habitudes et explique les options ou une éventuelle orientation avant tout traitement."] },
        { title: "Les habitudes à discuter au rendez-vous", paragraphs: ["Le dentiste peut vous conseiller sur une brosse adaptée, un dentifrice fluoré et l’aide à apporter au brossage selon l’âge. Il peut aussi répondre à vos questions sur les boissons sucrées et les dents de lait."] },
      ],
      faq: [ { question: "Faut-il attendre que l’enfant ait mal ?", answer: "Non. Une visite de prévention permet de poser vos questions avant l’apparition d’une douleur." }, { question: "Quels soins sont possibles pour mon enfant ?", answer: "Le dentiste évalue ses besoins et précise les soins réalisables au cabinet ou la nécessité d’une orientation." } ], relatedLabel: "Découvrir les soins et la prévention", imageAlt: "Modèle de dent et brosse à dents pour enfant, illustration 3D"
    },
    ar: {
      title: "طبيب أسنان للأطفال بالقنيطرة: الاستعداد للزيارة",
      description: "كيف تستعد لأول زيارة لطفلك لدى طبيب الأسنان بالقنيطرة؟ معلومات عن الفحص والوقاية وحجز موعد بعيادة ميموزا سمايل.",
      intro: "تساعد الزيارة الأولى طفلك على التعرف إلى العيادة وطرح أسئلته. يستقبل الدكتور العبيدي الأطفال بحي ميموزا في القنيطرة؛ أخبر فريق العيادة بعمر طفلك وسبب الزيارة عند حجز الموعد.",
      sections: [
        { title: "متى تحدد الزيارة الأولى؟", paragraphs: ["تتيح الزيارة عند ظهور الأسنان الأولى مناقشة تنظيفها والوقاية من التسوس. ويحدد الطبيب مواعيد المتابعة بحسب احتياجات الطفل.", "إذا شعر طفلك بألم أو ظهر تورم أو تعرضت أسنانه لإصابة، فاتصل سريعاً بطبيب الأسنان واشرح الأعراض. وإذا وجد صعوبة في التنفس أو البلع، فاطلب مساعدة طبية عاجلة."] },
        { title: "كيف تهيئ طفلك للموعد؟", paragraphs: ["اشرح له ببساطة أن الطبيب سيفحص أسنانه ويجيب عن أسئلته. أحضر المعلومات الصحية المهمة وصور الأشعة السابقة إن وجدت.", "تختلف الزيارة بحسب العمر والحالة؛ يفحص الطبيب الفم ويناقش عادات العناية ويشرح الخيارات أو الحاجة إلى الإحالة قبل أي علاج."] },
        { title: "ماذا تناقش مع الطبيب؟", paragraphs: ["اسأل عن الفرشاة المناسبة ومعجون الأسنان المحتوي على الفلورايد وطريقة مساعدة طفلك على التنظيف حسب عمره، وعن المشروبات السكرية والعناية بالأسنان اللبنية."] },
      ],
      faq: [{ question: "هل أنتظر حتى يشعر طفلي بالألم؟", answer: "لا. تسمح زيارة الوقاية بطرح أسئلتك قبل ظهور الألم." }, { question: "ما العلاجات الممكنة لطفلي؟", answer: "يقيّم الطبيب احتياجاته ويشرح ما يمكن إجراؤه في العيادة أو إذا كانت الإحالة مناسبة." }], relatedLabel: "تعرّف على العناية والوقاية", imageAlt: "نموذج سن وفرشاة أسنان للأطفال، صورة توضيحية ثلاثية الأبعاد"
    }
  },
  {
    slug: "traitement-carie-devitalisation-kenitra", image: "/assets/guide-carie.webp", relatedHref: "/soins/soins-conservateurs-kenitra",
    source: { label: "NHS — Root canal treatment", href: "https://www.nhs.uk/tests-and-treatments/root-canal-treatment/" },
    fr: {
      title: "Traitement des caries et dévitalisation à Kénitra", description: "Comprenez le soin d’une carie et le traitement des canaux : examen, options, restauration et devis au cabinet Mimosa Smile à Kénitra.",
      intro: "Sensibilité, douleur ou cavité visible : un examen permet de rechercher la cause et de discuter du soin adapté. Au cabinet Mimosa Smile, le Dr Oubaidi explique les options après le bilan.",
      sections: [
        { title: "Comment le dentiste évalue-t-il une carie ?", paragraphs: ["Le dentiste examine la dent et peut demander une radiographie si nécessaire. Une carie peut évoluer sans douleur au début ; son traitement dépend de son étendue et de l’état de la dent."] },
        { title: "Obturation ou traitement des canaux", paragraphs: ["Lorsque cela convient, la partie abîmée peut être restaurée avec une obturation. Si la pulpe à l’intérieur de la dent est atteinte ou infectée, un traitement des canaux peut être proposé pour tenter de conserver la dent.", "Le praticien explique l’anesthésie, les étapes et la restauration nécessaire après le traitement. Selon la situation, une couronne ou une autre restauration peut être discutée."] },
        { title: "Préparer votre consultation et votre devis", paragraphs: ["Précisez depuis quand la douleur ou la sensibilité est apparue et apportez vos anciennes radiographies si vous en avez. Demandez ce que comprend le devis, y compris la restauration et les visites de suivi."] },
      ],
      faq: [{ question: "Une dent douloureuse doit-elle toujours être dévitalisée ?", answer: "Non. La douleur peut avoir plusieurs causes ; seul l’examen permet de discuter du traitement approprié." }, { question: "Le traitement peut-il demander plusieurs visites ?", answer: "Oui, selon la dent et le traitement retenu. Le dentiste explique le calendrier envisagé après examen." }], relatedLabel: "Voir les soins conservateurs", imageAlt: "Modèle de molaire et instrument dentaire, illustration 3D"
    },
    ar: {
      title: "علاج تسوس الأسنان وعلاج العصب بالقنيطرة", description: "تعرّف على فحص التسوس والحشوة وعلاج قنوات الجذر وتقدير التكلفة في عيادة ميموزا سمايل بالقنيطرة.",
      intro: "قد تكون الحساسية أو الألم أو وجود تجويف سبباً لزيارة الطبيب. يساعد الفحص على معرفة السبب ومناقشة العلاج المناسب في عيادة ميموزا سمايل بالقنيطرة.",
      sections: [
        { title: "كيف يفحص الطبيب التسوس؟", paragraphs: ["يفحص الطبيب السن وقد يطلب صورة أشعة عند الحاجة. يمكن أن يتطور التسوس دون ألم في بدايته، ويعتمد العلاج على مدى تأثر السن وحالته."] },
        { title: "الحشوة أو علاج قنوات الجذر", paragraphs: ["قد يُرمَّم الجزء المتضرر بحشوة إذا كانت مناسبة. وإذا تضرر لب السن أو أصيب بعدوى، قد يقترح الطبيب علاج قنوات الجذر للمساعدة على الحفاظ على السن.", "يشرح الطبيب التخدير والخطوات والترميم اللازم بعد العلاج. وقد يناقش معك تاجاً أو ترميماً آخر بحسب الحالة."] },
        { title: "الاستعداد للفحص ومعرفة التكلفة", paragraphs: ["أخبر الطبيب متى بدأ الألم أو الحساسية وأحضر صور الأشعة السابقة إن وجدت. اسأل عما يشمله تقدير التكلفة، بما في ذلك الترميم وزيارات المتابعة."] },
      ],
      faq: [{ question: "هل يحتاج كل سن مؤلم إلى علاج العصب؟", answer: "لا. للألم أسباب مختلفة، ويساعد الفحص على تحديد العلاج المناسب." }, { question: "هل يحتاج العلاج إلى أكثر من زيارة؟", answer: "قد يحتاج إلى عدة زيارات حسب السن والعلاج. يوضح الطبيب المراحل المتوقعة بعد الفحص." }], relatedLabel: "اكتشف علاج الأسنان والوقاية", imageAlt: "نموذج ضرس وأداة لعلاج الأسنان، صورة توضيحية ثلاثية الأبعاد"
    }
  },
  {
    slug: "detartrage-soins-gencives-kenitra", image: "/assets/guide-detartrage.webp", relatedHref: "/soins/soins-conservateurs-kenitra",
    source: { label: "NHS — Gum disease", href: "https://www.nhs.uk/conditions/gum-disease/" },
    fr: {
      title: "Détartrage et soins des gencives à Kénitra", description: "Détartrage à Kénitra : examen des gencives, déroulement du nettoyage et questions à poser sur le devis et le suivi.",
      intro: "Des gencives qui saignent ou du tartre visible méritent un examen. Le dentiste vérifie l’état de vos dents et de vos gencives avant de proposer un soin.",
      sections: [
        { title: "Que retire un détartrage ?", paragraphs: ["Le détartrage élimine les dépôts de tartre et de plaque présents sur les dents. Un polissage peut être proposé selon le bilan. Le nettoyage au cabinet complète le brossage et le nettoyage entre les dents à la maison."] },
        { title: "Saignement et sensibilité : en parler avant le soin", paragraphs: ["Indiquez au dentiste si vous ressentez une sensibilité ou si vos gencives saignent. Il pourra adapter le soin et rechercher la cause. Une maladie des gencives plus avancée peut nécessiter un traitement différent ou une orientation.", "En cas de fièvre ou de douleur intense, demandez rapidement un avis dentaire. Si vous avez du mal à respirer ou à avaler, ou en cas de gonflement important de la bouche, du visage ou du cou, demandez immédiatement une aide médicale urgente."] },
        { title: "Combien coûte le détartrage ?", paragraphs: ["Le coût dépend du bilan, des soins nécessaires et du nombre de séances. Avant votre rendez-vous, vous pouvez demander au cabinet le prix de la consultation et ce qu’elle comprend. Si un détartrage ou d’autres soins sont proposés après l’examen, demandez-en le coût et vérifiez les conditions de remboursement auprès de votre organisme."] },
      ],
      faq: [{ question: "Le détartrage remplace-t-il le brossage ?", answer: "Non. Les soins quotidiens et les contrôles recommandés par le dentiste restent importants." }, { question: "Le nettoyage provoque-t-il une sensibilité ?", answer: "Une sensibilité peut survenir selon l’état des dents et des gencives. Signalez-la pour que le dentiste adapte le soin." }], relatedLabel: "Découvrir les soins et la prévention", imageAlt: "Modèle de dent et instrument de détartrage, illustration 3D"
    },
    ar: {
      title: "إزالة جير الأسنان والعناية باللثة بالقنيطرة", description: "تعرّف على فحص اللثة وإزالة الجير وتنظيف الأسنان وتقدير التكلفة والمتابعة بعيادة ميموزا سمايل بالقنيطرة.",
      intro: "إذا لاحظت نزيف اللثة أو تراكم الجير، فقد يساعد الفحص على معرفة السبب. يفحص الطبيب الأسنان واللثة قبل اقتراح العلاج المناسب.",
      sections: [
        { title: "ماذا تزيل جلسة تنظيف الجير؟", paragraphs: ["تزيل الجلسة ترسبات الجير واللويحة من الأسنان، وقد يقترح الطبيب تلميعها بحسب الفحص. ويكمل التنظيف في العيادة تفريش الأسنان وتنظيف ما بينها في المنزل."] },
        { title: "أخبر الطبيب بالنزيف أو الحساسية", paragraphs: ["أخبر الطبيب إذا شعرت بحساسية أو لاحظت نزيفاً في اللثة ليبحث عن السبب ويكيّف العلاج. وقد تحتاج أمراض اللثة المتقدمة إلى علاج مختلف أو إحالة.", "عند وجود حرارة أو ألم شديد، اطلب فحصاً سريعاً لدى طبيب الأسنان. وإذا وجدت صعوبة في التنفس أو البلع، أو ظهر تورم شديد في الفم أو الوجه أو الرقبة، فاطلب مساعدة طبية عاجلة فوراً."] },
        { title: "كيف تُحدَّد تكلفة إزالة الجير؟", paragraphs: ["تعتمد التكلفة على الفحص والعلاج اللازم وعدد الجلسات. قبل موعدك، يمكنك سؤال العيادة عن ثمن الاستشارة وما تشمله. وإذا اقترح الطبيب إزالة الجير أو علاجات أخرى بعد الفحص، فاسأل عن تكلفتها واستفسر لدى جهة التغطية الصحية عن شروط التعويض."] },
      ],
      faq: [{ question: "هل تغني إزالة الجير عن تفريش الأسنان؟", answer: "لا. تبقى العناية اليومية والمتابعة حسب توصية الطبيب مهمتين." }, { question: "هل يسبب التنظيف حساسية؟", answer: "قد تظهر حساسية بحسب حالة الأسنان واللثة. أخبر الطبيب بها ليكيّف العلاج." }], relatedLabel: "اكتشف علاج الأسنان والوقاية", imageAlt: "نموذج سن وأداة إزالة الجير، صورة توضيحية ثلاثية الأبعاد"
    }
  },
  {
    slug: "blanchiment-dentaire-kenitra", image: "/assets/guide-blanchiment.webp", relatedHref: "/soins/facettes-esthetique-kenitra",
    source: { label: "NHS — Teeth whitening", href: "https://www.nhs.uk/tests-and-treatments/teeth-whitening/" },
    fr: {
      title: "Blanchiment dentaire à Kénitra : bilan et options", description: "Comment se prépare un blanchiment dentaire à Kénitra ? Examen, sensibilité, résultat attendu et devis au cabinet Mimosa Smile.",
      intro: "Vous souhaitez éclaircir vos dents ? Un bilan permet de vérifier la santé de vos dents et de vos gencives et de discuter d’un résultat adapté à votre situation.",
      sections: [
        { title: "Avant le blanchiment : un examen des dents et des gencives", paragraphs: ["Le dentiste recherche notamment les caries, les problèmes de gencive et les causes possibles d’une coloration. Un soin préalable peut être nécessaire avant d’envisager l’éclaircissement.", "Signalez votre sensibilité dentaire, vos traitements en cours et toute question concernant votre état de santé. Si vous êtes enceinte ou allaitez, parlez-en au dentiste : le blanchiment est généralement déconseillé pendant ces périodes. Le praticien vous explique les options et leurs limites."] },
        { title: "Quelle différence avec une facette ou un détartrage ?", paragraphs: ["Le blanchiment éclaircit les dents naturelles ; il ne change pas la couleur des couronnes, facettes ou obturations existantes. Une facette recouvre une partie de la dent ; le détartrage retire les dépôts. Ce sont des soins distincts."] },
        { title: "Résultats, sensibilité et devis", paragraphs: ["Le résultat et sa durée varient selon les dents et les habitudes. Une sensibilité temporaire ou une irritation des gencives peuvent survenir. Demandez au dentiste ce que comprend le devis et les conseils à suivre après le soin."] },
      ],
      faq: [{ question: "Le blanchiment convient-il à tout le monde ?", answer: "Non. Le dentiste examine les dents et les gencives avant de déterminer si le soin est adapté." }, { question: "Le blanchiment éclaircit-il les couronnes ?", answer: "Non. Il agit sur les dents naturelles ; la couleur des couronnes et des autres restaurations ne change pas." }], relatedLabel: "Comparer blanchiment et facettes", imageAlt: "Modèle de dent et gouttière transparente, illustration 3D"
    },
    ar: {
      title: "تبييض الأسنان بالقنيطرة: الفحص والخيارات", description: "تعرّف على الفحص قبل تبييض الأسنان بالقنيطرة والنتائج المتوقعة والحساسية وتقدير التكلفة في عيادة ميموزا سمايل.",
      intro: "إذا رغبت في تفتيح لون أسنانك، يساعد الفحص على التأكد من صحة الأسنان واللثة ومناقشة النتيجة الممكنة لحالتك.",
      sections: [
        { title: "فحص الأسنان واللثة قبل التبييض", paragraphs: ["يفحص الطبيب الأسنان واللثة ويبحث عن أسباب تغير اللون والتسوس أو مشكلات اللثة. وقد يلزم علاج مسبق قبل التفكير في التبييض.", "أخبر الطبيب إذا كنت تعاني حساسية الأسنان أو تتلقى علاجاً، واسأله عن الخيارات وحدود النتائج المتوقعة. وإذا كنتِ حاملاً أو مرضعاً، فأخبري الطبيب؛ لا يُنصح بالتبييض عادةً خلال هاتين الفترتين."] },
        { title: "ما الفرق بين التبييض والقشور وإزالة الجير؟", paragraphs: ["يفتح التبييض لون الأسنان الطبيعية، لكنه لا يغيّر لون التيجان أو القشور أو الحشوات الموجودة. أما القشرة فتغطي جزءاً من السن، وتزيل جلسة تنظيف الجير الترسبات؛ ولكل إجراء هدف مختلف."] },
        { title: "النتيجة والحساسية وتقدير التكلفة", paragraphs: ["تختلف النتيجة ومدة بقائها حسب الأسنان والعادات اليومية. قد تحدث حساسية مؤقتة أو تهيّج في اللثة. اسأل الطبيب عما يشمله تقدير التكلفة وكيف تعتني بأسنانك بعد العلاج."] },
      ],
      faq: [{ question: "هل التبييض مناسب للجميع؟", answer: "لا. يفحص الطبيب الأسنان واللثة أولاً لتحديد ما إذا كان مناسباً لحالتك." }, { question: "هل يفتح التبييض لون التيجان؟", answer: "لا. يعمل التبييض على الأسنان الطبيعية ولا يغيّر لون التيجان أو الترميمات الأخرى." }], relatedLabel: "قارن بين التبييض والقشور", imageAlt: "نموذج سن وقالب شفاف، صورة توضيحية ثلاثية الأبعاد"
    }
  },
  {
    slug: "comprendre-devis-remboursement-soins-dentaires", image: "/assets/guide-devis.webp", relatedHref: "/tarifs-mutuelles",
    fr: {
      title: "Devis et remboursement des soins dentaires au Maroc", description: "Comprendre un devis dentaire au Maroc : consultation, imagerie, étapes du traitement et questions à poser à votre organisme de couverture.",
      intro: "Avant de commencer un traitement, un devis vous aide à comprendre les soins proposés et leurs coûts. Le montant dépend de votre bilan et des actes nécessaires.",
      sections: [
        { title: "Que vérifier sur le devis dentaire ?", paragraphs: ["Demandez si le prix de la consultation, les radiographies éventuellement nécessaires et les soins préparatoires sont compris. Pour un implant, renseignez-vous sur la pose, le pilier et la couronne ; pour une prothèse, sur le matériau et le nombre d’éléments.", "Vérifiez également les éventuels provisoires, les rendez-vous de suivi et les modalités de paiement proposées par le cabinet."] },
        { title: "Comment vérifier votre remboursement ?", paragraphs: ["Les conditions varient selon l’organisme, le contrat et le soin. Transmettez le devis à votre caisse ou à votre assurance avant le traitement et demandez les documents nécessaires au cabinet.", "Ne supposez pas qu’un acte est couvert ou remboursé à un taux donné sans confirmation écrite de votre organisme."] },
        { title: "Poser vos questions au cabinet à Kénitra", paragraphs: ["Après l’examen, le Dr Oubaidi peut expliquer les options et le devis correspondant au traitement envisagé. Appelez le cabinet pour connaître le tarif de la consultation et préparer votre dossier."] },
      ],
      faq: [{ question: "Le devis garantit-il un remboursement ?", answer: "Non. Seul votre organisme peut vous renseigner sur les conditions applicables à votre dossier." }, { question: "Puis-je demander les détails du devis ?", answer: "Oui. Demandez au cabinet de préciser les actes, les étapes et les éléments compris avant de décider." }], relatedLabel: "Consulter la page tarifs et couverture", imageAlt: "Document de devis sans texte, stylo et modèle de dent, illustration 3D"
    },
    ar: {
      title: "فهم عرض سعر علاج الأسنان والتعويض في المغرب", description: "ما الذي يشمله عرض سعر علاج الأسنان؟ تعرّف على الأسئلة المتعلقة بالفحص والمراحل والوثائق والتعويض بالمغرب.",
      intro: "يساعدك عرض السعر قبل بدء العلاج على فهم الإجراءات المقترحة وتكلفتها. وتختلف التكلفة بحسب نتيجة الفحص وما تحتاجه حالتك.",
      sections: [
        { title: "ما الذي تتحقق منه في عرض السعر؟", paragraphs: ["اسأل عما إذا كان السعر يشمل الاستشارة والأشعة عند الحاجة والعلاجات التحضيرية. في حالة الزراعة، استفسر عن الزرعة والدعامة والتاج؛ وفي حالة التركيبة، عن المادة وعدد القطع.", "تحقق أيضاً من التركيبة المؤقتة المحتملة ومواعيد المتابعة وطرق الأداء المتاحة لدى العيادة."] },
        { title: "كيف تستفسر عن التعويض؟", paragraphs: ["تختلف الشروط بحسب جهة التغطية والعقد ونوع العلاج. قدّم عرض السعر إلى صندوقك أو شركة التأمين قبل العلاج، واطلب من العيادة الوثائق اللازمة لملفك.", "تحقق من التغطية ونسبة التعويض لدى الجهة المعنية، ولا تفترض أن أي علاج مشمول قبل تأكيدها."] },
        { title: "مناقشة التكلفة في العيادة بالقنيطرة", paragraphs: ["بعد الفحص، يشرح الدكتور العبيدي الخيارات وتقدير تكلفة العلاج المقترح. اتصل بالعيادة للاستفسار عن سعر الاستشارة والوثائق التي تحتاجها."] },
      ],
      faq: [{ question: "هل يضمن عرض السعر الحصول على التعويض؟", answer: "لا. تحدد جهة التغطية الشروط المطبقة على ملفك." }, { question: "هل يمكن طلب تفاصيل عرض السعر؟", answer: "نعم. اطلب من العيادة توضيح الإجراءات والمراحل وما يشمله العرض قبل اتخاذ القرار." }], relatedLabel: "اطّلع على الأسعار والتغطية الصحية", imageAlt: "ورقة تقدير تكلفة بلا كتابة وقلم ونموذج سن، صورة توضيحية ثلاثية الأبعاد"
    }
  },
  {
    slug: "extraction-dentaire-dent-sagesse-kenitra", image: "/assets/guide-extraction.webp", relatedHref: "/blog/dents-de-sagesse-kenitra",
    source: { label: "NHS — Wisdom tooth removal", href: "https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/" },
    fr: {
      title: "Extraction dentaire et dent de sagesse à Kénitra", description: "Quand une extraction peut-elle être envisagée ? Examen, alternatives, orientation et questions avant une extraction dentaire à Kénitra.",
      intro: "Une dent douloureuse ou une dent de sagesse gênante ne doit pas être extraite automatiquement. L’examen aide à identifier la cause, à discuter des solutions et à décider de la suite.",
      sections: [
        { title: "Quand discuter d’une extraction ?", paragraphs: ["Selon l’état de la dent, le dentiste peut envisager un soin pour la conserver ou discuter d’une extraction. Pour une dent de sagesse, les symptômes, l’état des dents voisines et une radiographie si nécessaire aident à prendre la décision.", "Une dent de sagesse qui ne pose pas de problème peut parfois être surveillée. Chaque situation demande un examen."] },
        { title: "Examen, orientation et devis", paragraphs: ["Informez le dentiste de vos maladies, allergies, médicaments et anciennes radiographies. Il vous explique les options, les risques et les suites possibles, puis précise si l’intervention peut être réalisée au cabinet ou nécessite une orientation.", "Demandez si le devis comprend l’examen, l’imagerie éventuelle, l’intervention et le suivi."] },
        { title: "Douleur ou gonflement : quand consulter ?", paragraphs: ["Contactez rapidement un dentiste si la douleur persiste, si la gencive gonfle ou si vous avez de la fièvre. En cas de difficulté à respirer ou à avaler, de gonflement important ou de saignement abondant qui ne s’arrête pas, demandez une aide médicale urgente."] },
      ],
      faq: [{ question: "Faut-il toujours enlever une dent de sagesse ?", answer: "Non. Une dent qui ne pose pas de problème peut parfois être surveillée après examen." }, { question: "L’extraction sera-t-elle forcément réalisée au cabinet ?", answer: "Pas nécessairement. Le dentiste précise après le bilan si une orientation est indiquée." }], relatedLabel: "Lire le guide sur la dent de sagesse", imageAlt: "Modèle anatomique de dent de sagesse, illustration 3D"
    },
    ar: {
      title: "خلع الأسنان وضرس العقل بالقنيطرة", description: "متى يُناقش خلع السن أو ضرس العقل؟ تعرّف على الفحص والبدائل والإحالة وتقدير التكلفة بالقنيطرة.",
      intro: "لا يعني ألم السن أو ضرس العقل ضرورة الخلع دائماً. يساعد الفحص على معرفة السبب ومناقشة الخيارات وتحديد الخطوة المناسبة.",
      sections: [
        { title: "متى يمكن مناقشة الخلع؟", paragraphs: ["بحسب حالة السن، قد يناقش الطبيب علاجاً للحفاظ عليه أو يقترح الخلع. وبالنسبة لضرس العقل، تساعد الأعراض وحالة الأسنان المجاورة وصورة الأشعة عند الحاجة على اتخاذ القرار.", "يمكن أحياناً مراقبة ضرس العقل إذا لم يسبب مشكلة. ويتطلب القرار فحص كل حالة على حدة."] },
        { title: "الفحص والإحالة وتقدير التكلفة", paragraphs: ["أخبر الطبيب بأمراضك وحساسياتك وأدويتك، وأحضر صور الأشعة السابقة إن وجدت. يشرح لك الخيارات والمخاطر وما قد يحدث بعد العلاج، ويحدد إن كان الإجراء ممكناً في العيادة أو يتطلب الإحالة.", "اسأل عما إذا كان تقدير التكلفة يشمل الفحص والأشعة عند الحاجة والإجراء والمتابعة."] },
        { title: "متى تطلب المساعدة عند الألم أو التورم؟", paragraphs: ["اتصل بطبيب الأسنان سريعاً إذا استمر الألم أو تورمت اللثة أو ظهرت حرارة. وإذا وجدت صعوبة في التنفس أو البلع، أو حدث تورم شديد أو نزيف غزير لا يتوقف، فاطلب مساعدة طبية عاجلة."] },
      ],
      faq: [{ question: "هل يجب خلع ضرس العقل دائماً؟", answer: "لا. قد تكفي مراقبته بعد الفحص إذا لم يسبب مشكلة." }, { question: "هل يُجرى الخلع دائماً في العيادة؟", answer: "ليس بالضرورة. يحدد الطبيب بعد الفحص ما إذا كانت الإحالة مناسبة." }], relatedLabel: "اقرأ دليل ألم ضرس العقل", imageAlt: "نموذج تشريحي لضرس العقل، صورة توضيحية ثلاثية الأبعاد"
    }
  },
];

export function getSeoGuide(slug: string) {
  return SEO_GUIDES.find((guide) => guide.slug === slug);
}

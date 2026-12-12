# Suivi SEO — 12 décembre 2026

## Données effectivement consultées

Propriété GSC : `sc-domain:mimosasmile.ma`, recherche Web, filtre six mois. Le graphique ne couvre que le 22 novembre au 10 décembre 2026 : 10 clics, environ 4 880 impressions, CTR 0,2 %, position moyenne 60,3. Ces données ne constituent pas six mois d'historique et ne prouvent pas un défaut des descriptions.

| Élément GSC | Impressions | Clics | Position moyenne |
| --- | ---: | ---: | ---: |
| Page `/soins/implantologie-3d-kenitra` | 839 | 0 | 68,9 |
| Requête `implant dentaire kenitra` | 334 | 0 | 59,3 |
| Requête `couronne dentaire kenitra` | 292 | 0 | 70,5 |
| Requête `bridge dentaire kenitra` | 182 | 0 | 78,3 |
| Requête `détartrage kenitra` | 153 | 0 | 45,1 |

GSC ne permet pas ici de segmenter les visiteurs par ville. Les noms de Kénitra dans les requêtes ne localisent pas les internautes.

## Dents de sagesse

Le rapport d'exclusion consulté affiche `/blog/dents-de-sagesse-kenitra` comme « Explorée, actuellement non indexée », dernière exploration indiquée : 8 décembre 2026. Ne pas inférer la cause à partir de ce statut.

La page publiée a été ouverte dans le navigateur. Canonique : `https://mimosasmile.ma/blog/dents-de-sagesse-kenitra`. Robots : `index, follow`. Les paragraphes du corps sont présents dans le rendu et correspondent à ceux de `src/data/articles.ts`. Le deuxième titre publié est « Qu’est-ce qui peut justifier une extraction ? », contre « Quand envisager l’extraction d’une dent de sagesse ? » dans le dépôt au début de cette intervention. Aucune nouvelle affirmation médicale ni réécriture du corps n'a été ajoutée. Le lien Urgence → article est ajouté dans les deux langues. L'indexation après déploiement restera à contrôler.

## Origine des contenus réutilisés

- Couronne : définitions et indications déjà dans `src/data/articles.ts`, article `couronne-zircone-ou-inlay-ceramique`, et `src/data/soins.ts`, page Prothèses. Les questions sur la conservation de la dent, le matériau, les soins préalables et l'entretien existaient déjà dans cet article.
- Bridge : appuis, bilan et éventuelle orientation déjà dans `src/data/soins.ts`, page Prothèses ; questions sur l'entretien et les soins préalables déjà dans l'étape « Comparaison des options ». Nombre d'éléments, matériau, provisoire et suivi déjà dans la même page. Les deux sections réorganisent ces éléments ; aucune technique de préparation, de pose ou d'entretien spécifique n'est ajoutée.
- Gencives : possibilité d'un détartrage ou de soins parodontaux plus approfondis déjà dans `src/data/articles.ts`, article `saignements-gencives-quand-consulter`. La page de soins comportait déjà une réponse sur la sensibilité, le suivi selon l'état des dents et un lien vers les modalités du devis. Pas de nouveau protocole ni de prix.
- Traductions arabes adaptées à ces mêmes informations, sans enrichissement clinique supplémentaire.
- Le libellé du fil d'Ariane correspond désormais à sa destination Tarifs et mutuelles, également en arabe. Pas de nouvelle route.
- Accueil : remplacement de l'affirmation de recommandation par le quartier et la ville. Aucun diplôme, titre de spécialiste ou autre qualification n'est ajouté ; le projet ne fournit pas de justificatif complémentaire identifié.

## Questions à valider par le Dr Oubaidi avant toute publication complémentaire

Ces questions ne sont pas intégrées au contenu public et ne constituent pas des recommandations cliniques.

Mise à jour du 12 décembre 2026 : l’utilisateur a autorisé un brouillon d’information générale sur les suites, l’hygiène, le suivi et les signes d’alerte, fondé sur les sources ci-dessous et intégré aux pages Implants FR/AR. Cette autorisation ne vaut pas validation clinique par le Dr Oubaidi. Les questions suivantes restent pertinentes pour personnaliser les consignes officielles du cabinet.

### Implants

1. Quelles suites peuvent être décrites au patient, avec quelles variations et limites ?
2. Quelles consignes après l'intervention sont effectivement remises par le cabinet ? Quelles situations doivent conduire à appeler, et par quel canal ?
3. Quelles consignes d'entretien d'un implant et de sa couronne sont approuvées ?
4. Comment les contrôles sont-ils organisés et quels éléments sont compris dans le suivi ?
5. Quelles situations empêchent, reportent ou limitent un traitement implantaire ? Quelles alternatives peut-on présenter ?
6. Quels actes sont réellement réalisés au cabinet et lesquels nécessitent une orientation ? Le bilan, la greffe éventuelle et les étapes du devis sont déjà expliqués : compléter uniquement les informations manquantes confirmées.

### Prothèses

Confirmer le déroulement réel d'une couronne et d'un bridge, le nombre de rendez-vous lorsqu'il peut être indiqué, la réalisation au cabinet ou l'orientation, les consignes d'entretien et les contrôles. Les sections publiques se limitent aux informations existantes et aux questions à poser au bilan.

### Détartrage

Confirmer une explication précise de la différence avec les soins parodontaux approfondis et les consignes d'entretien correspondantes. Aucun détail nouveau sur un traitement sous-gingival ou un protocole n'est publié. Les prix restent à fournir par le cabinet si une grille doit être affichée.

### Qualifications

Pour enrichir la présentation : fournir les diplômes, établissements, dates et éventuelles qualifications reconnues avec leurs justificatifs. Ne pas déduire une spécialité des actes proposés.

## Mesure mobile

Ubersuggest `pagespeed_audit`, demande `MOBILE` pour le domaine `mimosasmile.ma` : LCP 3,2 s, FCP 1,5 s, TBT 8 ms, Speed Index 2,4 s, CLS 0. L'outil ne donne pas ici de date de mesure, d'URL finale ni de données terrain ; cela ne documente pas individuellement les pages de soins. Il signale des redirections (gain estimé 601 ms), du CSS inutilisé (15 Ko), du JS inutilisé (52 Ko) et du CSS non minifié (4 Ko), sans opportunité image remontée.

L'API publique PageSpeed mobile a répondu HTTP 429 (quota journalier dépassé) pour les URL Implants et Dents de sagesse. Des mesures Lighthouse ciblées ont ensuite abouti. La configuration `images.unoptimized` reste inchangée. Les mesures de laboratoire ne constituent ni des données GSC ni une garantie de classement.

### Lighthouse mobile sur les pages publiées, avant les modifications d'images

Mesures ponctuelles du 12 décembre 2026, Chrome headless, stratégie mobile par défaut de Lighthouse. Elles ne constituent pas des mesures après déploiement, ni un historique de performances.

| URL de soin | LCP | FCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: |
| `/soins/implantologie-3d-kenitra` | 1,4 s | 1,4 s | 240 ms | 0 |
| `/soins/protheses-dentaires-kenitra` | 2,1 s | 2,1 s | 80 ms | 0 |
| `/soins/soins-conservateurs-kenitra` | 1,4 s | 1,4 s | 40 ms | 0 |

Rapports bruts conservés dans le répertoire temporaire Windows : `mimosa-implants-mobile.json`, `mimosa-protheses-mobile.json`, `mimosa-detartrage-mobile.json`. L'audit Implants relève un gain potentiel total de 106 Kio sur les images, dont environ 95 Kio pour les trois images du bandeau ciblées. Les audits Prothèses et Détartrage signalent aussi des images surdimensionnées ; toutes leurs images ne sont pas converties dans cette intervention. Le rapport Ubersuggest du domaine et ces mesures ciblées ont des périmètres et conditions différents ; leurs LCP ne sont pas directement comparables.

Correction ciblée : six variantes WebP (400 et 800 px) pour `mimosa-spec-implants`, `mimosa-implants-guide-3d` et `mimosa-implants-conebeam-3d`, avec `srcSet`, `sizes` et dimensions explicites dans `HeroSplit`. Les fichiers JPEG restent disponibles pour les grands affichages. Le groupe des trois JPEG pèse 102 644 octets ; les trois variantes 400 px, 8 806 octets ; les trois variantes 800 px, 23 726 octets. Cela mesure les tailles de fichiers, pas une amélioration du LCP en production.

## Vérifications finales

- `npm run build` réussi, contrôle TypeScript et génération statique compris.
- Les 32 URL du sitemap servies localement répondent en HTTP 200, ont un seul H1 et la canonique attendue. L'absence ou la présence du slash final à la racine est normalisée pour cette comparaison.
- Liens Urgence → article vérifiés en FR et AR ; sections couronne/bridge et repères factuels d'accueil vérifiés en HTML.
- Rendu mobile vérifié à 390 × 844 : les trois nouvelles variantes 400 px sont sélectionnées et chargées sur Implants, sans débordement horizontal. Sections Prothèses arabes présentes, langue `ar-MA`, direction RTL, sans débordement horizontal. Le réglage temporaire de largeur du navigateur a été réinitialisé.
- `git diff --check` effectué ; aucune modification du site en production ni des réglages GSC.
- Lors de la première intervention, les compléments Implants étaient laissés hors du site. La section suivante décrit l'ajout ultérieur d'informations générales sourcées, autorisé par l'utilisateur ; aucune nouvelle qualification ni aucun protocole propre au cabinet n'est ajouté.

## Complément Implants FR/AR : traçabilité du brouillon général

Les quatre sections sont placées après la présentation des étapes et du devis. Le texte indique leur portée générale et la priorité des instructions du chirurgien. Il ne donne aucun dosage, protocole médicamenteux, délai postopératoire précis ni diagnostic. Il n'est pas présenté comme validé par le praticien. L'ajout au code n'entraîne pas de publication à lui seul.

| Section / conseil | Source vérifiée le 12 décembre 2026 | Portée retenue |
| --- | --- | --- |
| Suites possibles et contrôle de la cicatrisation, retrait des fils si nécessaire | [Guy’s and St Thomas’ NHS, After having a dental implant](https://www.guysandstthomas.nhs.uk/health-information/dental-implants/after-having-dental-implant) | Gêne, gonflement, ecchymoses, saignement léger ; rendez-vous de suivi. Fiche revue en décembre 2024, prochaine révision annoncée en décembre 2027. Pas de calendrier repris pour le cabinet. |
| Nettoyage pendant la cicatrisation ; fièvre, douleur non soulagée, saignement persistant et gonflement important | [Veterans Health Library, Dental Implants: After Surgery](https://veteranshealthlibrary.va.gov/TestsTreatments/DentalHealth/3,89709) | Nettoyage à préciser avec le chirurgien ; recours rapide ou urgent selon les signes. Revue annuelle affichée : 2/1/2025. Pas de dosage ni de consigne de bain de bouche repris. |
| Hygiène quotidienne, maintenance professionnelle, fréquence des contrôles, pus et mobilité | [Association of Dental Implantology, Aftercare](https://www.adi.org.uk/patient-information/aftercare/) | Entretien général et consultation en cas de signes préoccupants ; aucune date de révision affichée sur la page consultée. Pas de promesse de durée de vie ni de fréquence universelle des visites. |
| Difficulté à respirer ou à avaler | [NHS, Dental abscess](https://www.nhs.uk/conditions/dental-abscess/) | Recours immédiat aux secours ou aux urgences ; aucune déduction de diagnostic d'abcès chez le lecteur. Fiche revue le 18 mars 2026, prochaine révision annoncée le 18 mars 2029. Aucun numéro britannique transposé au Maroc. |

À la demande ultérieure de l’utilisateur, les références ne sont plus affichées sur les pages Implants FR/AR ; leur traçabilité est conservée dans ce document interne. L'arabe reprend le même niveau d'urgence et les mêmes limites que le français. Les autres sources consultées (CUH et EFP) ne sont pas nécessaires pour étayer les conseils retenus.

### Validation requise avant de transformer le brouillon en consignes officielles du cabinet

- Modalités exactes de nettoyage de la plaie et reprise du brossage ; éventuelle indication d'un rinçage et ses modalités.
- Organisation des contrôles postopératoires, retrait des fils et maintenance à long terme, actes inclus et interlocuteurs.
- Contact et orientation effectivement proposés après l'intervention, notamment hors horaires d'ouverture.
- Relecture clinique de la formulation des suites et des signes d'alerte dans les deux langues.

Les médicaments, restrictions alimentaires ou d'activité, délais de guérison, contre-indications et limites individuelles restent à préciser par le chirurgien. Les différentes fiches hospitalières ne donnent pas toutes les mêmes modalités pratiques : aucun protocole uniforme n'a été déduit de ces différences.

Vérifications du complément : build de production et TypeScript réussis. Dans le HTML généré des deux pages Implants : quatre nouvelles sections présentes sans titres en double, un seul H1 et canonique attendue ; langues `fr-MA` / `ar-MA`, sens LTR / RTL. Après retrait des références visibles, compilation relancée et absence du bloc de sources vérifiée dans le HTML FR/AR ; le rappel de portée générale et de priorité du chirurgien est conservé. `git diff --check` sans erreur. Ce contrôle technique ne vaut pas validation médicale. Aucun déploiement de ce complément effectué pendant cette intervention.

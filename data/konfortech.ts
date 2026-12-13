export interface KonfortechDomain {
  code: string;
  title: string;
  summary: string;
  details: string;
  imageUrl?: string;
}

export interface KonfortechStep {
  step: string;
  title: string;
  description: string;
}

export const KONFORTECH_INFO = {
  name: "KONFORTECH BÉNIN",
  signature: "Concepteur de Solutions Techniques | Web & Climatisation",
  founded: "Août 2026",
  location: "Abomey, département du Zou — Bénin",
  officialUrl: "https://konfortechbenin.online/",
  email: "sidoineah964@gmail.com",
  phone: "+229 01 95 49 83 59",
  whatsapp: "https://wa.me/2290195498359",
  presentation:
    "KONFORTECH BÉNIN est une structure technique béninoise basée à Abomey qui réunit l'ingénierie du froid, de la climatisation, de l'énergie et des installations techniques avec la conception de solutions numériques modernes.",
  mission:
    "Mettre la rigueur technique et les outils numériques au service du confort thermique, de la fiabilité des installations et de la performance opérationnelle des particuliers et des entreprises.",
  vision:
    "Bâtir une référence technique polyvalente au Bénin, capable d'intervenir aussi bien sur les infrastructures physiques (froid, climatisation, énergie, électricité, plomberie) que sur leur prolongement digital.",
  philosophy:
    "Analyser avant d'agir, concevoir des solutions durables adaptées aux réalités locales, et assurer un suivi technique transparent à chaque étape.",
  aboutParagraphs: [
    "Fondée en août 2026 par Sidoine Ahizigbe, KONFORTECH BÉNIN est née d'une observation concrète sur le terrain : les besoins en confort thermique, en maintenance technique et en visibilité numérique sont indissociables pour les entreprises et les particuliers d'aujourd'hui.",
    "L'entreprise se positionne comme un interlocuteur technique unique, capable d'étudier un besoin, de dimensionner une installation et d'accompagner sa maintenance dans la durée, tout en développant des plateformes web fiables et claires.",
  ],
} as const;

export const KONFORTECH_DOMAINS: KonfortechDomain[] = [
  {
    code: "01",
    title: "Développement web et solutions numériques",
    summary: "Sites vitrines, plateformes métiers et interfaces web sur mesure.",
    details:
      "Conception et déploiement de sites professionnels, d'outils de gestion et de plateformes numériques pensés pour la rapidité, la lisibilité et l'usage mobile.",
    imageUrl: "/images/github-konfortechbenin.png",
  },
  {
    code: "02",
    title: "Froid et climatisation",
    summary: "Installation, entretien et dépannage de systèmes résidentiels et tertiaires.",
    details:
      "Pose et mise en service de climatiseurs (split, cassette, armoire), diagnostic de pannes, entretien préventif et optimisation énergétique.",
    imageUrl: "/images/konfortech.png",
  },
  {
    code: "03",
    title: "Froid industriel",
    summary: "Chambres froides, vitrines réfrigérées et équipements de conservation.",
    details:
      "Étude, installation et suivi technique des équipements de froid commercial et industriel pour sécuriser la chaîne du froid.",
    imageUrl: "/images/coldtrack.png",
  },
  {
    code: "04",
    title: "Maintenance industrielle",
    summary: "Suivi préventif, diagnostic rigoureux et interventions correctives.",
    details:
      "Contrôle périodique des installations techniques afin de limiter les arrêts imprévus, prolonger la durée de vie des équipements et garantir la sécurité.",
  },
  {
    code: "05",
    title: "Énergie solaire",
    summary: "Solutions solaires et froid hybride adaptés aux réalités énergétiques locales.",
    details:
      "Dimensionnement et intégration de solutions solaires pour renforcer l'autonomie énergétique des installations résidentielles et professionnelles.",
  },
  {
    code: "06",
    title: "Électricité",
    summary: "Installations électriques, câblage technique et mise en sécurité.",
    details:
      "Intervention sur les circuits d'alimentation dédiés aux équipements techniques, tableaux de protection et dépannage électrique.",
  },
  {
    code: "07",
    title: "Plomberie",
    summary: "Réseaux d'eau, raccordements techniques et maintenance sanitaire.",
    details:
      "Installation, raccordement et entretien des circuits hydrauliques et sanitaires pour les locaux professionnels et habitations.",
  },
];

export const KONFORTECH_APPROACH: KonfortechStep[] = [
  {
    step: "01",
    title: "Analyse des besoins",
    description:
      "Écoute précise du contexte, relevé technique sur site ou cadrage fonctionnel pour identifier les contraintes réelles.",
  },
  {
    step: "02",
    title: "Étude des solutions",
    description:
      "Dimensionnement adapté, choix des équipements ou de l'architecture numérique, et proposition claire avant toute exécution.",
  },
  {
    step: "03",
    title: "Réalisation des prestations",
    description:
      "Mise en œuvre méthodique dans le respect des règles de l'art, des délais annoncés et des exigences de sécurité.",
  },
  {
    step: "04",
    title: "Maintenance",
    description:
      "Contrôles préventifs et interventions curatives pour préserver la performance et la fiabilité des installations.",
  },
  {
    step: "05",
    title: "Accompagnement technique",
    description:
      "Conseil continu, prise en main des outils déployés et disponibilité pour faire évoluer vos installations.",
  },
];

export const KONFORTECH_TEAM_CAPABILITIES = [
  {
    axis: "Génie frigorifique & climatique",
    description:
      "Compétences en froid domestique, commercial et industriel, fluides frigorigènes naturels et diagnostic thermique.",
  },
  {
    axis: "Ingénierie web & numérique",
    description:
      "Conception d'interfaces modernes, intégration web, structuration de plateformes et suivi de projets digitaux.",
  },
  {
    axis: "Énergie, électricité & maintenance",
    description:
      "Approche transversale des installations techniques, de l'alimentation électrique à l'énergie solaire et la plomberie.",
  },
] as const;

export const KONFORTECH_PORTFOLIO = [
  {
    title: "KONFORTECH BÉNIN — Identité & vitrine officielle",
    category: "Web & Identité",
    description:
      "Présentation institutionnelle et plateforme officielle de l'entreprise accessible sur konfortechbenin.online.",
    imageUrl: "/images/konfortech.png",
    url: "https://konfortechbenin.online/",
  },
  {
    title: "ColdTrack — Prototype de supervision frigorifique",
    category: "IoT & Froid",
    description:
      "Expérimentation de suivi thermique par capteurs et alertes pour anticiper les dérives d'installations frigorifiques.",
    imageUrl: "/images/coldtrack.png",
    url: "/projets/coldtrack",
  },
  {
    title: "ClimConnect — Concept de mise en relation technique",
    category: "Service & Mobile",
    description:
      "Interface pensée pour structurer la mise en relation entre clients et techniciens qualifiés du froid.",
    imageUrl: "/images/climconnect.png",
    url: "/projets/climconnect",
  },
  {
    title: "Dépôt technique — Konfortech Bénin",
    category: "Développement Web",
    description:
      "Code source et travaux d'ingénierie web publiés sur GitHub autour de l'écosystème KONFORTECH BÉNIN.",
    imageUrl: "/images/github-konfortechbenin.png",
    url: "https://github.com/Sidoine18/konfortechb-nin",
  },
] as const;
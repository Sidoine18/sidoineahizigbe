export interface NewsArticle {
  slug: string;
  tag: string;
  date: string;
  readTime: string;
  title: string;
  subtitle: string;
  excerpt: string;
  imageUrl: string | null;
  imageCaption?: string;
  featured?: boolean;
  body: string[];
  relatedProjectSlug?: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "lancement-konfortech-benin-ingenierie-froid-et-digital",
    tag: "ENTREPRENEURIAT",
    date: "Août 2026",
    readTime: "3 min",
    title: "KONFORTECH BÉNIN : relier le froid, la climatisation et le numérique depuis Abomey",
    subtitle:
      "Créée en août 2026 par Sidoine Ahizigbe, la structure hybride associe ingénierie frigorifique et plateformes web sur mesure.",
    excerpt:
      "Après avoir co-fondé Bénin Boost Digital Service, Sidoine Ahizigbe lance KONFORTECH BÉNIN pour répondre aux besoins techniques et digitaux des particuliers et entreprises.",
    imageUrl: "/images/konfortech.png",
    imageCaption: "Identité visuelle et positionnement de KONFORTECH BÉNIN.",
    featured: true,
    relatedProjectSlug: "konfortech-benin",
    body: [
      "Basée à Abomey dans le département du Zou, KONFORTECH BÉNIN naît d'un constat concret observé sur le terrain : les installations de froid et de climatisation et les outils numériques avancent trop souvent dans deux mondes séparés.",
      "En fondant KONFORTECH BÉNIN en août 2026, Sidoine Ahizigbe réunit sa formation en Froid & Climatisation à l'UNSTIM (École Nationale Supérieure de Génie Énergétique et Procédés) et sa pratique du développement web et des expérimentations IoT.",
      "L'objectif est clair : proposer des installations frigorifiques et climatiques fiables, une maintenance rigoureuse, et des plateformes numériques qui rendent chaque service plus lisible et mesurable pour les particuliers comme pour les entreprises.",
    ],
  },
  {
    slug: "certification-cool-training-giz-proklima-fluides-naturels",
    tag: "FORMATION & CLIMAT",
    date: "Octobre 2026",
    readTime: "2 min",
    title: "Cool Training GIZ Proklima : maîtriser les fluides frigorigènes naturels R290, R744 et R717",
    subtitle:
      "Certification obtenue auprès de GIZ Proklima et de la Bundesfachschule Kälte-Klima-Technik sur les bases de la réfrigération durable.",
    excerpt:
      "En octobre 2026, Sidoine Ahizigbe valide la formation Cool Training dédiée aux fluides naturels, en cohérence avec ses explorations académiques autour de MoleculeX.",
    imageUrl: "/images/hero.jpg",
    imageCaption: "Sidoine Ahizigbe, étudiant en fin de licence Froid & Climatisation à l'UNSTIM.",
    relatedProjectSlug: "moleculex",
    body: [
      "La transition énergétique dans le secteur du froid passe par une connaissance rigoureuse des fluides frigorigènes naturels tels que le R290, le R744 et le R717.",
      "En octobre 2026, Sidoine Ahizigbe complète le programme Cool Training dispensé par GIZ Proklima et la Bundesfachschule Kälte-Klima-Technik.",
      "Cette certification vient directement nourrir sa formation en licence à l'UNSTIM (2024–2027) ainsi que son projet exploratoire académique MoleculeX, dédié à l'étude de l'impact environnemental des fluides frigorigènes.",
    ],
  },
  {
    slug: "aerzua-academy-et-campusevent-plateformes-en-ligne",
    tag: "PLATEFORMES EN LIGNE",
    date: "2026",
    readTime: "3 min",
    title: "AERZUA Academy et CampusEvent : deux plateformes numériques au service de la vie étudiante",
    subtitle:
      "Du développement web à la gestion de projet, deux réalisations déjà accessibles en ligne pour les étudiants et organisateurs.",
    excerpt:
      "Développeur sur AERZUA Academy et chef de projet sur CampusEvent, Sidoine Ahizigbe met le numérique au service de l'entraide académique et de la coordination d'événements.",
    imageUrl: "/images/aerzua-academy.png",
    imageCaption: "Interface en ligne de la plateforme AERZUA Academy.",
    relatedProjectSlug: "aerzua-academy",
    body: [
      "Construire des outils utiles pour sa propre communauté : c'est l'esprit qui guide AERZUA Academy et CampusEvent, deux plateformes web mises en ligne en 2026.",
      "Avec AERZUA Academy, les étudiants disposent d'un espace numérique centralisant cours, ressources académiques, entraide et suivi de progression.",
      "En parallèle, CampusEvent illustre un rôle de chef de projet mené du cadrage jusqu'à la coordination de la réalisation d'une plateforme de gestion d'événements.",
    ],
  },
  {
    slug: "coldtrack-et-skyharvest-prototypes-iot-et-climat",
    tag: "PROTOTYPES & R&D",
    date: "2026",
    readTime: "2 min",
    title: "ColdTrack et SkyHarvest : prototyper la supervision IoT et la donnée climatique",
    subtitle:
      "Deux chantiers en cours de développement pour appliquer capteurs ESP32 et données météorologiques aux réalités béninoises.",
    excerpt:
      "Entre supervision d'installations frigorifiques et accès à l'assurance agricole via l'analyse climatique, tour d'horizon de deux prototypes en développement.",
    imageUrl: "/images/coldtrack.png",
    imageCaption: "Maquette et concept de supervision IoT ColdTrack.",
    relatedProjectSlug: "coldtrack",
    body: [
      "Au-delà des prestations et plateformes déjà actives, une part importante du travail de Sidoine Ahizigbe consiste à expérimenter et prototyper.",
      "ColdTrack explore l'usage de capteurs et d'un tableau de suivi pour surveiller les installations frigorifiques et déclencher des alertes en cas d'anomalie.",
      "SkyHarvest AgriTech s'intéresse quant à lui aux jeunes agriculteurs béninois : utiliser des données satellitaires et météorologiques pour mieux anticiper les pertes liées aux aléas climatiques et faciliter l'accès à l'assurance agricole. Les deux projets sont actuellement au stade de prototype en développement.",
    ],
  },
  {
    slug: "engagements-2026-aerzu-10000-codeurs-miabe-hackathon",
    tag: "ENGAGEMENTS 2026",
    date: "2026",
    readTime: "2 min",
    title: "Six engagements en 2026 : leadership étudiant, tech et représentation internationale",
    subtitle:
      "Secrétaire général de l'AERZU/UNSTIM, ambassadeur 10 000 Codeurs et ambassadeur Bénin du MIABE Hackathon.",
    excerpt:
      "L'année 2026 marque une mobilisation soutenue sur le terrain associatif, numérique et citoyen entre Abomey et la scène internationale.",
    imageUrl: "/images/climconnect.png",
    imageCaption: "Écosystème numérique et initiatives portées en 2026.",
    body: [
      "En 2026, l'engagement communautaire occupe une place centrale dans le parcours de Sidoine Ahizigbe.",
      "Après avoir été chargé de communication en 2025–2026, il assure le rôle de Secrétaire général de l'AERZU/UNSTIM (2026–2027), en charge de la coordination administrative et de la mobilisation étudiante.",
      "Il intervient également comme ambassadeur et responsable ambassadeurs chez 10 000 Codeurs, ambassadeur Bénin pour le MIABE Hackathon, membre du comité de pilotage et responsable communication du pôle Abomey aux Digit's Crea Awards, membre du service communication du TECH NOVA CHALLENGE, et membre actif de l'ONG Secours Populaire depuis 2025.",
    ],
  },
];

export const TICKER_ITEMS = [
  { label: "ENTREPRENEURIAT", text: "KONFORTECH BÉNIN — Fondée en août 2026 à Abomey (Froid, Climatisation & Web)" },
  { label: "CERTIFICATION", text: "Cool Training GIZ Proklima — Réfrigération aux fluides naturels R290, R744 et R717 (Octobre 2026)" },
  { label: "EN LIGNE", text: "AERZUA Academy & CampusEvent — Deux plateformes étudiantes déployées en 2026" },
  { label: "PROTOTYPES", text: "ColdTrack (IoT frigorifique) & SkyHarvest AgriTech (données climatiques) en développement" },
  { label: "ENGAGEMENTS", text: "Secrétaire général AERZU/UNSTIM 2026–2027 • Ambassadeur 10 000 Codeurs • Ambassadeur Bénin MIABE Hackathon" },
] as const;

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}
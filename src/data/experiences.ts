import coolTrainingAsset from "@/assets/attestation-cool-training.png.asset.json";
import climateInnovationLabAsset from "@/assets/certificat-climate-innovation-lab.png.asset.json";
import skyharvestPresentationAsset from "@/assets/skyharvest-presentation-parlement-jeunesse.jpeg.asset.json";
import unipodsSelectionAsset from "@/assets/unipods-cohort2-selection.png.asset.json";

export type ExperienceStatus =
  | "Sélection"
  | "Présentation publique"
  | "Organisation & Modération"
  | "Formation"
  | "Engagement";

export interface ExperienceProjectLink {
  label: string;
  to: "/konfortech" | "/projets/$slug";
  slug?: string;
}

export interface ExperienceItem {
  id: string;
  sceneNumber: string;
  yearDisplay: string;
  dateLabel: string;
  location?: string;
  status: ExperienceStatus;
  title: string;
  organization: string;
  role: string;
  highlight?: string;
  summary: string;
  details: string[];
  themes?: string[];
  note?: string;
  document?: {
    url: string;
    alt: string;
    caption: string;
    badge: string;
  };
  mediaPlaceholder?: {
    label: string;
    description: string;
  };
  relatedProject?: ExperienceProjectLink;
  featured?: boolean;
}

export const EXPERIENCE_STATUSES: ("Tous" | ExperienceStatus)[] = [
  "Tous",
  "Sélection",
  "Présentation publique",
  "Organisation & Modération",
  "Formation",
  "Engagement",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "meti-unipods-cohort-2",
    sceneNumber: "SCÈNE 01",
    yearDisplay: "2026",
    dateLabel: "Novembre 2026",
    status: "Sélection",
    title: "METI UniPods AI Innovation Programme — Cohorte 2",
    organization: "UniPods Regional · UNDP / powered by timbuktoo",
    role: "Innovateur sélectionné (Cohorte 2)",
    highlight: "Sélectionné parmi plus de 1 200 candidats",
    summary:
      "Sélection officielle pour rejoindre la deuxième cohorte du METI UniPods AI Innovation Programme à l'issue de l'étape d'entretien, avec le projet SkyHarvest.",
    details: [
      "Parmi plus de 1 200 candidatures reçues à l'échelle du programme, le projet SkyHarvest a franchi l'étape des entretiens pour intégrer la Cohorte 2.",
      "Cette sélection constitue une reconnaissance du potentiel de l'innovation et de son ambition de contribuer à l'agriculture intelligente en Afrique grâce à l'IA et aux données climatiques.",
    ],
    note: "Statut confirmé : sélection officielle en Cohorte 2 (programme en cours d'intégration, sans présumer de son achèvement ni d'un financement).",
    document: {
      url: unipodsSelectionAsset.url,
      alt: "Courriel officiel de sélection de Sidoine Ahizigbe à la Cohorte 2 du METI UniPods AI Innovation Programme",
      caption: "Courriel officiel d'Unipods Regional (UNDP) confirmant la sélection en Cohorte 2 parmi plus de 1 200 candidats.",
      badge: "PIÈCE JUSTIFICATIVE OFFICIELLE",
    },
    relatedProject: {
      label: "Découvrir le projet SkyHarvest",
      to: "/projets/$slug",
      slug: "skyharvest-agritech",
    },
    featured: true,
  },
  {
    id: "mois-entrepreneuriat-benin-2026",
    sceneNumber: "SCÈNE 02",
    yearDisplay: "21 NOV.",
    dateLabel: "21 novembre 2026",
    location: "Site universitaire d'Abomey, Bénin",
    status: "Organisation & Modération",
    title: "Mois de l'Entrepreneuriat au Bénin 2026 — Abomey",
    organization: "Initiative organisée par KONFORTECH BÉNIN",
    role: "Coordination de l'initiative & Modération des panels",
    highlight: "Plus de 100 participants réunis",
    summary:
      "Rencontre entrepreneuriale et de partage de connaissances organisée par KONFORTECH BÉNIN sur le site universitaire d'Abomey dans le cadre du Mois de l'Entrepreneuriat au Bénin.",
    details: [
      "L'initiative a rassemblé plus de 100 participants autour des enjeux concrets de l'entrepreneuriat technique et technologique.",
      "Sidoine Ahizigbe a contribué à la coordination de l'événement et assuré la modération des panels, en donnant la parole aux intervenants sans confondre rôle d'organisateur et rôle d'intervenant.",
    ],
    themes: [
      "Entrepreneuriat dans les métiers techniques et technologiques",
      "Intelligence artificielle dans les métiers techniques : peut-elle remplacer un technicien ?",
    ],
    mediaPlaceholder: {
      label: "Archives photographiques & supports",
      description:
        "Espace réservé pour intégrer les photographies officielles de la rencontre du 21 novembre 2026 au site universitaire d'Abomey.",
    },
    relatedProject: {
      label: "Découvrir KONFORTECH BÉNIN",
      to: "/konfortech",
    },
    featured: true,
  },
  {
    id: "journee-internationale-jeunesse-pjb",
    sceneNumber: "SCÈNE 03",
    yearDisplay: "PRÉSENTATION",
    dateLabel: "Journée internationale de la jeunesse",
    status: "Présentation publique",
    title: "Journée internationale de la jeunesse — Parlement des Jeunes du Bénin",
    organization: "Parlement des Jeunes du Bénin",
    role: "Présentation publique du projet SkyHarvest",
    highlight: "Première présentation publique de SkyHarvest dans ce cadre",
    summary:
      "Étape fondatrice dans la visibilité publique de SkyHarvest : présentation du projet devant le public lors de la Journée internationale de la jeunesse organisée par le Parlement des Jeunes du Bénin.",
    details: [
      "Cette prise de parole marque la première présentation publique de SkyHarvest dans ce cadre institutionnel jeunesse.",
      "Elle a ouvert le dialogue autour de l'usage des données climatiques et satellitaires au service des jeunes agriculteurs béninois.",
    ],
    document: {
      url: skyharvestPresentationAsset.url,
      alt: "Sidoine Ahizigbe présentant SkyHarvest devant le public du Parlement des Jeunes du Bénin",
      caption:
        "Photographie de la présentation de SkyHarvest lors de la Journée internationale de la jeunesse du Parlement des Jeunes du Bénin.",
      badge: "PHOTOGRAPHIE DE L'ÉVÉNEMENT",
    },
    relatedProject: {
      label: "Voir le dossier SkyHarvest",
      to: "/projets/$slug",
      slug: "skyharvest-agritech",
    },
    featured: true,
  },
  {
    id: "cool-training-giz-proklima",
    sceneNumber: "SCÈNE 04",
    yearDisplay: "OCT. 2026",
    dateLabel: "Octobre 2026",
    status: "Formation",
    title: "Cool Training — Les bases de la réfrigération (R290, R744 et R717)",
    organization: "GIZ Proklima & Bundesfachschule Kälte-Klima-Technik",
    role: "Participant certifié",
    highlight: "Fluides frigorigènes naturels",
    summary:
      "Formation technique spécialisée sur les bases de la réfrigération durable et l'usage des fluides frigorigènes naturels R290, R744 et R717.",
    details: [
      "Validation du programme Cool Training en prolongement direct de la licence Froid & Climatisation à l'UNSTIM.",
      "Nourrit directement les travaux exploratoires académiques autour de l'impact environnemental des fluides frigorigènes.",
    ],
    document: {
      url: coolTrainingAsset.url,
      alt: "Attestation de présence Cool Training de Sidoine Ahizigbe",
      caption:
        "Attestation de présence à la formation sur les réfrigérants naturels R290, R744 et R717, délivrée en octobre 2026.",
      badge: "ATTESTATION DE PRÉSENCE",
    },
    relatedProject: {
      label: "Explorer le projet MoleculeX",
      to: "/projets/$slug",
      slug: "moleculex",
    },
  },
  {
    id: "miabe-hackathon-2026",
    sceneNumber: "SCÈNE 05",
    yearDisplay: "2026",
    dateLabel: "2026",
    status: "Engagement",
    title: "MIABE Hackathon — Représentation Bénin",
    organization: "MIABE Hackathon",
    role: "Ambassadeur Bénin",
    summary:
      "Représentation nationale pour la dynamique hackathon et innovation à l'international.",
    details: [
      "Relais de la dynamique hackathon auprès des jeunes porteurs de projets et talents technologiques au Bénin.",
    ],
  },
  {
    id: "10000-codeurs-2026",
    sceneNumber: "SCÈNE 06",
    yearDisplay: "2026",
    dateLabel: "2026",
    status: "Engagement",
    title: "10 000 Codeurs — Réseau d'ambassadeurs",
    organization: "10 000 Codeurs",
    role: "Ambassadeur & Responsable ambassadeurs",
    summary:
      "Sensibilisation aux métiers du numérique et animation du réseau d'ambassadeurs auprès des jeunes.",
    details: [
      "Accompagnement de la mobilisation locale autour des compétences numériques et de l'orientation vers les métiers tech.",
    ],
  },
  {
    id: "digits-crea-awards-2026",
    sceneNumber: "SCÈNE 07",
    yearDisplay: "2026",
    dateLabel: "2026",
    location: "Pôle Abomey, Bénin",
    status: "Organisation & Modération",
    title: "Digit's Crea Awards — Pôle Abomey",
    organization: "Digit's Crea Awards",
    role: "Comité de pilotage & Responsable communication (pôle Abomey)",
    summary:
      "Contribution au pilotage et à la stratégie de communication locale pour le pôle d'Abomey.",
    details: [
      "Coordination éditoriale et déploiement de la communication locale autour des talents créatifs et numériques.",
    ],
  },
  {
    id: "tech-nova-challenge-2026",
    sceneNumber: "SCÈNE 08",
    yearDisplay: "2026",
    dateLabel: "2026",
    status: "Engagement",
    title: "TECH NOVA CHALLENGE",
    organization: "TECH NOVA CHALLENGE",
    role: "Membre du service de communication",
    summary:
      "Contribution à la couverture et à la visibilité éditoriale du challenge technologique.",
    details: [
      "Appui à la diffusion des temps forts et à la mise en valeur des participants du challenge.",
    ],
  },
  {
    id: "ignite-your-future-2026",
    sceneNumber: "SCÈNE 09",
    yearDisplay: "2026",
    dateLabel: "2026",
    status: "Formation",
    title: "INGNITE YOUR FUTURE 2026",
    organization: "INGNITE YOUR FUTURE",
    role: "Participant (certificat de participation)",
    summary:
      "Participation certifiée au programme INGNITE YOUR FUTURE 2026.",
    details: [
      "Expérience de formation et de développement personnel confirmée par certificat de participation.",
    ],
  },
  {
    id: "climate-innovation-lab-2026",
    sceneNumber: "SCÈNE 10",
    yearDisplay: "SEPT. 2026",
    dateLabel: "18–25 septembre 2026",
    status: "Engagement",
    title: "Climate Innovation Lab",
    organization: "Ibudo Labs",
    role: "Participant · SkyHarvest",
    highlight: "Certificat d'engagement, fin de projet",
    summary:
      "Participation avec SkyHarvest à un laboratoire d'innovation climatique mobilisant les jeunes Béninois autour de défis concrets.",
    details: [
      "Conception et prototypage de solutions accessibles, réparables et adaptées aux réalités locales.",
      "Démarche reliée aux objectifs de développement durable 9, 11 et 13.",
    ],
    document: {
      url: climateInnovationLabAsset.url,
      alt: "Certificat d'engagement Climate Innovation Lab de Sidoine Ahizigbe pour SkyHarvest",
      caption:
        "Certificat vérifié émis par Ibudo Labs le 25 octobre 2026 pour la participation avec SkyHarvest du 18 au 25 septembre 2026.",
      badge: "CERTIFICAT D'ENGAGEMENT",
    },
    relatedProject: {
      label: "Découvrir SkyHarvest",
      to: "/projets/$slug",
      slug: "skyharvest-agritech",
    },
  },
];
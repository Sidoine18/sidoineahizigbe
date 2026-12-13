import coolTrainingAsset from "@/assets/attestation-cool-training.png.asset.json";
import climateInnovationLabAsset from "@/assets/certificat-climate-innovation-lab.png.asset.json";
import marketingInfluenceAsset from "@/assets/certificat-marketing-influence.png.asset.json";
import socialMediaMarketingAsset from "@/assets/certificat-marketing-reseaux-sociaux.png.asset.json";

export interface TimelineMilestone {
  period: string;
  title: string;
  organization: string;
  description: string;
  chapter: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    period: "2017–2020",
    title: "BEPC",
    organization: "CEG Avogbanna",
    description: "Formation secondaire et acquisition des bases scientifiques.",
    chapter: "CHAPITRE 01",
  },
  {
    period: "2020–2024",
    title: "Baccalauréat série D",
    organization: "CEG Avogbanna",
    description: "Un parcours scientifique avant la spécialisation technique en génie énergétique.",
    chapter: "CHAPITRE 02",
  },
  {
    period: "2024–2027 · En cours",
    title: "Licence Froid & Climatisation",
    organization: "UNSTIM — École Nationale Supérieure de Génie Énergétique et Procédés",
    description:
      "Spécialisation en installations frigorifiques, climatisation, diagnostic technique et maîtrise énergétique à Abomey.",
    chapter: "CHAPITRE 03",
  },
  {
    period: "2025–2026",
    title: "Co-fondateur & Responsable communication",
    organization: "Bénin Boost Digital Service",
    description: "Identité de marque, coordination d'équipe et accompagnement numérique.",
    chapter: "CHAPITRE 04",
  },
  {
    period: "Août 2026",
    title: "Création de KONFORTECH BÉNIN",
    organization: "KONFORTECH BÉNIN · Fondateur & CEO",
    description:
      "Conception de solutions techniques réunissant froid, climatisation et développement web pour particuliers et entreprises.",
    chapter: "CHAPITRE 05",
  },
];

export interface CertificationItem {
  issuer: string;
  title: string;
  date?: string;
  validity?: string;
  document?: {
    url: string;
    alt: string;
    caption: string;
    badge: string;
  };
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    issuer: "GIZ Proklima & Bundesfachschule Kälte-Klima-Technik",
    title: "Cool Training – Les bases de la réfrigération (R290, R744 et R717)",
    date: "Octobre 2026",
    document: {
      url: coolTrainingAsset.url,
      alt: "Attestation de présence Cool Training de Sidoine Ahizigbe",
      caption:
        "Attestation de présence à la formation en ligne sur les réfrigérants naturels R290, R744 et R717.",
      badge: "ATTESTATION DE PRÉSENCE",
    },
  },
  {
    issuer: "HubSpot Academy",
    title: "Marketing des réseaux sociaux",
    date: "Décembre 2025",
    validity: "Valide jusqu'au 28 janvier 2028",
    document: {
      url: socialMediaMarketingAsset.url,
      alt: "Certificat HubSpot Academy en marketing des réseaux sociaux de Sidoine Ahizigbe",
      caption:
        "Certification HubSpot Academy délivrée le 29 décembre 2025, valide jusqu'au 28 janvier 2028.",
      badge: "CERTIFICAT HUBSPOT ACADEMY",
    },
  },
  {
    issuer: "Cursa · Samih Académie WS",
    title: "Le marketing d'influence",
    date: "Décembre 2025",
    document: {
      url: marketingInfluenceAsset.url,
      alt: "Certificat Cursa en marketing d'influence de Sidoine Ahizigbe",
      caption: "Certificat Cursa du cours suivi les 27 et 28 décembre 2025.",
      badge: "CERTIFICAT CURSA",
    },
  },
  {
    issuer: "Ibudo Labs",
    title: "Certificat d'engagement — Climate Innovation Lab",
    date: "Octobre 2026",
    document: {
      url: climateInnovationLabAsset.url,
      alt: "Certificat d'engagement Climate Innovation Lab de Sidoine Ahizigbe pour SkyHarvest",
      caption:
        "Participation avec SkyHarvest au Climate Innovation Lab du 18 au 25 septembre 2026 ; certificat émis le 25 octobre 2026.",
      badge: "CERTIFICAT D'ENGAGEMENT",
    },
  },
  { issuer: "YALI Network", title: "Understanding Renewable Energy" },
  { issuer: "YALI Network", title: "Fundamentals of Starting and Running a Business" },
  { issuer: "YALI Network", title: "Fundamentals of Personal Money Management" },
  { issuer: "YALI Network", title: "Mental Health and Wellness" },
  { issuer: "INGNITE YOUR FUTURE 2026", title: "Certificat de participation" },
  { issuer: "Informatique", title: "Certificat en informatique" },
];

export const CORE_VALUES = [
  {
    title: "Rigueur",
    description: "Chaque installation, chaque ligne de code répond à une exigence de fiabilité.",
  },
  {
    title: "Innovation utile",
    description: "La technologie n'a de sens que si elle résout un problème réel.",
  },
  {
    title: "Transmission",
    description: "Former, partager et faire grandir les talents autour de moi.",
  },
  {
    title: "Engagement",
    description: "Des délais tenus, une transparence totale avec chaque client et partenaire.",
  },
] as const;

export const LANGUAGES = [
  { name: "Français", level: "Excellent : lu, écrit, parlé" },
  { name: "Fon", level: "Excellent : lu, écrit, parlé" },
  { name: "Anglais", level: "Niveau moyen : lu, écrit, parlé" },
] as const;

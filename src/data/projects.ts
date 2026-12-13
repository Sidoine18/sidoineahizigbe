import abomey3dAsset from "@/assets/abomey-3d-apercu.png.asset.json";
import skyharvestDossierAsset from "@/assets/skyharvest-dossier.png.asset.json";
import skyharvestPresentationAsset from "@/assets/skyharvest-presentation-parlement-jeunesse.jpeg.asset.json";

export interface ProjectItem {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  category: "Entrepreneuriat" | "Technologie" | "IoT" | "Éducation" | "Innovation";
  status: "Actif" | "En ligne" | "Prototype en développement" | "Concept en développement" | "Exploration académique";
  year: string;
  role: string;
  summary: string;
  context: string;
  objective: string;
  description: string;
  tags: string[];
  imageUrl: string | null;
  imageFit?: "cover" | "contain";
  secondaryImageUrl?: string | null;
  secondaryImageAlt?: string;
  externalUrl?: string;
  accentTone: "red" | "gold" | "white";
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "konfortech-benin",
    code: "PRJ-01",
    title: "KONFORTECH BÉNIN",
    subtitle: "Ingénierie frigorifique, climatisation & plateformes numériques",
    category: "Entrepreneuriat",
    status: "Actif",
    year: "Août 2026",
    role: "Fondateur & CEO",
    summary:
      "Entreprise de conception de solutions techniques réunissant froid, climatisation et développement web.",
    context:
      "Fondée en août 2026 à Abomey après l'expérience de co-fondation de Bénin Boost Digital Service, KONFORTECH BÉNIN répond au besoin de relier le terrain technique énergétique aux outils numériques modernes.",
    objective:
      "Accompagner particuliers et entreprises dans l'installation et la maintenance frigorifique et climatique tout en déployant des plateformes digitales fiables et mesurables.",
    description:
      "Structure hybride qui associe installation et maintenance frigorifique, climatisation et création de plateformes digitales pour particuliers et entreprises au Bénin.",
    tags: ["Froid", "Climatisation", "Web", "Entrepreneuriat"],
    imageUrl: "/images/konfortech.png",
    secondaryImageUrl: "/images/konfortech.jpg",
    accentTone: "red",
  },
  {
    slug: "skyharvest-agritech",
    code: "PRJ-02",
    title: "SkyHarvest AgriTech",
    subtitle: "Données climatiques et accès à l'assurance agricole au Bénin",
    category: "Innovation",
    status: "Prototype en développement",
    year: "2026",
    role: "Initiateur & Concepteur",
    summary:
      "Prototype d'analyse climatique destiné aux jeunes agriculteurs béninois pour anticiper les aléas et faciliter l'accès à l'assurance agricole.",
    context:
      "Les exploitations agricoles sont fortement exposées aux variations météorologiques. L'accès à des données climatiques exploitables reste un frein majeur pour l'assurance agricole.",
    objective:
      "Exploiter des données satellitaires et météorologiques afin d'aider les jeunes agriculteurs à anticiper les pertes liées aux aléas climatiques et documenter leur éligibilité à l'assurance.",
    description:
      "Un prototype destiné aux jeunes agriculteurs béninois : analyse de données satellitaires et météorologiques pour mieux anticiper les pertes liées aux aléas climatiques et faciliter l'accès à l'assurance agricole.",
    tags: ["Agriculture", "Données", "Climat"],
    imageUrl: skyharvestDossierAsset.url,
    imageFit: "contain",
    secondaryImageUrl: skyharvestPresentationAsset.url,
    secondaryImageAlt:
      "Présentation publique de SkyHarvest lors de la Journée internationale de la jeunesse du Parlement des Jeunes du Bénin",
    accentTone: "gold",
  },
  {
    slug: "climconnect",
    code: "PRJ-03",
    title: "ClimConnect",
    subtitle: "Mise en relation clients & techniciens du froid",
    category: "Technologie",
    status: "Concept en développement",
    year: "2026",
    role: "Concepteur & Développeur",
    summary:
      "Application mobile-first de mise en relation entre clients et techniciens qualifiés du froid et de la climatisation.",
    context:
      "Trouver un technicien fiable pour une intervention frigorifique ou suivre un contrat de maintenance demeure souvent informel et peu traçable.",
    objective:
      "Structurer la mise en relation, le suivi d'intervention et la gestion des contrats de maintenance via une interface pensée pour un usage mobile.",
    description:
      "Plateforme mobile-first pour trouver un technicien qualifié, suivre une intervention et gérer les contrats de maintenance.",
    tags: ["React", "Mobile", "Service", "Froid"],
    imageUrl: "/images/climconnect.png",
    secondaryImageUrl: "/images/climconnect.jpg",
    accentTone: "white",
  },
  {
    slug: "coldtrack",
    code: "PRJ-04",
    title: "ColdTrack",
    subtitle: "Supervision IoT d'installations frigorifiques",
    category: "IoT",
    status: "Prototype en développement",
    year: "2026",
    role: "Concepteur IoT",
    summary:
      "Prototype de supervision IoT basé sur capteurs et alertes pour le suivi des installations frigorifiques.",
    context:
      "Une panne non détectée sur une chambre froide ou un groupe frigorifique entraîne des pertes rapides. Le suivi manuel ne suffit plus.",
    objective:
      "Expérimenter la collecte de données via capteurs (ESP32), le monitoring en continu et l'envoi d'alertes pour prévenir les dérives thermiques.",
    description:
      "Expérimentation autour des capteurs, du monitoring et des alertes pour suivre les installations frigorifiques.",
    tags: ["IoT", "ESP32", "Capteurs", "Dashboard"],
    imageUrl: "/images/coldtrack.png",
    secondaryImageUrl: "/images/coldtrack.jpg",
    accentTone: "red",
  },
  {
    slug: "aerzua-academy",
    code: "PRJ-05",
    title: "AERZUA Academy",
    subtitle: "Plateforme de formation et ressources académiques",
    category: "Éducation",
    status: "En ligne",
    year: "2026",
    role: "Développeur",
    summary:
      "Espace numérique en ligne dédié aux étudiants : cours, ressources académiques, entraide et suivi de progression.",
    context:
      "Conçue au service de la communauté étudiante pour centraliser les supports de cours et faciliter l'entraide académique.",
    objective:
      "Offrir un accès simple, rapide et structuré aux ressources pédagogiques en ligne.",
    description:
      "Espace numérique pour les étudiants : cours, ressources, entraide et suivi de progression.",
    tags: ["Éducation", "Web", "Communauté"],
    imageUrl: "/images/aerzua-academy.png",
    secondaryImageUrl: "/images/aerza.jpg",
    externalUrl: "https://aerzaunstimacademy.vercel.app",
    accentTone: "gold",
  },
  {
    slug: "moleculex",
    code: "PRJ-06",
    title: "MoleculeX",
    subtitle: "Étude des fluides frigorigènes et impact environnemental",
    category: "Innovation",
    status: "Exploration académique",
    year: "2026",
    role: "Chercheur étudiant",
    summary:
      "Exploration académique consacrée aux fluides frigorigènes et à leur impact environnemental.",
    context:
      "Dans le prolongement de la formation en Froid & Climatisation à l'UNSTIM et du Cool Training GIZ Proklima (R290, R744, R717), la transition vers des fluides à faible impact climatique est centrale.",
    objective:
      "Relier les connaissances techniques en réfrigération à l'analyse environnementale des fluides frigorigènes.",
    description:
      "Un projet exploratoire et académique qui relie les connaissances en froid à l'étude de l'impact environnemental des fluides frigorigènes.",
    tags: ["Recherche", "Fluides frigorigènes", "Environnement"],
    imageUrl: null,
    accentTone: "white",
  },
  {
    slug: "campusevent",
    code: "PRJ-07",
    title: "CampusEvent",
    subtitle: "Plateforme web de gestion d'événements",
    category: "Éducation",
    status: "En ligne",
    year: "2026",
    role: "Chef de projet",
    summary:
      "Plateforme web dédiée à la gestion d'événements, pilotée du cadrage jusqu'à la mise en ligne.",
    context:
      "Les initiatives étudiantes et communautaires nécessitent des outils clairs pour organiser et diffuser leurs événements.",
    objective:
      "Coordonner la conception et la réalisation d'une plateforme web de gestion d'événements accessible en ligne.",
    description:
      "Pilotage d'une plateforme web dédiée à la gestion d'événements, du cadrage du projet à la coordination de sa réalisation.",
    tags: ["Événements", "Web", "Gestion de projet"],
    imageUrl: null,
    externalUrl: "https://campus-events-lilac.vercel.app",
    accentTone: "gold",
  },
  {
    slug: "abomey-3d",
    code: "PRJ-08",
    title: "Abomey 3D",
    subtitle: "Exploration immersive du patrimoine historique et urbain d'Abomey",
    category: "Technologie",
    status: "En ligne",
    year: "2026",
    role: "Concepteur & Développeur",
    summary:
      "Expérience web immersive pour explorer virtuellement les espaces urbains, les monuments et le patrimoine historique d'Abomey.",
    context:
      "Abomey 3D propose une découverte numérique de la cité royale du Bénin à travers une navigation spatiale et une carte interactive.",
    objective:
      "Rendre l'exploration du patrimoine et des espaces urbains d'Abomey accessible dans le navigateur grâce à une expérience 3D interactive.",
    description:
      "Plateforme immersive en ligne combinant environnement 3D, carte et repères géographiques pour découvrir Abomey autrement.",
    tags: ["3D", "Patrimoine", "Abomey", "Web"],
    imageUrl: abomey3dAsset.url,
    imageFit: "contain",
    externalUrl: "https://abomeytroisd.vercel.app",
    accentTone: "gold",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
export const CONTACT_INFO = {
  fullName: "Sidoine Ahizigbe",
  role: "Fondateur de KONFORTECH BÉNIN • Étudiant en fin de formation en Froid & Climatisation (UNSTIM)",
  headline: "Je conçois des solutions qui connectent le froid, la technologie et l'innovation.",
  email: "sidoineah964@gmail.com",
  phone: "+229 01 95 49 83 59",
  phoneRaw: "+2290195498359",
  whatsapp: "https://wa.me/2290195498359",
  location: "Abomey, Zou — Bénin",
  cvUrl: "/images/CV-Sidoine-Ahizigbe.pdf",
} as const;

export interface PressAsset {
  id: string;
  title: string;
  category: "Portrait" | "Document" | "Visuel projet";
  format: string;
  description: string;
  url: string;
  previewUrl?: string;
}

export const PRESS_ASSETS: PressAsset[] = [
  {
    id: "portrait-officiel",
    title: "Portrait officiel — Sidoine Ahizigbe",
    category: "Portrait",
    format: "JPG · Haute définition",
    description: "Portrait éditorial de Sidoine Ahizigbe pour usages presse, conférences et présentations.",
    url: "/images/hero.jpg",
    previewUrl: "/images/hero.jpg",
  },
  {
    id: "cv-sidoine",
    title: "Curriculum Vitae — Sidoine Ahizigbe",
    category: "Document",
    format: "PDF · Téléchargement direct",
    description: "Parcours académique à l'UNSTIM, expériences entrepreneuriales, certifications et engagements.",
    url: "/images/CV-Sidoine-Ahizigbe.pdf",
  },
  {
    id: "visuel-konfortech",
    title: "Visuel KONFORTECH BÉNIN",
    category: "Visuel projet",
    format: "PNG · Identité projet",
    description: "Présentation visuelle de KONFORTECH BÉNIN, structure hybride froid, climatisation et web.",
    url: "/images/konfortech.png",
    previewUrl: "/images/konfortech.png",
  },
  {
    id: "visuel-aerzua",
    title: "Visuel AERZUA Academy",
    category: "Visuel projet",
    format: "PNG · Plateforme en ligne",
    description: "Capture de la plateforme de ressources académiques AERZUA Academy.",
    url: "/images/aerzua-academy.png",
    previewUrl: "/images/aerzua-academy.png",
  },
];

export const OFFICIAL_BIOS = {
  short:
    "Sidoine Ahizigbe est étudiant en fin de formation en Froid & Climatisation à l'UNSTIM (Abomey, Bénin), entrepreneur technologique et fondateur de KONFORTECH BÉNIN.",
  medium:
    "Basé à Abomey au Bénin, Sidoine Ahizigbe poursuit sa licence en Froid & Climatisation à l'École Nationale Supérieure de Génie Énergétique et Procédés (UNSTIM, 2024–2027). Fondateur de KONFORTECH BÉNIN en août 2026 après avoir co-fondé Bénin Boost Digital Service, il développe des passerelles concrètes entre ingénierie frigorifique, IoT et plateformes numériques.",
  long:
    "Sidoine Ahizigbe incarne une génération d'entrepreneurs techniques béninois à la croisée du terrain énergétique et du numérique. Formé au CEG Avogbanna (Baccalauréat série D) puis à l'UNSTIM en Froid & Climatisation (2024–2027), il fonde KONFORTECH BÉNIN en août 2026 pour réunir installation frigorifique, climatisation et développement web. En parallèle, il explore l'IoT frigorifique (ColdTrack), la mise en relation technique (ClimConnect), l'agritech climatique (SkyHarvest) et la recherche sur les fluides frigorigènes (MoleculeX), tout en s'engageant comme Secrétaire général de l'AERZU/UNSTIM et ambassadeur de 10 000 Codeurs et du MIABE Hackathon.",
} as const;
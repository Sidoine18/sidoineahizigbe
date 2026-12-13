import { CERTIFICATIONS } from "@/data/timeline";
import abomey3dAsset from "@/assets/abomey-3d-apercu.png.asset.json";
import skyharvestDossierAsset from "@/assets/skyharvest-dossier.png.asset.json";
import skyharvestPresentationAsset from "@/assets/skyharvest-presentation-parlement-jeunesse.jpeg.asset.json";

export interface VisualReport {
  id: string;
  code: string;
  category: "Identité & Terrain" | "Architecture Web" | "Prototypes & Systèmes" | "Certifications";
  date: string;
  title: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  externalUrl?: string;
  externalLabel?: string;
}

export const VISUAL_REPORTS: VisualReport[] = [
  {
    id: "portrait-studio",
    code: "DOC-01",
    category: "Identité & Terrain",
    date: "2026",
    title: "Sidoine Ahizigbe — Portrait éditorial",
    caption:
      "Portrait officiel du fondateur de KONFORTECH BÉNIN et étudiant en fin de licence Froid & Climatisation à l'UNSTIM.",
    imageUrl: "/images/hero.jpg",
    imageAlt: "Portrait officiel de Sidoine Ahizigbe",
  },
  {
    id: "konfortech-visual",
    code: "DOC-02",
    category: "Identité & Terrain",
    date: "Août 2026",
    title: "KONFORTECH BÉNIN — Identité & offre technique",
    caption:
      "Documentation visuelle de l'activité hybride froid, climatisation et développement web lancée à Abomey.",
    imageUrl: "/images/konfortech.png",
    imageAlt: "Visuel de présentation de KONFORTECH BÉNIN",
  },
  {
    id: "aerzua-platform",
    code: "DOC-03",
    category: "Architecture Web",
    date: "2026",
    title: "AERZUA Academy — Plateforme étudiante en ligne",
    caption:
      "Capture de la plateforme de ressources académiques développée pour la communauté étudiante.",
    imageUrl: "/images/aerzua-academy.png",
    imageAlt: "Interface de la plateforme AERZUA Academy",
    externalUrl: "https://aerzaunstimacademy.vercel.app",
    externalLabel: "Ouvrir la plateforme",
  },
  {
    id: "coldtrack-iot",
    code: "DOC-04",
    category: "Prototypes & Systèmes",
    date: "2026",
    title: "ColdTrack — Supervision IoT frigorifique",
    caption:
      "Documentation visuelle du prototype de monitoring par capteurs et alertes pour installations frigorifiques.",
    imageUrl: "/images/coldtrack.png",
    imageAlt: "Présentation visuelle du prototype ColdTrack",
  },
  {
    id: "climconnect-mobile",
    code: "DOC-05",
    category: "Prototypes & Systèmes",
    date: "2026",
    title: "ClimConnect — Concept mobile-first",
    caption:
      "Présentation visuelle du concept de mise en relation entre clients et techniciens du froid.",
    imageUrl: "/images/climconnect.png",
    imageAlt: "Présentation visuelle du concept ClimConnect",
  },
  {
    id: "github-konfortech",
    code: "DOC-06",
    category: "Architecture Web",
    date: "2026",
    title: "Dépôt GitHub — Konfortech Bénin",
    caption: "Capture du dépôt public Sidoine18/konfortechb-nin sur GitHub.",
    imageUrl: "/images/github-konfortechbenin.png",
    imageAlt: "Capture du dépôt public Konfortech Bénin sur GitHub",
    externalUrl: "https://github.com/Sidoine18/konfortechb-nin",
    externalLabel: "Voir sur GitHub",
  },
  {
    id: "github-jstech",
    code: "DOC-07",
    category: "Architecture Web",
    date: "2026",
    title: "Dépôt GitHub — JS Tech",
    caption: "Capture du dépôt public Sidoine18/jstech sur GitHub.",
    imageUrl: "/images/github-jstech.png",
    imageAlt: "Capture du dépôt public JS Tech sur GitHub",
    externalUrl: "https://github.com/Sidoine18/jstech",
    externalLabel: "Voir sur GitHub",
  },
  {
    id: "github-sidoine",
    code: "DOC-08",
    category: "Architecture Web",
    date: "2026",
    title: "Dépôt GitHub — Plateforme personnelle",
    caption: "Capture du dépôt public Sidoine18/sidoineahizigbe sur GitHub.",
    imageUrl: "/images/github-sidoineahizigbe.png",
    imageAlt: "Capture du dépôt public sidoineahizigbe sur GitHub",
    externalUrl: "https://github.com/Sidoine18/sidoineahizigbe",
    externalLabel: "Voir sur GitHub",
  },
  {
    id: "skyharvest-dossier",
    code: "DOC-09",
    category: "Prototypes & Systèmes",
    date: "Septembre 2026",
    title: "SkyHarvest — Dossier de présentation",
    caption:
      "Page de couverture du dossier SkyHarvest consacré à l'assurance climatique paramétrique pour les petits agriculteurs africains.",
    imageUrl: skyharvestDossierAsset.url,
    imageAlt: "Page de couverture du dossier de présentation SkyHarvest",
  },
  {
    id: "skyharvest-presentation-pjb",
    code: "DOC-10",
    category: "Identité & Terrain",
    date: "2026",
    title: "SkyHarvest — Présentation publique",
    caption:
      "Présentation du projet lors de la Journée internationale de la jeunesse du Parlement des Jeunes du Bénin.",
    imageUrl: skyharvestPresentationAsset.url,
    imageAlt: "Présentation publique de SkyHarvest par Sidoine Ahizigbe",
  },
  {
    id: "abomey-3d",
    code: "DOC-11",
    category: "Architecture Web",
    date: "2026",
    title: "Abomey 3D — Exploration immersive",
    caption:
      "Capture de l'expérience 3D consacrée aux espaces urbains et au patrimoine historique d'Abomey.",
    imageUrl: abomey3dAsset.url,
    imageAlt: "Interface mobile du projet Abomey 3D",
    externalUrl: "https://abomeytroisd.vercel.app",
    externalLabel: "Explorer Abomey 3D",
  },
  ...CERTIFICATIONS.flatMap((cert, index): VisualReport[] => cert.document ? [{
    id: `certification-${index}`,
    code: `CERT-${String(index + 1).padStart(2, "0")}`,
    category: "Certifications",
    date: cert.date ?? "",
    title: cert.title,
    caption: cert.document.caption,
    imageUrl: cert.document.url,
    imageAlt: cert.document.alt,
  }] : []),
];
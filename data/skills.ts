export interface SkillPillar {
  code: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const SKILL_PILLARS: SkillPillar[] = [
  {
    code: "01",
    title: "Froid & Climatisation",
    subtitle: "Formation UNSTIM (2024–2027) & terrain technique",
    items: [
      "Installation et mise en service de climatiseurs (split, cassette, armoire)",
      "Diagnostic technique, entretien préventif et dépannage",
      "Bases de la réfrigération aux fluides naturels (R290, R744, R717 — Cool Training GIZ Proklima)",
      "Froid commercial, chambres froides et suivi énergétique",
    ],
  },
  {
    code: "02",
    title: "Développement Web & Numérique",
    subtitle: "Conception de plateformes et interfaces modernes",
    items: [
      "Développement front-end moderne (React, TypeScript, Tailwind CSS)",
      "Conception de sites professionnels et plateformes étudiantes (AERZUA Academy, CampusEvent)",
      "Approche mobile-first, accessibilité et performance",
      "Gestion de code et déploiement (Git, GitHub, Vercel)",
    ],
  },
  {
    code: "03",
    title: "IoT & Innovation Technique",
    subtitle: "Prototypage et passerelles physique / digital",
    items: [
      "Expérimentation capteurs et microcontrôleurs (ESP32 — ColdTrack)",
      "Conception de tableaux de supervision et d'alertes",
      "Exploration de données climatiques appliquées (SkyHarvest AgriTech)",
      "Veille environnementale sur les fluides frigorigènes (MoleculeX)",
    ],
  },
  {
    code: "04",
    title: "Entrepreneuriat, Communication & Pilotage",
    subtitle: "Direction de projets et engagement communautaire",
    items: [
      "Création et direction d'entreprise (KONFORTECH BÉNIN)",
      "Gestion de projet web du cadrage à la mise en ligne",
      "Stratégie de communication et identité de marque (Bénin Boost Digital Service, Digit's Crea Awards)",
      "Leadership associatif et représentation (AERZU/UNSTIM, 10 000 Codeurs, MIABE Hackathon)",
    ],
  },
];
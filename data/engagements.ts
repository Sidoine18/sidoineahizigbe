export interface EngagementItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  scope: "Gouvernance étudiante" | "Tech & Communauté" | "Citoyenneté" | "Événementiel & Média";
  description: string;
}

export const ENGAGEMENTS: EngagementItem[] = [
  {
    id: "aerzu-unstim",
    period: "2026–2027",
    role: "Secrétaire général",
    organization: "AERZU / UNSTIM",
    scope: "Gouvernance étudiante",
    description:
      "Coordination administrative et mobilisation de la communauté étudiante ; précédemment chargé de communication en 2025–2026.",
  },
  {
    id: "10000-codeurs",
    period: "2026",
    role: "Ambassadeur & Responsable ambassadeurs",
    organization: "10 000 Codeurs",
    scope: "Tech & Communauté",
    description:
      "Sensibilisation aux métiers du numérique et animation du réseau d'ambassadeurs auprès des jeunes.",
  },
  {
    id: "miabe-hackathon",
    period: "2026",
    role: "Ambassadeur Bénin",
    organization: "MIABE Hackathon",
    scope: "Tech & Communauté",
    description: "Représentation nationale à l'international pour la dynamique hackathon et innovation.",
  },
  {
    id: "digits-crea-awards",
    period: "2026",
    role: "Comité de pilotage & Responsable communication (pôle Abomey)",
    organization: "Digit's Crea Awards",
    scope: "Événementiel & Média",
    description: "Pilotage et stratégie de communication locale pour le pôle d'Abomey.",
  },
  {
    id: "tech-nova-challenge",
    period: "2026",
    role: "Membre du service de communication",
    organization: "TECH NOVA CHALLENGE",
    scope: "Événementiel & Média",
    description: "Contribution à la couverture et à la visibilité éditoriale du challenge technologique.",
  },
  {
    id: "secours-populaire",
    period: "Depuis 2025",
    role: "Membre actif",
    organization: "ONG Secours Populaire",
    scope: "Citoyenneté",
    description: "Engagement citoyen et actions solidaires sur le terrain.",
  },
];
export interface NavItem {
  label: string;
  to:
    | "/"
    | "/a-propos"
    | "/parcours"
    | "/experiences"
    | "/competences"
    | "/projets"
    | "/realisations"
    | "/konfortech"
    | "/engagements"
    | "/actualites"
    | "/contact";
  code: string;
}

export const BRAND = {
  name: "Sidoine Ahizigbe",
  shortName: "Sidoine Ahizigbe",
  signature: "Entrepreneuriat · Technologie · Innovation · Solutions techniques",
  founder: "Sidoine Ahizigbe",
  location: "Abomey, Zou — Bénin",
  edition: "SITE PERSONNEL · ABOMEY, BÉNIN",
  domain: "https://sidoineahizigbe.online",
  konfortechUrl: "https://konfortechbenin.online/",
} as const;

export const PRIMARY_NAV: NavItem[] = [
  { label: "Accueil", to: "/", code: "01" },
  { label: "À propos", to: "/a-propos", code: "02" },
  { label: "Parcours", to: "/parcours", code: "03" },
  { label: "Expériences", to: "/experiences", code: "04" },
  { label: "Compétences", to: "/competences", code: "05" },
  { label: "Projets", to: "/projets", code: "06" },
  { label: "Réalisations", to: "/realisations", code: "07" },
  { label: "KONFORTECH", to: "/konfortech", code: "08" },
  { label: "Engagements", to: "/engagements", code: "09" },
  { label: "Publications", to: "/actualites", code: "10" },
  { label: "Contact", to: "/contact", code: "11" },
];

export const SOCIAL_LINKS = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/sidoine-ahizigbe-34846a335" },
  { label: "GitHub", url: "https://github.com/sidoine18" },
  { label: "Facebook", url: "https://www.facebook.com/sidoahizigbebj" },
  { label: "Instagram", url: "https://www.instagram.com/sidoineahizigbe2025" },
  { label: "WhatsApp", url: "https://wa.me/2290195498359" },
] as const;
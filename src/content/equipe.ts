/** Les personnes de l'agence, puis ses partenaires (page Équipe et accueil). */
export interface Membre {
  id: string;
  nom: string;
  role: string;
  photo: string;
}

/** Les quatre personnes de l'agence. */
export const equipe: Membre[] = [
  {
    id: "emmanuel",
    nom: "Emmanuel Bertrand",
    role: "Gérant de WebSteem, webmaster",
    photo: "/images/e-emmanuel.webp",
  },
  { id: "robin", nom: "Robin Hourtané", role: "Développeur web", photo: "/images/e-robin.webp" },
  { id: "gregory", nom: "Grégory Beylier", role: "Développeur web", photo: "/images/e-gregory.webp" },
  {
    id: "quentin",
    nom: "Quentin Blas-Trinidad",
    role: "Développeur full stack",
    photo: "/images/e-quentin.webp",
  },
];

/** Les seize partenaires réunis autour des projets. */
export const partenaires: Membre[] = [
  {
    id: "christophe",
    nom: "Christophe Vitiello",
    role: "Stratégie marketing et commerciale",
    photo: "/images/e-christophe.webp",
  },
  { id: "corinne", nom: "Corinne Rangod", role: "Experte SEO", photo: "/images/e-corinne.webp" },
  { id: "noel", nom: "Noël Lotito", role: "Expert en stratégie digitale", photo: "/images/e-noel.webp" },
  { id: "laura", nom: "Laura Marchetti", role: "Communication de marque", photo: "/images/e-laura.webp" },
  {
    id: "philippe",
    nom: "Philippe Napoletano",
    role: "Concepteur-rédacteur",
    photo: "/images/e-philippe.webp",
  },
  { id: "julie", nom: "Julie Mendes", role: "Community manager", photo: "/images/e-julie.webp" },
  { id: "emilie", nom: "Emilie Tavel", role: "Community manager", photo: "/images/e-emilie.webp" },
  { id: "marjorie", nom: "Marjorie Guinot", role: "Éco-graphiste", photo: "/images/e-marjorie.webp" },
  {
    id: "florence",
    nom: "Florence Galtier",
    role: "Directrice artistique, graphiste",
    photo: "/images/e-florence.webp",
  },
  { id: "elsi", nom: "Elsi Cluysen", role: "Graphiste", photo: "/images/e-elsi.webp" },
  { id: "isabelle", nom: "Isabelle Moussu", role: "Directrice artistique", photo: "/images/e-isabelle.webp" },
  {
    id: "deborah",
    nom: "Déborah Joly",
    role: "Experte en systèmes informatiques",
    photo: "/images/e-deborah.webp",
  },
  { id: "erich", nom: "Erich Zann", role: "Photographe", photo: "/images/e-erich.webp" },
  { id: "christian", nom: "Christian Morel", role: "Vidéaste", photo: "/images/e-christian.webp" },
  { id: "william", nom: "William Palandre", role: "Consultant Google Ads", photo: "/images/e-william.webp" },
  {
    id: "pierre",
    nom: "Pierre-Emmanuel Manteau",
    role: "Développement web, data et IA",
    photo: "/images/e-pierre.webp",
  },
];

/** Retrouve des personnes par leur identifiant, dans l'ordre demandé. */
export function membres(ids: string[]): Membre[] {
  const tous = [...equipe, ...partenaires];
  return ids.flatMap((id) => tous.find((m) => m.id === id) ?? []);
}

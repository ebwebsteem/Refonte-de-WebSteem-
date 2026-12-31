/** Les personnes de l'agence, puis ses partenaires (page Équipe et accueil). */
export interface Membre {
  id: string;
  nom: string;
  role: string;
  photo: string;
  /** Adresse complète de son profil. Absente : pas de logo LinkedIn sur sa photo */
  linkedin?: string;
  /** Affichée sous les articles que cette personne signe */
  presentation?: string;
}

/** Les trois personnes de l'agence. */
export const equipe: Membre[] = [
  {
    id: "emmanuel",
    nom: "Emmanuel Bertrand",
    role: "Gérant de WebSteem, webmaster",
    photo: "/images/e-emmanuel.webp",
    linkedin: "https://www.linkedin.com/in/ebertrand/",
    presentation:
      "Consultant, concepteur-rédacteur et chef de projet web depuis plus de 25 ans, il dirige l’agence WebSteem depuis 2020. Il pilote personnellement votre projet, du premier échange à la mise en ligne, en s’appuyant si besoin sur un réseau de partenaires de confiance.",
  },
  {
    id: "gregory",
    nom: "Grégory Beylier",
    role: "Développeur web",
    photo: "/images/e-gregory.webp",
    linkedin: "https://www.linkedin.com/in/gregory-beylier-142bb928b/",
  },
  {
    id: "quentin",
    nom: "Quentin Blas-Trinidad",
    role: "Développeur full stack",
    photo: "/images/e-quentin.webp",
    linkedin: "https://www.linkedin.com/in/quentin-blas-trinidad-786455291/",
  },
];

/** Les seize partenaires réunis autour des projets. */
export const partenaires: Membre[] = [
  {
    id: "christophe",
    nom: "Christophe Vitiello",
    role: "Stratégie marketing et commerciale",
    photo: "/images/e-christophe.webp",
    linkedin: "https://www.linkedin.com/in/christophevitiello/",
  },
  {
    id: "corinne",
    nom: "Corinne Rangod",
    role: "Experte SEO",
    photo: "/images/e-corinne.webp",
    linkedin: "https://www.linkedin.com/in/rangod/",
  },
  {
    id: "noel",
    nom: "Noël Lotito",
    role: "Expert en stratégie digitale",
    photo: "/images/e-noel.webp",
    linkedin: "https://www.linkedin.com/in/noel-lotito/",
  },
  {
    id: "laura",
    nom: "Laura Marchetti",
    role: "Communication de marque",
    photo: "/images/e-laura.webp",
    linkedin: "https://www.linkedin.com/in/comasoi/",
  },
  {
    id: "philippe",
    nom: "Philippe Napoletano",
    role: "Concepteur-rédacteur",
    photo: "/images/e-philippe.webp",
    linkedin: "https://www.linkedin.com/in/philippe-napoletano-68239424/",
  },
  {
    id: "julie",
    nom: "Julie Mendes",
    role: "Community manager",
    photo: "/images/e-julie.webp",
    linkedin: "https://www.linkedin.com/in/julie-mendes/",
  },
  {
    id: "emilie",
    nom: "Emilie Tavel",
    role: "Community manager",
    photo: "/images/e-emilie.webp",
    linkedin: "https://www.linkedin.com/in/emy-tavel-9206ba14b/",
  },
  {
    id: "marjorie",
    nom: "Marjorie Guinot",
    role: "Éco-graphiste",
    photo: "/images/e-marjorie.webp",
    linkedin: "https://www.linkedin.com/in/marjorie-guinot-mattei-%F0%9F%8D%93-5471a4193/",
  },
  {
    id: "florence",
    nom: "Florence Galtier",
    role: "Directrice artistique, graphiste",
    photo: "/images/e-florence.webp",
    linkedin: "https://www.linkedin.com/in/florence-galtier-03ba522b1/",
  },
  {
    id: "elsi",
    nom: "Elsi Cluysen",
    role: "Graphiste",
    photo: "/images/e-elsi.webp",
    linkedin: "https://www.linkedin.com/in/elsi-cluysen-a38992201/",
  },
  {
    id: "isabelle",
    nom: "Isabelle Moussu",
    role: "Directrice artistique",
    photo: "/images/e-isabelle.webp",
    linkedin: "https://www.linkedin.com/in/isabelle-moussu-designer-graphique-cr%C3%A9atrice-d-art-num%C3%A9rique-79210350/",
  },
  {
    id: "deborah",
    nom: "Déborah Joly",
    role: "Experte en systèmes informatiques",
    photo: "/images/e-deborah.webp",
    linkedin: "https://www.linkedin.com/in/d%C3%A9borah-joly-97866284/",
  },
  {
    id: "erich",
    nom: "Erich Zann",
    role: "Photographe",
    photo: "/images/e-erich.webp",
    linkedin: "https://www.linkedin.com/in/ezproduction/",
  },
  {
    id: "christian",
    nom: "Christian Morel",
    role: "Vidéaste",
    photo: "/images/e-christian.webp",
    linkedin: "https://www.linkedin.com/in/chmorel/",
  },
  {
    id: "william",
    nom: "William Palandre",
    role: "Consultant Google Ads",
    photo: "/images/e-william.webp",
    linkedin: "https://www.linkedin.com/in/william-palandre/",
  },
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

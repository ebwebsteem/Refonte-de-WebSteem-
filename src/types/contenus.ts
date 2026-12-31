/**
 * Ce que les pages affichent. Ces types ne disent pas d'où vient un contenu :
 * src/lib/strapi le lit dans Strapi, ou dans src/content pendant un build sans Strapi.
 *
 * Un texte facultatif laissé vide, ou marqué [À FOURNIR], vaut "" ; la page n'affiche
 * alors pas l'élément.
 */
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { PartieArticle } from "@/content/articles";
import type { ReglageSeo } from "@/content/seo";
import type { LienTexte, Point } from "@/content/types";
import type { Partie } from "@/lib/ancres";

export type { LienTexte, Point, ReglageSeo };

/** Une image et son texte alternatif, vide quand elle n'apprend rien de plus que le texte voisin. */
export interface Visuel {
  src: string;
  alt: string;
  /** Dimensions du fichier, en pixels */
  largeur?: number;
  hauteur?: number;
}

export interface Bureau {
  ville: string;
  departement: string;
  rue: string;
  codePostal: string;
}

export interface ReseauSocial {
  id: "linkedin" | "instagram" | "facebook" | "youtube";
  nom: string;
  href: string;
}

/** Vidéo de présentation : un identifiant YouTube ou, à sa place, l'adresse d'un fichier. */
export interface Video {
  youtube: string;
  fichier: string;
  titre: string;
  /** AAAA-MM-JJ */
  miseEnLigne: string;
  minutes: number | null;
  image: Visuel | null;
  /** Texte du bouton, et sa version courte pour les petits téléphones */
  action: string;
  actionCourte: string;
}

/** Coordonnées et réglages communs à tout le site. */
export interface Reglages {
  titre: string;
  description: string;
  email: string;
  telephone: { texte: string; international: string; href: string } | null;
  bureaux: Bureau[];
  tva: string;
  /** Première année du copyright */
  depuis: number | null;
  reseaux: ReseauSocial[];
  video: Video | null;
  /** Image de partage des pages qui n'ont pas la leur */
  partage: Visuel | null;
  accesIa: { recherche: boolean; entrainement: boolean };
  /** Phrase et lien communs aux fins de page */
  fin: { texte: string; lien: string };
}

export interface LogoPartenaire {
  nom: string;
  href: string;
  image: Visuel;
  /** Hauteur à l'écran sur ordinateur, en pixels */
  affichage: number;
}

export interface GroupePartenaires {
  titre: string;
  logos: LogoPartenaire[];
  /** Texte à droite des logos */
  note: { titre: string; texte: string } | null;
}

export interface Pied {
  presentation: string;
  question: string;
  /** Texte du bouton vers /contact */
  contact: string;
  coordonnees: { titre: string; bureaux: string };
  reseaux: string;
  partenaires: GroupePartenaires[];
}

export interface Membre {
  id: string;
  nom: string;
  role: string;
  photo: Visuel | null;
  /** Adresse de son profil LinkedIn, ou vide */
  linkedin: string;
}

export interface Equipe {
  agence: Membre[];
  partenaires: Membre[];
  /** La personne qui répond aux clients. Elle fait aussi partie de l'agence */
  gerant: Membre | null;
}

export interface LogoClient {
  id: string;
  nom: string;
  image: Visuel;
}

export interface Avis {
  id: string;
  nom: string;
  role: string;
  texte: string;
  logo: Visuel | null;
  /** Fin de l'adresse du projet lié ; vide s'il n'y en a pas */
  projet: string;
}

/** Ce qu'il faut pour présenter un article dans une liste. */
export interface ResumeArticle {
  slug: string;
  titre: string;
  /** Date déjà écrite en français, ex. « 8 septembre 2026 » */
  date: string | null;
  /** La même, AAAA-MM-JJ */
  publieLe: string | null;
  image: Visuel | null;
  categorie: Categorie | null;
  /** Hors de Google et du plan du site */
  masquer: boolean;
}

export interface Categorie {
  slug: string;
  nom: string;
}

/** La personne qui signe un article. */
export interface Auteur {
  nom: string;
  photo: Visuel | null;
  /** Vide : l'article ne montre que son nom */
  presentation: string;
  linkedin: string;
}

/** Un article entier. Son texte est fait de blocs, ou d'un chapô et de parties. */
export interface ArticleComplet extends ResumeArticle {
  auteur: Auteur | null;
  /** Temps de lecture, en minutes */
  minutes: number | null;
  sommaire: Partie[];
  texte: { blocs: BlocksContent } | { chapo: string; parties: PartieArticle[] };
  /** Lien à la fin du texte */
  site?: LienTexte;
  /** Premières lignes : la description, quand aucune n'est saisie */
  resume: string;
  seo: ReglageSeo;
}

/** Les autres articles montrés autour d'un article. */
export interface AutourArticle {
  /** Celui publié juste avant, puis juste après */
  precedent: ResumeArticle | null;
  suivant: ResumeArticle | null;
  recents: ResumeArticle[];
  /** Même catégorie d'abord, puis les plus récents */
  proches: ResumeArticle[];
}

/** Ce qu'il faut pour présenter un projet dans une liste. */
export interface ResumeProjet {
  /** Fin de son adresse : /portfolio/[id] */
  id: string;
  nom: string;
  /** Ce qui a été fait, en une ligne */
  fait: string;
  categories: string[];
  image: Visuel | null;
  /** Proportions de la photo dans le mur des projets (largeur / hauteur) */
  ratio: number;
  /** Photo sur fond blanc : elle est fondue dans l'aplat et montrée en entier */
  fondu: boolean;
}

/** Une ligne de la fiche d'un projet : « Client », « Prestations »… */
export interface Fait {
  nom: string;
  valeur: string;
  /** Adresse d'un autre site : la valeur devient un lien */
  href?: string;
}

/** Un projet et son récit. */
export interface Projet extends ResumeProjet {
  titre: string;
  intro: string;
  faits: Fait[];
  captures: Visuel[];
  suivi: { titre: string; texte: string; points: string[] } | null;
  seo: ReglageSeo;
}

/** Un métier de l'agence : /services/[id]. */
export interface Service {
  id: string;
  /** Nom complet, ex. « Référencement naturel (SEO) » */
  nom: string;
  /** Nom des grandes listes, ex. « Référencement » */
  nomCourt: string;
  /** Précision affichée sous le nom */
  resume: string;
  titre: string;
  intro: string;
  points: Point[];
  /** Identifiants des personnes, dans l'ordre d'affichage */
  equipe: string[];
  /** Identifiants des projets, dans l'ordre d'affichage */
  projets: string[];
  image: Visuel | null;
  seo: ReglageSeo;
}

/** Une offre prête à démarrer : /offres/[id]. */
export interface Offre {
  id: string;
  nom: string;
  titre: string;
  intro: string;
  points: Point[];
  /** Site de l'offre : lien à côté du premier bouton, vers un nouvel onglet */
  site: LienTexte | null;
  /** Lien sous la liste, avec le texte qui l'annonce */
  lien: (LienTexte & { intro: string }) | null;
  seo: ReglageSeo;
}

export interface Question {
  id: string;
  question: string;
  reponse: string;
}

/** Page /services, et les titres communs aux pages de service et d'offre. */
export interface PageServices {
  nom: string;
  titre: string;
  intro: string;
  familles: { titre: string; texte: string; image: Visuel | null; services: Service[] }[];
  /** Titre au-dessus des offres */
  offres: string;
  titresService: { points: string; equipe: string; projets: string; fin: string };
  titresOffre: { points: string; fin: string };
  seo: ReglageSeo;
}

/** Page /engagements-rse. */
export interface PageEngagements {
  nom: string;
  titre: string;
  intro: string;
  /** Une phrase en grand, sous un petit titre */
  raison: { surtitre: string; texte: string };
  liste: { titre: string; image: Visuel | null; points: Point[] };
  seo: ReglageSeo;
}

/** Textes d'une page dont la mise en page est dans le code : /contact, /faq… */
export interface TextesPage {
  adresse: string;
  nom: string;
  titre: string;
  intro: string;
  /** Titre au-dessus de la liste de la page */
  titreSection: string;
  encadre: { titre: string; texte: string; lien: LienTexte | null };
  seo: ReglageSeo;
}

export interface PageLegale {
  nom: string;
  adresse: string;
  /** AAAA-MM-JJ, ou vide */
  misAJour: string;
  /** L'écriture attendue est décrite dans src/content/types.ts */
  texte: string;
  seo: ReglageSeo;
}

/** Page /equipe, autour des personnes. */
export interface PageEquipe {
  nom: string;
  titre: string;
  intro: string;
  gerant: { texte: string; note: string; bouton: string; video: string };
  titreEquipe: string;
  titrePartenaires: string;
  seo: ReglageSeo;
}

/** Page d'accueil, dans l'ordre des sections. */
export interface Accueil {
  ouverture: {
    titre: string;
    intro: string;
    /** Texte du lien vers les projets */
    lien: string;
    photo: Visuel | null;
    /** Sites de clients qui défilent sur l'écran de la photo */
    ecrans: Visuel[];
    recit: { titre: string; texte: string; lien: string };
  };
  logos: LogoClient[];
  services: { titre: string };
  projets: { titre: string; choix: Projet[] };
  equipe: { titre: string; agence: string; partenaires: string; lien: string };
  avis: { titre: string; photo: Visuel | null };
  /** L'offre mise en avant ; null si elle n'est pas en ligne */
  capCroissance: { titre: string; texte: string; lien: string; offre: Offre } | null;
  blog: { titre: string; lien: string };
  fin: { titre: string; texte: string };
  seo: ReglageSeo;
}

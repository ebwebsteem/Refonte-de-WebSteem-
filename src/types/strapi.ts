/**
 * Types des réponses de l'API REST de Strapi 5, d'après les fichiers schema.json
 * de back-end/src/api et back-end/src/components. À tenir à jour avec eux.
 *
 * Les champs sont directement sur la fiche (`article.titre`). Un champ facultatif
 * laissé vide vaut null ; une relation ou un média manque s'il n'est pas demandé.
 */

import type { BlocksContent } from "@strapi/blocks-react-renderer";

/** Champs présents sur toutes les fiches. `documentId` identifie la fiche. */
export interface FicheStrapi {
  id: number;
  documentId: string;
}

/** Fiche rangée par Emmanuel : 1 pour la première, 2 pour la suivante… */
interface FicheRangee extends FicheStrapi {
  ordre: number | null;
}

/** Réponse à la lecture de plusieurs fiches : GET /api/projets */
export interface ReponseFiches<T> {
  data: T[];
  meta: { pagination?: { page: number; pageSize: number; pageCount: number; total: number } };
}

/** Réponse à la lecture d'une page unique : GET /api/accueil */
export interface ReponseFiche<T> {
  data: T | null;
}

type Texte = string | null;

/* Médias et composants partagés */

export interface MediaStrapi extends FicheStrapi {
  /** « /uploads/… » en local, adresse complète avec un hébergement d'images */
  url: string;
  alternativeText: Texte;
  width: number | null;
  height: number | null;
  updatedAt: string;
}

export interface SeoStrapi {
  metaTitle: Texte;
  metaDescription: Texte;
  canonicalUrl: Texte;
  masquer: boolean | null;
  shareImage?: MediaStrapi | null;
}

export interface LienStrapi {
  texte: Texte;
  adresse: Texte;
}

export interface PointStrapi {
  titre: string;
  texte: Texte;
}

/* Réglages du site, pied de page, équipe, logos, avis */

export interface ReglagesStrapi extends FicheStrapi {
  titre: Texte;
  description: Texte;
  email: Texte;
  telephone: Texte;
  tva: Texte;
  anneeCreation: number | null;
  linkedin: Texte;
  instagram: Texte;
  facebook: Texte;
  youtube: Texte;
  iaRecherche: boolean | null;
  iaEntrainement: boolean | null;
  finTexte: Texte;
  finLien: Texte;
  bureaux: { ville: string; departement: Texte; rue: Texte; codePostal: Texte }[];
  video: {
    youtube: Texte;
    titre: Texte;
    miseEnLigne: Texte;
    minutes: number | null;
    texteBouton: Texte;
    texteBoutonCourt: Texte;
    fichier?: MediaStrapi | null;
    image?: MediaStrapi | null;
  } | null;
  imagePartage?: MediaStrapi | null;
}

export interface PiedStrapi extends FicheStrapi {
  presentation: Texte;
  question: Texte;
  texteContact: Texte;
  coordonneesTitre: Texte;
  coordonneesTexte: Texte;
  reseauxTitre: Texte;
  partenaires: {
    titre: string;
    noteTitre: Texte;
    noteTexte: Texte;
    logos: { nom: string; adresse: Texte; hauteur: number | null; image?: MediaStrapi | null }[];
  }[];
}

export interface MembreStrapi extends FicheRangee {
  nom: string;
  poste: Texte;
  groupe: "equipe" | "partenaire";
  linkedin: Texte;
  /** Demandée seulement pour l'auteur d'un article */
  bio?: Texte;
  photo?: MediaStrapi | null;
}

export interface LogoStrapi extends FicheRangee {
  nom: string;
  image?: MediaStrapi | null;
}

export interface AvisStrapi extends FicheRangee {
  nom: string;
  role: Texte;
  texte: string;
  logo?: MediaStrapi | null;
  projet?: { slug: string } | null;
}

/* Blog */

export interface ArticleStrapi extends FicheStrapi {
  titre: string;
  slug: string;
  datePublication: Texte;
  image?: MediaStrapi | null;
  categorie?: { nom: string; slug: string } | null;
  seo?: SeoStrapi | null;
  /** Demandés seulement pour un article entier */
  contenu?: BlocksContent | null;
  auteur?: Pick<MembreStrapi, "nom" | "photo" | "linkedin" | "bio"> | null;
  tempsLecture?: number | null;
}

/* Projets */

export interface PrestationStrapi extends FicheRangee {
  nom: string;
}

export interface ProjetStrapi extends FicheRangee {
  nom: string;
  slug: string;
  resume: Texte;
  photoSurFondBlanc: boolean | null;
  titre: Texte;
  intro: Texte;
  masquerPrestations: boolean | null;
  suiviTitre: Texte;
  suiviTexte: Texte;
  /** Une ligne par point */
  suiviPoints: Texte;
  image?: MediaStrapi | null;
  prestations: PrestationStrapi[];
  faits: { nom: string; valeur: string; adresse: Texte }[];
  site: LienStrapi | null;
  captures?: MediaStrapi[] | null;
  seo: SeoStrapi | null;
}

/* Services, offres, questions, engagements */

export interface ServiceStrapi extends FicheRangee {
  nom: string;
  nomCourt: Texte;
  slug: string;
  titre: string;
  descriptionCourte: Texte;
  intro: Texte;
  points: PointStrapi[];
  equipe: { documentId: string }[];
  projets: { slug: string }[];
  image?: MediaStrapi | null;
  seo: SeoStrapi | null;
}

export interface OffreStrapi extends FicheRangee {
  nom: string;
  slug: string;
  titre: Texte;
  intro: Texte;
  points: PointStrapi[];
  site: LienStrapi | null;
  annonceLien: Texte;
  lien: LienStrapi | null;
  seo: SeoStrapi | null;
}

export interface QuestionStrapi extends FicheRangee {
  question: string;
  reponse: string;
}

export interface PageServicesStrapi extends FicheStrapi {
  nom: Texte;
  titre: Texte;
  intro: Texte;
  familles: { titre: string; texte: Texte; image?: MediaStrapi | null; services: { slug: string }[] }[];
  titreOffres: Texte;
  titresService: { titrePoints: Texte; titreEquipe: Texte; titreProjets: Texte; titreFin: Texte } | null;
  titresOffre: { titrePoints: Texte; titreFin: Texte } | null;
  seo: SeoStrapi | null;
}

export interface PageEngagementsStrapi extends FicheStrapi {
  nom: Texte;
  titre: Texte;
  intro: Texte;
  raisonTitre: Texte;
  raisonTexte: Texte;
  listeTitre: Texte;
  listeImage?: MediaStrapi | null;
  points: PointStrapi[];
  seo: SeoStrapi | null;
}

/* Accueil, textes des pages, pages légales */

export interface PageStrapi extends FicheStrapi {
  nom: string;
  adresse: string;
  titre: Texte;
  intro: Texte;
  titreSection: Texte;
  encadre: { titre: Texte; texte: Texte; lien: LienStrapi | null } | null;
  seo: SeoStrapi | null;
}

export interface PageLegaleStrapi extends FicheStrapi {
  nom: string;
  adresse: string;
  misAJour: Texte;
  texte: Texte;
  seo: SeoStrapi | null;
}

export interface PageEquipeStrapi extends FicheStrapi {
  nom: Texte;
  titre: Texte;
  intro: Texte;
  gerantTexte: Texte;
  gerantNote: Texte;
  gerantBouton: Texte;
  gerantVideo: Texte;
  titreEquipe: Texte;
  titrePartenaires: Texte;
  seo: SeoStrapi | null;
}

export interface AccueilStrapi extends FicheStrapi {
  ouverture: {
    titre: Texte;
    intro: Texte;
    texteLien: Texte;
    photo?: MediaStrapi | null;
    ecrans?: MediaStrapi[] | null;
    recitTitre: Texte;
    recitTexte: Texte;
    recitLien: Texte;
  } | null;
  logos: { logos: { documentId: string }[] } | null;
  services: { titre: Texte } | null;
  projets: { titre: Texte; projets: { slug: string }[] } | null;
  equipe: { titre: Texte; titreAgence: Texte; titrePartenaires: Texte; texteLien: Texte } | null;
  avis: { titre: Texte; photo?: MediaStrapi | null } | null;
  capCroissance: { titre: Texte; texte: Texte; texteLien: Texte; offre: { slug: string } | null } | null;
  blog: { titre: Texte; texteLien: Texte } | null;
  fin: { titre: Texte; texte: Texte } | null;
  seo: SeoStrapi | null;
}

export interface RedirectionStrapi extends FicheStrapi {
  ancienneAdresse: string;
  nouvelleAdresse: string;
}

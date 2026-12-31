/**
 * Données structurées (schema.org) : le contenu des pages, dans la forme que
 * lisent les moteurs de recherche et les IA. Rien n'est ajouté qui ne soit pas
 * affiché dans la page.
 */
import { site } from "@/content/site";
import type {
  ArticleComplet,
  LienTexte,
  Membre,
  Offre,
  Pied,
  Point,
  Projet,
  Question,
  Reglages,
  ResumeArticle,
  ResumeProjet,
  Service,
  Video,
} from "@/types/contenus";
import { adresseComplete, adresseImage } from "./seo";

export type Donnee = { "@type": string } & Record<string, unknown>;

/** L'agence, citée depuis une autre fiche. L'identifiant la relie à sa fiche complète. */
const agenceCitee: Donnee = {
  "@type": "Organization",
  "@id": `${site.url}/#agence`,
  name: site.nom,
  url: site.url,
};

/** L'agence. Les rues et le numéro de TVA ne sont donnés que là où ils sont affichés : les mentions légales. */
export function agence(reglages: Reglages, pied: Pied, { complete = false } = {}): Donnee {
  const { telephone, email, depuis, tva, bureaux, reseaux, partage } = reglages;
  return {
    ...agenceCitee,
    "@type": "LocalBusiness",
    description: pied.presentation || undefined,
    logo: adresseComplete("/brand/logo-websteem-bleu.png"),
    image: partage ? adresseImage(partage.src) : undefined,
    telephone: telephone?.href.replace("tel:", ""),
    email: email || undefined,
    foundingDate: depuis ? String(depuis) : undefined,
    vatID: (complete && tva.replaceAll(" ", "")) || undefined,
    address: bureaux.map(({ ville, departement, rue, codePostal }) => ({
      "@type": "PostalAddress",
      ...(complete && { streetAddress: rue || undefined, postalCode: codePostal || undefined }),
      addressLocality: ville,
      addressRegion: departement || undefined,
      addressCountry: "FR",
    })),
    areaServed: { "@type": "Country", name: "France" },
    sameAs: reseaux.map(({ href }) => href),
  };
}

/** Le site lui-même : Google y prend le nom affiché au-dessus des résultats. */
export const siteWeb: Donnee = {
  "@type": "WebSite",
  "@id": `${site.url}/#site`,
  name: site.nom,
  url: site.url,
  inLanguage: "fr",
  publisher: { "@id": agenceCitee["@id"] },
};

/** Le chemin jusqu'à la page, depuis l'accueil. */
export function filDAriane(...etapes: LienTexte[]): Donnee {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ texte: "Accueil", href: "/" }, ...etapes].map(({ texte, href }, rang) => ({
      "@type": "ListItem",
      position: rang + 1,
      name: texte,
      item: adresseComplete(href),
    })),
  };
}

function liste(nom: string, fiches: Donnee[]): Donnee {
  return {
    "@type": "ItemList",
    name: nom || undefined,
    itemListElement: fiches.map((item, rang) => ({ "@type": "ListItem", position: rang + 1, item })),
  };
}

/** La vidéo d'Emmanuel, quand il y en a une. */
export function filmEmmanuel(video: Video | null): Donnee[] {
  if (!video) return [];
  const { titre, youtube, fichier, miseEnLigne, minutes, image } = video;
  const film = {
    "@type": "VideoObject",
    name: titre,
    description: titre,
    thumbnailUrl: image ? adresseImage(image.src) : undefined,
    uploadDate: miseEnLigne || undefined,
    duration: minutes ? `PT${minutes}M` : undefined,
    ...(fichier
      ? { contentUrl: adresseComplete(fichier) }
      : {
          url: `https://www.youtube.com/watch?v=${youtube}`,
          embedUrl: `https://www.youtube-nocookie.com/embed/${youtube}`,
        }),
    inLanguage: "fr",
    publisher: agenceCitee,
  };
  return [film];
}

/** Une prestation : service ou offre. */
function prestation(nom: string, description: string, adresse: string, points: Point[] = []): Donnee {
  return {
    "@type": "Service",
    name: nom,
    description: description || undefined,
    url: adresseComplete(adresse),
    provider: agenceCitee,
    hasOfferCatalog: points.length
      ? {
          "@type": "OfferCatalog",
          name: nom,
          itemListElement: points.map(({ titre, texte }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: titre, description: texte || undefined },
          })),
        }
      : undefined,
  };
}

export function service({ id, nom, intro, points }: Service): Donnee {
  return prestation(nom, intro, `/services/${id}`, points);
}

export function listeServices(nom: string, services: Service[]): Donnee {
  return liste(
    nom,
    services.map((s) => prestation(s.nomCourt, s.resume, `/services/${s.id}`)),
  );
}

export function offre({ id, nom, intro }: Offre): Donnee {
  return prestation(nom, intro, `/offres/${id}`);
}

/** Le récit d'un projet, et le site du client dont il parle. */
export function projet({ id, nom, image, categories, titre, intro, faits }: Projet): Donnee {
  return {
    "@type": "CreativeWork",
    name: titre,
    description: intro || undefined,
    url: adresseComplete(`/portfolio/${id}`),
    image: image ? adresseImage(image.src) : undefined,
    keywords: categories.join(", ") || undefined,
    inLanguage: "fr",
    about: { "@type": "WebSite", name: nom, url: faits.find(({ href }) => href)?.href },
    publisher: agenceCitee,
  };
}

export function listeProjets(nom: string, projets: ResumeProjet[]): Donnee {
  return liste(
    nom,
    projets.map((p) => ({
      "@type": "CreativeWork",
      name: p.nom,
      description: p.fait || undefined,
      url: adresseComplete(`/portfolio/${p.id}`),
      image: p.image ? adresseImage(p.image.src) : undefined,
    })),
  );
}

/** Les personnes de l'agence y travaillent ; ses partenaires lui sont seulement liés. */
export function personnes(nom: string, gens: Membre[], lien: "worksFor" | "affiliation"): Donnee {
  return liste(
    nom,
    gens.map((m) => ({
      "@type": "Person",
      name: m.nom,
      jobTitle: m.role || undefined,
      image: m.photo ? adresseImage(m.photo.src) : undefined,
      sameAs: m.linkedin || undefined,
      [lien]: agenceCitee,
    })),
  );
}

/** Les questions et leurs réponses, quand il y en a. */
export function questionsReponses(questions: Question[]): Donnee[] {
  if (questions.length === 0) return [];
  const page = {
    "@type": "FAQPage",
    mainEntity: questions.map(({ question, reponse }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: reponse },
    })),
  };
  return [page];
}

export function article({ slug, titre, resume, publieLe, auteur, image }: ArticleComplet): Donnee {
  return {
    ...articleCite({ slug, titre, publieLe, image }),
    description: resume,
    inLanguage: "fr",
    mainEntityOfPage: adresseComplete(`/blog/${slug}`),
    author: auteur ? { "@type": "Person", name: auteur.nom, sameAs: auteur.linkedin || undefined } : undefined,
    publisher: agenceCitee,
  };
}

function articleCite({ slug, titre, publieLe, image }: Pick<ResumeArticle, "slug" | "titre" | "publieLe" | "image">): Donnee {
  return {
    "@type": "BlogPosting",
    headline: titre,
    url: adresseComplete(`/blog/${slug}`),
    datePublished: publieLe ?? undefined,
    image: image ? adresseImage(image.src) : undefined,
  };
}

export function blog(nom: string, description: string, articles: ResumeArticle[]): Donnee {
  return {
    "@type": "Blog",
    name: nom,
    description: description || undefined,
    url: adresseComplete("/blog"),
    inLanguage: "fr",
    publisher: agenceCitee,
    blogPost: articles.map(articleCite),
  };
}

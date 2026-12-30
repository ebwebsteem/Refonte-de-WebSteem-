/**
 * Données structurées (schema.org) : le contenu des pages, dans la forme que
 * lisent les moteurs de recherche et les IA. Tout vient de src/content : rien
 * n'est ajouté qui ne soit pas affiché dans la page.
 */
import type { Membre } from "@/content/equipe";
import type { Question } from "@/content/faq";
import type { Offre } from "@/content/offres";
import type { pageProjet } from "@/content/pages/projet";
import { pied } from "@/content/pied";
import type { Projet } from "@/content/projets";
import type { Service } from "@/content/services";
import { reseauxSociaux, site } from "@/content/site";
import type { LienTexte, Point } from "@/content/types";
import { video } from "@/content/video";
import type { ArticleComplet, ResumeArticle } from "./articles";
import { adresseComplete } from "./seo";

export type Donnee = { "@type": string } & Record<string, unknown>;

/** L'agence, citée depuis une autre fiche. L'identifiant la relie à sa fiche complète. */
const agenceCitee: Donnee = {
  "@type": "Organization",
  "@id": `${site.url}/#agence`,
  name: site.nom,
  url: site.url,
};

/** L'agence. Les rues et le numéro de TVA ne sont donnés que là où ils sont affichés : les mentions légales. */
export function agence({ complete = false } = {}): Donnee {
  return {
    ...agenceCitee,
    "@type": "LocalBusiness",
    description: pied.presentation,
    logo: adresseComplete("/brand/logo-websteem-bleu.png"),
    image: adresseComplete("/images/partage.png"),
    telephone: site.telephone.href.replace("tel:", ""),
    email: site.email,
    foundingDate: String(site.depuis),
    vatID: complete ? site.tva.replaceAll(" ", "") : undefined,
    address: site.bureaux.map(({ ville, departement, rue, codePostal }) => ({
      "@type": "PostalAddress",
      ...(complete && { streetAddress: rue, postalCode: codePostal }),
      addressLocality: ville,
      addressRegion: departement,
      addressCountry: "FR",
    })),
    sameAs: reseauxSociaux.map(({ href }) => href),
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
    name: nom,
    itemListElement: fiches.map((item, rang) => ({ "@type": "ListItem", position: rang + 1, item })),
  };
}

/** La vidéo d'Emmanuel. */
export function filmEmmanuel(): Donnee {
  const { titre, youtube, fichier, miseEnLigne, minutes, vignette } = video;
  return {
    "@type": "VideoObject",
    name: titre,
    description: titre,
    thumbnailUrl: adresseComplete(vignette.image),
    uploadDate: miseEnLigne || undefined,
    duration: `PT${minutes}M`,
    ...(fichier
      ? { contentUrl: adresseComplete(fichier) }
      : {
          url: `https://www.youtube.com/watch?v=${youtube}`,
          embedUrl: `https://www.youtube-nocookie.com/embed/${youtube}`,
        }),
    inLanguage: "fr",
    publisher: agenceCitee,
  };
}

/** Une prestation : service, offre ou page locale. */
function prestation(nom: string, description: string, adresse: string, points: Point[] = []): Donnee {
  return {
    "@type": "Service",
    name: nom,
    description,
    url: adresseComplete(adresse),
    provider: agenceCitee,
    hasOfferCatalog: points.length
      ? {
          "@type": "OfferCatalog",
          name: nom,
          itemListElement: points.map(({ titre, texte }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: titre, description: texte },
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

export function agenceLocale(nom: string, description: string, ville: { id: string; nom: string }): Donnee {
  return {
    ...prestation(nom, description, `/agence-web/${ville.id}`),
    areaServed: { "@type": "City", name: ville.nom },
  };
}

/** Le récit d'un projet, et le site du client dont il parle. */
export function projet({ id, nom, image, categories }: Projet, contenu: ReturnType<typeof pageProjet>): Donnee {
  const { titre, intro, faits } = contenu.presentation;
  return {
    "@type": "CreativeWork",
    name: titre,
    description: intro,
    url: adresseComplete(`/portfolio/${id}`),
    image: adresseComplete(image),
    keywords: categories.join(", "),
    inLanguage: "fr",
    about: { "@type": "WebSite", name: nom, url: faits.find(({ href }) => href)?.href },
    publisher: agenceCitee,
  };
}

export function listeProjets(nom: string, projets: Projet[]): Donnee {
  return liste(
    nom,
    projets.map((p) => ({
      "@type": "CreativeWork",
      name: p.nom,
      description: p.fait,
      url: adresseComplete(`/portfolio/${p.id}`),
      image: adresseComplete(p.image),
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
      jobTitle: m.role,
      image: adresseComplete(m.photo),
      [lien]: agenceCitee,
    })),
  );
}

export function questionsReponses(questions: Question[]): Donnee {
  return {
    "@type": "FAQPage",
    mainEntity: questions.map(({ question, reponse }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: reponse },
    })),
  };
}

export function article({ slug, titre, resume, publieLe, auteur, image }: ArticleComplet): Donnee {
  return {
    ...articleCite({ slug, titre, publieLe, image }),
    description: resume,
    inLanguage: "fr",
    mainEntityOfPage: adresseComplete(`/blog/${slug}`),
    author: auteur ? { "@type": "Person", name: auteur } : undefined,
    publisher: agenceCitee,
  };
}

function articleCite({ slug, titre, publieLe, image }: Omit<ResumeArticle, "date">): Donnee {
  return {
    "@type": "BlogPosting",
    headline: titre,
    url: adresseComplete(`/blog/${slug}`),
    datePublished: publieLe ?? undefined,
    image: image ? adresseComplete(image) : undefined,
  };
}

export function blog(nom: string, description: string, articles: ResumeArticle[]): Donnee {
  return {
    "@type": "Blog",
    name: nom,
    description,
    url: adresseComplete("/blog"),
    inLanguage: "fr",
    publisher: agenceCitee,
    blogPost: articles.map(articleCite),
  };
}

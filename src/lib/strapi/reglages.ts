/** Coordonnées et réglages communs à tout le site. */
import "server-only";
import { prochain } from "@/content/pages/commun";
import { accesIa } from "@/content/seo";
import { reseauxSociaux, site } from "@/content/site";
import { video } from "@/content/video";
import { visuelLocal } from "@/lib/visuels";
import type { Reglages, Video } from "@/types/contenus";
import type { ReglagesStrapi } from "@/types/strapi";
import { VISUEL, visuel } from "./champs";
import { cheminMedia } from "./client";
import { lisUnique } from "./lecture";

export async function lisReglages(): Promise<Reglages> {
  const fiche = await lisUnique<ReglagesStrapi>("reglages", {
    populate: {
      bureaux: true,
      video: { populate: { image: VISUEL, fichier: { fields: ["url"] } } },
      imagePartage: VISUEL,
    },
  });
  return fiche === undefined ? local : depuisStrapi(fiche ?? {});
}

function depuisStrapi(fiche: Partial<ReglagesStrapi>): Reglages {
  return {
    titre: fiche.titre || site.nom,
    description: fiche.description ?? "",
    email: fiche.email ?? "",
    telephone: telephone(fiche.telephone),
    bureaux: (fiche.bureaux ?? []).map(({ ville, departement, rue, codePostal }) => ({
      ville,
      departement: departement ?? "",
      rue: rue ?? "",
      codePostal: codePostal ?? "",
    })),
    tva: fiche.tva ?? "",
    depuis: fiche.anneeCreation ?? null,
    reseaux: reseauxSociaux.flatMap(({ id, nom }) => {
      const href = fiche[id];
      return href ? { id, nom, href } : [];
    }),
    video: film(fiche.video),
    partage: visuel(fiche.imagePartage),
    // Un réglage jamais touché laisse le site ouvert, comme la case de Strapi
    accesIa: { recherche: fiche.iaRecherche ?? true, entrainement: fiche.iaEntrainement ?? true },
    fin: { texte: fiche.finTexte ?? "", lien: fiche.finLien ?? "" },
  };
}

const local: Reglages = {
  titre: site.titre,
  description: site.description,
  email: site.email,
  telephone: telephone(site.telephone.texte),
  bureaux: site.bureaux,
  tva: site.tva,
  depuis: site.depuis,
  reseaux: reseauxSociaux,
  video: {
    youtube: video.youtube,
    fichier: video.fichier,
    titre: video.titre,
    miseEnLigne: video.miseEnLigne,
    minutes: video.minutes,
    image: visuelLocal(video.vignette.image),
    action: video.vignette.action,
    actionCourte: video.vignette.actionCourte,
  },
  partage: { src: "/images/partage.png", alt: site.titre, largeur: 1200, hauteur: 630 },
  accesIa,
  fin: { texte: prochain.texte, lien: prochain.lien.texte },
};

/** « 06 78 28 19 27 » → aussi « +33 (0)6 78 28 19 27 » et « tel:+33678281927 ». */
function telephone(champ: string | null | undefined): Reglages["telephone"] {
  const texte = champ?.trim();
  if (!texte) return null;
  const compose = texte.replace(/[^\d+]/g, "");
  // Numéro déjà international, ou numéro spécial : il s'affiche comme il est écrit
  if (!/^0\d{9}$/.test(compose)) return { texte, international: texte, href: `tel:${compose}` };
  return { texte, international: `+33 (0)${texte.slice(1)}`, href: `tel:+33${compose.slice(1)}` };
}

/** Sans identifiant YouTube ni fichier, il n'y a pas de vidéo : ses boutons disparaissent. */
function film(champ: ReglagesStrapi["video"] | undefined): Video | null {
  if (!champ || !(champ.youtube || champ.fichier)) return null;
  return {
    youtube: champ.youtube ?? "",
    fichier: champ.fichier ? cheminMedia(champ.fichier.url) : "",
    titre: champ.titre || "Vidéo",
    miseEnLigne: champ.miseEnLigne ?? "",
    minutes: champ.minutes,
    image: visuel(champ.image),
    action: champ.texteBouton ?? "",
    actionCourte: champ.texteBoutonCourt || champ.texteBouton || "",
  };
}

import { offres } from "./offres";
import type { LienTexte } from "./types";
import { villes } from "./villes";

/** Menu principal. */
export const menu: LienTexte[] = [
  { texte: "Services", href: "/services" },
  { texte: "Projets", href: "/portfolio" },
  { texte: "Équipe", href: "/equipe" },
  { texte: "Références", href: "/references" },
  { texte: "Blog", href: "/blog" },
  { texte: "Engagements", href: "/engagements-rse" },
  { texte: "Contact", href: "/contact" },
];

/** Bouton présent dans l'en-tête et dans l'appel de fin de page. */
export const rendezVous: LienTexte = { texte: "Prendre rendez-vous", href: "/rendez-vous" };

/**
 * Pages rattachées à une rubrique du menu sans être dans son adresse :
 * la rubrique reste signalée quand on les visite.
 */
export const rubriques: { debut: string; rubrique: string }[] = [
  { debut: "/offres/", rubrique: "/services" },
  { debut: "/agence-web/", rubrique: "/services" },
];

/** Colonnes de liens du pied de page. La première est la plus large : ses liens tiennent sur deux colonnes. */
export const colonnesPied: { titre: string; liens: LienTexte[] }[] = [
  {
    titre: "Navigation",
    liens: [
      { texte: "Accueil", href: "/" },
      ...menu,
      { texte: "FAQ", href: "/faq" },
      { texte: "Espace client", href: "/espace-client" },
    ],
  },
  { titre: "Nos offres", liens: offres.map((o) => ({ texte: o.nom, href: `/offres/${o.id}` })) },
  { titre: "Près de vous", liens: villes.map((v) => ({ texte: v.nom, href: `/agence-web/${v.id}` })) },
];

/** Dernière ligne du pied de page. */
export const liensLegaux: LienTexte[] = [
  { texte: "Mentions légales", href: "/mentions-legales" },
  { texte: "CGV", href: "/cgv" },
  { texte: "Politique de confidentialité (RGPD)", href: "/politique-de-confidentialite" },
  { texte: "Plan du site", href: "/plan-du-site" },
];

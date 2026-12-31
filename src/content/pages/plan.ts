import { rendezVous } from "../navigation";
import type { LienTexte } from "../types";

/** Page /plan-du-site. Les services, les projets et les offres s'y ajoutent tout seuls (src/lib/plan.ts). */
export const pagePlan = {
  nom: "Plan du site",
  description: "Toutes les pages du site WebSteem.",
  titres: { site: "Le site", services: "Services", projets: "Projets", offres: "Offres" },
  site: [
    { texte: "Accueil", href: "/" },
    { texte: "Services", href: "/services" },
    { texte: "Projets", href: "/portfolio" },
    { texte: "Équipe", href: "/equipe" },
    { texte: "Références", href: "/references" },
    { texte: "Blog", href: "/blog" },
    { texte: "Engagements", href: "/engagements-rse" },
    { texte: "Questions fréquentes", href: "/faq" },
    { texte: "Contact", href: "/contact" },
    { texte: "Rendez-vous", href: rendezVous.href },
    { texte: "Espace client", href: "/espace-client" },
    { texte: "Mentions légales", href: "/mentions-legales" },
    { texte: "Conditions de vente", href: "/cgv" },
    { texte: "Confidentialité", href: "/politique-de-confidentialite" },
  ] satisfies LienTexte[],
};

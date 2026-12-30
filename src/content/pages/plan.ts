import { rendezVous } from "../navigation";
import { offres } from "../offres";
import { projets } from "../projets";
import { services } from "../services";
import type { LienTexte } from "../types";
import { villes } from "../villes";

/** Page /plan-du-site. */
export const pagePlan: { nom: string; description: string; colonnes: { titre: string; liens: LienTexte[] }[] } = {
  nom: "Plan du site",
  description: "Toutes les pages du site WebSteem.",
  colonnes: [
    {
      titre: "Le site",
      liens: [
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
        { texte: "Abonnement", href: "/paiement" },
        { texte: "Mentions légales", href: "/mentions-legales" },
        { texte: "Conditions de vente", href: "/cgv" },
        { texte: "Confidentialité", href: "/politique-de-confidentialite" },
      ],
    },
    { titre: "Services", liens: services.map((s) => ({ texte: s.nom, href: `/services/${s.id}` })) },
    { titre: "Projets", liens: projets.map((p) => ({ texte: p.nom, href: `/portfolio/${p.id}` })) },
    {
      titre: "Offres et villes",
      liens: [
        ...offres.map((o) => ({ texte: o.nom, href: `/offres/${o.id}` })),
        ...villes.map((v) => ({ texte: `Agence web à ${v.nom}`, href: `/agence-web/${v.id}` })),
      ],
    },
  ],
};

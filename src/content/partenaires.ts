/** Un logo de la carte claire du pied de page (public/brand/partenaires). */
export interface LogoPartenaire {
  /** Texte alternatif du logo */
  nom: string;
  href: string;
  image: string;
  largeur: number;
  hauteur: number;
  /** Hauteur à l'écran sur ordinateur, en pixels ; elle diminue avec la largeur de la page */
  affichage: number;
}

export interface GroupePartenaires {
  titre: string;
  logos: LogoPartenaire[];
  /** Texte à droite des logos */
  note?: { titre: string; texte: string };
}

const dossier = "/brand/partenaires";

export const groupesPartenaires: GroupePartenaires[] = [
  {
    titre: "Réseaux professionnels",
    logos: [
      {
        nom: "La Cité des Entrepreneurs d’Euroméditerranée",
        href: "https://la-cite.com/",
        image: `${dossier}/lacite.png`,
        largeur: 240,
        hauteur: 142,
        affichage: 66,
      },
      {
        nom: "Ekolia, réseau d’entreprises engagées dans une démarche RSE",
        href: "https://ekolia-rse.fr/",
        image: `${dossier}/ekolia-light.png`,
        largeur: 240,
        hauteur: 94,
        affichage: 50,
      },
    ],
  },
  {
    titre: "Partenariats",
    logos: [
      {
        nom: "PrestaShop Expert",
        href: "https://prestashop.com/",
        image: `${dossier}/prestashop.png`,
        largeur: 212,
        hauteur: 96,
        affichage: 50,
      },
      {
        nom: "IONOS Agency Partner, hébergement vert",
        href: "https://partnernetwork.ionos.fr/partner/websteem?origin=PartnerBadge",
        image: `${dossier}/ionos.png`,
        largeur: 224,
        hauteur: 164,
        affichage: 76,
      },
      {
        nom: "Trusted Shops, Qualified Partner",
        href: "https://business.trustedshops.fr/",
        image: `${dossier}/trustedshops.png`,
        largeur: 304,
        hauteur: 92,
        affichage: 48,
      },
    ],
  },
  {
    titre: "Avis clients",
    logos: [
      {
        nom: "Verif Sites, note de 5 sur 5",
        href: "https://verifsites.com/site/websteem-com-avis-clients-et-score-de-confiance/",
        image: `${dossier}/verifsites.png`,
        largeur: 226,
        hauteur: 226,
        affichage: 76,
      },
    ],
    note: { titre: "5/5", texte: "Avis clients vérifiés\npar Verif Sites" },
  },
];

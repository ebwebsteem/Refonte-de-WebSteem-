/** Logos des labels et partenaires, affichés dans le pied de page (public/brand/partenaires). */
export interface LogoPartenaire {
  nom: string;
  image: string;
  largeur: number;
  hauteur: number;
}

const dossier = "/brand/partenaires";

export const logosPartenaires: LogoPartenaire[] = [
  { nom: "Ekolia", image: `${dossier}/ekolia-light.png`, largeur: 240, hauteur: 94 },
  { nom: "IONOS Agency Partner", image: `${dossier}/ionos.png`, largeur: 224, hauteur: 164 },
  { nom: "La Cité des Entrepreneurs d’Euroméditerranée", image: `${dossier}/lacite.png`, largeur: 240, hauteur: 142 },
  { nom: "PrestaShop Expert", image: `${dossier}/prestashop.png`, largeur: 212, hauteur: 96 },
  { nom: "Trusted Shops, Qualified Partner", image: `${dossier}/trustedshops.png`, largeur: 304, hauteur: 92 },
  { nom: "Verif Sites", image: `${dossier}/verifsites.png`, largeur: 226, hauteur: 226 },
];

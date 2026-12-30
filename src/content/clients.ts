/** Logos de clients : bande de l'accueil et page Références. */
export interface LogoClient {
  id: string;
  nom: string;
  image: string;
}

export const logosClients: LogoClient[] = [
  { id: "caf", nom: "Club Alpin Français", image: "/images/l-caf.webp" },
  { id: "caldo", nom: "Caldo", image: "/images/l-caldo.webp" },
  { id: "nicollet", nom: "Nicollet", image: "/images/l-nicollet.webp" },
  { id: "cb", nom: "CB Foulards", image: "/images/l-cb.webp" },
  { id: "cecile", nom: "Cécile B. Photographe", image: "/images/l-cecile.webp" },
  { id: "resul", nom: "Résulgence", image: "/images/l-resul.webp" },
  { id: "fulkit", nom: "Fulkit Rider Shop", image: "/images/l-fulkit.webp" },
  { id: "kine", nom: "Kiné Respi Grenoble", image: "/images/l-kine.webp" },
  { id: "alpes", nom: "Alpes Recrutement", image: "/images/l-alpes.webp" },
  { id: "chloe", nom: "Chloé Lemoine, avocate", image: "/images/l-chloe.webp" },
  { id: "aqua", nom: "Aqua +", image: "/images/l-aqua.webp" },
  { id: "alm", nom: "ALM", image: "/images/l-alm.webp" },
];

/** Retrouve des logos par leur identifiant, dans l'ordre demandé. */
export function logosParId(ids: string[]): LogoClient[] {
  return ids.flatMap((id) => logosClients.find((l) => l.id === id) ?? []);
}

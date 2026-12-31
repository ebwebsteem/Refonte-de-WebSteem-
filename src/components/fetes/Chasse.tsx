"use client";

import { useState, useSyncExternalStore } from "react";
import { fetes } from "@/content/fetes";
import { OeufPeint } from "./dessins";
import styles from "./fetes.module.css";

/** Les cinq œufs cachés de l'accueil, dans l'ordre de la page. */
export const CACHETTES: { place: string; oeuf: React.ComponentProps<typeof OeufPeint> }[] = [
  { place: styles.logos, oeuf: { fond: "#ff8442", couleur: "#fffff8", motif: "bandes" } },
  { place: styles.projets, oeuf: { fond: "#9bd0f8", couleur: "#25358a", motif: "vagues" } },
  { place: styles.partenaires, oeuf: { fond: "#25358a", couleur: "#ffd2b5", motif: "semis" } },
  { place: styles.avis, oeuf: { fond: "#fffff8", couleur: "#fe471f", motif: "fleche" } },
  { place: styles.articles, oeuf: { fond: "#ffb98c", couleur: "#25358a", motif: "vagues" } },
];

/** Durée d'affichage du message, en millisecondes : plus longue quand tout est trouvé. */
const LECTURE = 3200;
const LECTURE_FIN = 9000;
/** Durée de l'envol d'un œuf trouvé (voir fetes.module.css) */
const ENVOL = 500;

/** Œufs trouvés depuis le chargement du site, partagés entre les œufs et le message. */
type Etat = { trouves: number[]; message: boolean };
let etat: Etat = { trouves: [], message: false };
let minuteur: ReturnType<typeof setTimeout> | undefined;
const abonnes = new Set<() => void>();

function change(suite: Partial<Etat>) {
  etat = { ...etat, ...suite };
  abonnes.forEach((f) => f());
}

function trouve(rang: number) {
  if (etat.trouves.includes(rang)) return;
  change({ trouves: [...etat.trouves, rang], message: true });
  clearTimeout(minuteur);
  const duree = etat.trouves.length === CACHETTES.length ? LECTURE_FIN : LECTURE;
  minuteur = setTimeout(() => change({ message: false }), duree);
}

function abonne(f: () => void) {
  abonnes.add(f);
  return () => void abonnes.delete(f);
}

const useChasse = () => useSyncExternalStore(abonne, () => etat, () => etat);

/** Un œuf à trouver : il s'envole au clic. */
export function OeufCache({ rang }: { rang: number }) {
  const { trouves } = useChasse();
  const [envol, setEnvol] = useState(false);
  if (trouves.includes(rang) && !envol) return null;
  const { place, oeuf } = CACHETTES[rang];

  const attrape = () => {
    setEnvol(true);
    trouve(rang);
    setTimeout(() => setEnvol(false), ENVOL);
  };

  return (
    <button
      type="button"
      className={`${styles.decor} ${styles.oeuf} ${place} ${envol ? styles.pris : ""}`.trim()}
      aria-label={fetes.chasse.oeuf}
      disabled={envol}
      onClick={attrape}
    >
      <OeufPeint {...oeuf} />
    </button>
  );
}

/** Message qui compte les œufs trouvés, lu aussi à voix haute. */
export function Panier() {
  const { trouves, message } = useChasse();
  const { compte, reste, bravo, recompense } = fetes.chasse;
  const total = CACHETTES.length;
  const fini = trouves.length === total;
  return (
    <div className={`${styles.panier} ${message ? styles.visible : ""}`.trim()} role="status">
      {trouves.length > 0 && (
        <>
          <b>{fini ? bravo : compte(trouves.length, total)}</b>
          {fini ? recompense : reste(total - trouves.length)}
        </>
      )}
    </div>
  );
}

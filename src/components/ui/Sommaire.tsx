"use client";

import { mouvementReduit } from "../animations/defilement";
import type { Partie } from "@/lib/ancres";
import styles from "./Sommaire.module.css";

/** Va à la partie choisie et y place le focus, pour continuer la lecture au clavier. */
function vaVers(e: React.MouseEvent<HTMLAnchorElement>) {
  // Recherche dans la section : une page déjà visitée, encore gardée par Next, peut avoir la même ancre
  const partie = e.currentTarget.closest("section")?.querySelector<HTMLElement>(e.currentTarget.hash);
  if (!partie) return;
  e.preventDefault();
  partie.scrollIntoView({ behavior: mouvementReduit().matches ? "auto" : "smooth" });
  partie.focus({ preventScroll: true });
}

/** Liste des parties d'un long texte. */
export function Sommaire({ parties }: { parties: Partie[] }) {
  return (
    <ul className={styles.sommaire}>
      {parties.map(({ id, titre }) => (
        <li key={id}>
          <a href={`#${id}`} onClick={vaVers}>
            {titre}
          </a>
        </li>
      ))}
    </ul>
  );
}

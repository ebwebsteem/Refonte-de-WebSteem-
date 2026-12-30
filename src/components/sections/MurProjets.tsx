"use client";

import { startTransition, useState, ViewTransition } from "react";
import { tailles } from "@/lib/tailles";
import type { ResumeProjet } from "@/types/contenus";
import { CarteProjet } from "../ui/CarteProjet";
import filtre from "../ui/Filtres.module.css";
import { Section } from "../ui/Section";
import styles from "./MurProjets.module.css";

const TOUT = "Tout";

type Props = {
  /** Prestations proposées dans les filtres, dans l'ordre d'affichage */
  filtres: string[];
  projets: ResumeProjet[];
};

/** Tous les projets, avec un filtre par prestation. */
export function MurProjets({ filtres, projets }: Props) {
  const [choix, setChoix] = useState(TOUT);
  const visibles = projets.filter((projet) => choix === TOUT || projet.categories.includes(choix));

  return (
    <Section colle>
      {filtres.length > 0 && (
        <div className={filtre.filtres} role="group" aria-label="Filtrer les projets">
          {[TOUT, ...filtres].map((nom) => (
            <button
              key={nom}
              type="button"
              className={filtre.filtre}
              aria-pressed={nom === choix}
              onClick={() => startTransition(() => setChoix(nom))}
            >
              {nom}
            </button>
          ))}
        </div>
      )}
      <ViewTransition key={choix} enter="page" exit="page" default="none">
        <ul className={styles.mur}>
          {visibles.map((projet) => (
            <li key={projet.id}>
              <CarteProjet projet={projet} sizes={tailles(410, "(max-width: 560px) 90vw, (max-width: 900px) 45vw")} />
            </li>
          ))}
        </ul>
      </ViewTransition>
    </Section>
  );
}

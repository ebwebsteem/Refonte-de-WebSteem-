"use client";

import { useSyncExternalStore } from "react";
import { pageRendezVous } from "@/content/pages/rendez-vous";
import { Bouton } from "../ui/Bouton";
import styles from "./Calendrier.module.css";
import {
  aujourdhui,
  estOuvre,
  joursDuMois,
  nomDuJour,
  nomDuMois,
  premierMois,
  rangDansLaSemaine,
  type Creneau,
} from "./creneau";

const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const { creneaux, mois: nombreDeMois } = pageRendezVous.calendrier;

/** Le mois affiché (0 pour celui en cours), le jour et l'heure choisis. Vides avant le choix. */
export type Choix = Creneau & { mois: number };
export const aucunChoix: Choix = { mois: 0, jour: "", heure: "" };

type Props = {
  choix: Choix;
  surChoix: (choix: Choix) => void;
};

/**
 * Le serveur ne donne pas la date du jour : la page est construite à l'avance et
 * vaut pour tous les jours. Le navigateur la relit quand on revient sur l'onglet.
 */
const suisLaDate = (previent: () => void) => {
  document.addEventListener("visibilitychange", previent);
  return () => document.removeEventListener("visibilitychange", previent);
};
const inconnu = () => null;

/** Un mois à la fois, avec ses jours ouvrés. */
export function Calendrier({ choix, surChoix }: Props) {
  const cejour = useSyncExternalStore(suisLaDate, aujourdhui, inconnu);
  const premier = cejour ? premierMois(cejour) : 0;
  const mois = Math.max(choix.mois, premier);
  const jours = cejour ? joursDuMois(cejour, mois) : [];
  // Avant de connaître la date : cinq semaines vides, pour garder la place
  const vides = cejour ? rangDansLaSemaine(jours[0]) : 35;

  return (
    <>
      <div className={styles.mois}>
        <button
          type="button"
          aria-label="Mois précédent"
          disabled={mois === premier}
          onClick={() => surChoix({ ...choix, mois: mois - 1 })}
        >
          ‹
        </button>
        <h2 tabIndex={-1}>{cejour && nomDuMois(jours[0])}</h2>
        <button
          type="button"
          aria-label="Mois suivant"
          disabled={mois === nombreDeMois - 1}
          onClick={() => surChoix({ ...choix, mois: mois + 1 })}
        >
          ›
        </button>
      </div>
      <div className={styles.jours}>
        {JOURS.map((nom) => (
          <span key={nom}>{nom}</span>
        ))}
        {Array.from({ length: vides }, (_, i) => (
          <i key={`vide-${i}`} className={cejour ? undefined : styles.attente} />
        ))}
        {cejour &&
          jours.map((jour, i) =>
            estOuvre(jour, cejour) ? (
              <button
                key={jour}
                type="button"
                aria-pressed={jour === choix.jour}
                aria-label={nomDuJour(jour)}
                onClick={() => surChoix({ ...choix, jour, heure: "" })}
              >
                {i + 1}
              </button>
            ) : (
              <span key={jour}>{i + 1}</span>
            ),
          )}
      </div>
    </>
  );
}

type HeuresProps = Props & {
  /** Texte du bouton, avant l'heure choisie : « Proposer » 10 h 30 */
  action: string;
  surValide: () => void;
  enCours?: boolean;
  /** Entre les heures et le bouton : pourquoi l'envoi a échoué */
  children?: React.ReactNode;
};

/** Les heures du jour choisi, et le bouton pour continuer. */
export function Heures({ choix, surChoix, action, surValide, enCours, children }: HeuresProps) {
  return (
    <>
      <h2>{nomDuJour(choix.jour)}</h2>
      <div className={styles.heures}>
        {creneaux.map((heure) => (
          <button
            key={heure}
            type="button"
            aria-pressed={heure === choix.heure}
            onClick={() => surChoix({ ...choix, heure })}
          >
            {heure}
          </button>
        ))}
      </div>
      {children}
      <Bouton disabled={!choix.heure} aria-disabled={enCours} onClick={surValide}>
        {choix.heure ? `${action} ${choix.heure}` : "Choisissez une heure"}
      </Bouton>
    </>
  );
}

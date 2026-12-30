"use client";

import { useState, useSyncExternalStore } from "react";
import { AvecAparte } from "../ui/AvecAparte";
import { Bouton } from "../ui/Bouton";
import styles from "./Calendrier.module.css";
import commun from "./formulaire.module.css";

const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

const majuscule = (texte: string) => texte[0].toUpperCase() + texte.slice(1);
const enToutesLettres = (jour: number) =>
  new Date(jour).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });

/**
 * Aujourd'hui à minuit, dans le navigateur. Le serveur ne connaît pas cette
 * date : la page est construite à l'avance et vaut pour tous les jours.
 */
const suisLaDate = (previent: () => void) => {
  document.addEventListener("visibilitychange", previent);
  return () => document.removeEventListener("visibilitychange", previent);
};
const aujourdhui = () => new Date().setHours(0, 0, 0, 0);
const inconnu = () => null;

type Texte = { titre: string; texte: string };

type Props = {
  /** Heures proposées chaque jour */
  creneaux: string[];
  /** Nombre de mois que l'on peut parcourir */
  mois: number;
  /** À côté du calendrier, avant le choix d'un jour */
  invite: Texte;
  /** Après la demande : le créneau choisi s'ajoute au bout du texte */
  fin: Texte;
};

/** Choix d'un jour ouvré, puis d'une heure. */
export function Calendrier({ creneaux, mois: nombreDeMois, invite, fin }: Props) {
  const cejour = useSyncExternalStore(suisLaDate, aujourdhui, inconnu);
  const [decalage, setDecalage] = useState(0);
  const [jour, setJour] = useState<number | null>(null);
  const [heure, setHeure] = useState<string | null>(null);
  /** Créneau demandé, affiché avec le texte de fin */
  const [demande, setDemande] = useState<string | null>(null);

  function choisit(nouveau: number) {
    setJour(nouveau);
    setHeure(null);
    setDemande(null);
  }

  function changeDeMois(nouveau: number) {
    setDecalage(nouveau);
    setDemande(null);
  }

  function confirme() {
    if (!jour || !heure) return;
    setDemande(`${enToutesLettres(jour)} à ${heure}`);
    setJour(null);
    setHeure(null);
  }

  let suite = (
    <>
      <h2>{invite.titre}</h2>
      {invite.texte && <p>{invite.texte}</p>}
    </>
  );
  if (demande) {
    suite = (
      <>
        <h2>{fin.titre}</h2>
        <p>{`${fin.texte} ${demande}.`}</p>
      </>
    );
  } else if (jour) {
    suite = (
      <>
        <h2>{majuscule(enToutesLettres(jour))}</h2>
        <div className={styles.heures}>
          {creneaux.map((creneau) => (
            <button key={creneau} type="button" aria-pressed={creneau === heure} onClick={() => setHeure(creneau)}>
              {creneau}
            </button>
          ))}
        </div>
        <Bouton disabled={!heure} onClick={confirme}>
          {heure ? `Confirmer à ${heure}` : "Choisissez une heure"}
        </Bouton>
      </>
    );
  }

  return (
    <AvecAparte aparte={suite} vivant>
      <div className={commun.boite}>
        <Mois
          cejour={cejour}
          decalage={decalage}
          dernier={nombreDeMois - 1}
          choisi={jour}
          surMois={changeDeMois}
          surJour={choisit}
        />
      </div>
    </AvecAparte>
  );
}

type MoisProps = {
  cejour: number | null;
  decalage: number;
  dernier: number;
  choisi: number | null;
  surMois: (decalage: number) => void;
  surJour: (jour: number) => void;
};

function Mois({ cejour, decalage, dernier, choisi, surMois, surJour }: MoisProps) {
  const ici = cejour === null ? null : new Date(cejour);
  const premier = ici && new Date(ici.getFullYear(), ici.getMonth() + decalage, 1);
  // Avant de connaître la date : cinq semaines vides, pour garder la place
  const vides = premier ? (premier.getDay() + 6) % 7 : 35;
  const nombre = premier ? new Date(premier.getFullYear(), premier.getMonth() + 1, 0).getDate() : 0;

  return (
    <>
      <div className={styles.mois}>
        <button
          type="button"
          aria-label="Mois précédent"
          disabled={decalage === 0}
          onClick={() => surMois(decalage - 1)}
        >
          ‹
        </button>
        <h2>{premier && majuscule(premier.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }))}</h2>
        <button
          type="button"
          aria-label="Mois suivant"
          disabled={decalage === dernier}
          onClick={() => surMois(decalage + 1)}
        >
          ›
        </button>
      </div>
      <div className={styles.jours}>
        {JOURS.map((nom) => (
          <span key={nom}>{nom}</span>
        ))}
        {Array.from({ length: vides }, (_, i) => (
          <i key={`vide-${i}`} className={premier ? undefined : styles.attente} />
        ))}
        {premier &&
          Array.from({ length: nombre }, (_, i) => {
            const date = new Date(premier.getFullYear(), premier.getMonth(), i + 1);
            const jour = date.getTime();
            const ouvre = jour > cejour! && date.getDay() % 6 !== 0;
            if (!ouvre) return <span key={jour}>{i + 1}</span>;
            return (
              <button
                key={jour}
                type="button"
                aria-pressed={jour === choisi}
                aria-label={enToutesLettres(jour)}
                onClick={() => surJour(jour)}
              >
                {i + 1}
              </button>
            );
          })}
      </div>
    </>
  );
}

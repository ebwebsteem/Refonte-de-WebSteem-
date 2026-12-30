"use client";

import { useRef, useState } from "react";
import { Bouton } from "../ui/Bouton";
import styles from "./Demandes.module.css";
import commun from "./formulaire.module.css";

/** Demandes du client et leur avancement. Une nouvelle demande ne quitte pas la page. */
export function Demandes({ liste }: { liste: { texte: string; etat: string }[] }) {
  const [demandes, setDemandes] = useState(liste);
  const saisie = useRef<HTMLInputElement>(null);

  function ajoute(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const champ = saisie.current!;
    const texte = champ.value.trim();
    if (!texte) return champ.focus();
    setDemandes((avant) => [...avant, { texte, etat: "Reçue" }]);
    champ.value = "";
  }

  return (
    <>
      <table className={styles.tableau}>
        <thead>
          <tr>
            <th scope="col">Demande</th>
            <th scope="col">État</th>
          </tr>
        </thead>
        <tbody>
          {demandes.map(({ texte, etat }, rang) => (
            <tr key={rang}>
              <td>{texte}</td>
              <td>{etat}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <form className={`${commun.champs} ${styles.ajout}`} onSubmit={ajoute}>
        <label className={commun.tout}>
          Nouvelle demande
          <input ref={saisie} maxLength={90} autoComplete="off" />
        </label>
        <Bouton type="submit">Ajouter la demande</Bouton>
      </form>
    </>
  );
}

"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { pagePaiement } from "@/content/pages/paiement";
import { Bouton } from "../ui/Bouton";
import texteCommun from "../ui/texte.module.css";
import styles from "./FormulaireAbonnement.module.css";
import commun from "./formulaire.module.css";

type Props = (typeof pagePaiement)["formulaire"];

/** Choix d'une formule. Aucun paiement ne part d'ici et aucune donnée bancaire n'est demandée. */
export function FormulaireAbonnement({ question, formules, fin }: Props) {
  const [erreur, setErreur] = useState("");
  const [fini, setFini] = useState(false);
  const titreFin = useRef<HTMLHeadingElement>(null);

  function valide(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!new FormData(e.currentTarget).has("cgv")) {
      return setErreur("Acceptez les conditions de vente pour continuer.");
    }
    flushSync(() => setFini(true));
    titreFin.current?.focus();
  }

  if (fini) {
    return (
      <div className={commun.boite}>
        <h2 ref={titreFin} tabIndex={-1}>
          {fin.titre}
        </h2>
        <p>{fin.texte}</p>
      </div>
    );
  }

  return (
    <form className={commun.boite} onSubmit={valide} onChange={() => setErreur("")}>
      <fieldset className={commun.groupe}>
        <legend>{question}</legend>
        <div className={commun.options}>
          {formules.map(({ nom, tarif }, rang) => (
            <label key={nom}>
              <input type="radio" name="formule" value={nom} defaultChecked={rang === 0} />
              <span>
                {nom}
                <br />
                <small className={texteCommun.note}>{tarif}</small>
              </span>
            </label>
          ))}
        </div>
        <div className={`${commun.champs} ${styles.accord}`}>
          <label className={`${commun.case} ${commun.tout}`}>
            <input type="checkbox" name="cgv" />
            <span>
              J’accepte les <Link href="/cgv">conditions générales de vente</Link>
            </span>
          </label>
        </div>
      </fieldset>
      <p className={commun.erreur} role="alert">
        {erreur}
      </p>
      <Bouton type="submit">Continuer vers le paiement</Bouton>
    </form>
  );
}

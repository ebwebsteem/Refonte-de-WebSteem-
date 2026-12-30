"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { flushSync } from "react-dom";
import { recoitDemande } from "@/app/(site)/contact/actions";
import type { questionsContact } from "@/content/pages/contact";
import { insecables } from "@/lib/typographie";
import { Bouton } from "../ui/Bouton";
import texteCommun from "../ui/texte.module.css";
import { demandeVide, PIEGE, verifieAdresse, verifieChoix, type Champ, type Erreur } from "./demande";
import styles from "./FormulaireContact.module.css";
import commun from "./formulaire.module.css";

const CHAMPS: { nom: Champ; intitule: string; remplissage: string }[] = [
  { nom: "prenom", intitule: "Prénom *", remplissage: "given-name" },
  { nom: "nom", intitule: "Nom *", remplissage: "family-name" },
  { nom: "societe", intitule: "Entreprise ou association", remplissage: "organization" },
  { nom: "fonction", intitule: "Fonction", remplissage: "organization-title" },
  { nom: "email", intitule: "E-mail *", remplissage: "email" },
];

type Props = {
  questions: typeof questionsContact;
  /** Titre de la dernière étape, celle des coordonnées */
  adresse: string;
  fin: { titre: string; texte: string };
};

/** Formulaire en quatre étapes : trois questions à choix, puis les coordonnées. */
export function FormulaireContact({ questions, adresse, fin }: Props) {
  const total = questions.length + 1;
  const [demande, setDemande] = useState(demandeVide);
  /** « va » ou « vient » : le côté par lequel l'étape arrive. Vide au premier affichage. */
  const [{ etape, sens }, setPlace] = useState({ etape: 1, sens: "" });
  const [erreur, setErreur] = useState("");
  const [enCours, lance] = useTransition();
  const formulaire = useRef<HTMLFormElement>(null);

  const question = questions[etape - 1];
  const finie = etape > total;

  /** Change d'étape et place le focus sur son titre. */
  function vaA(suivante: number) {
    flushSync(() => {
      setPlace({ etape: suivante, sens: suivante > etape ? "va" : "vient" });
      setErreur("");
    });
    formulaire.current?.querySelector<HTMLElement>("legend, h2")?.focus({ preventScroll: true });
  }

  function signale({ champ, message }: Erreur) {
    setErreur(message);
    const cible = formulaire.current?.elements.namedItem(champ);
    if (cible instanceof HTMLElement) cible.focus();
  }

  function remplit(champ: Champ, valeur: string) {
    setDemande((avant) => ({ ...avant, [champ]: valeur }));
    setErreur("");
  }

  function valide(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (finie) return;
    const probleme = question ? verifieChoix(demande, etape - 1) : verifieAdresse(demande);
    if (probleme) return signale(probleme);
    if (question) return vaA(etape + 1);

    const donnees = new FormData(e.currentTarget);
    lance(async () => {
      // Réseau coupé : même issue, la demande n'est pas partie
      const { erreur: refus } = await recoitDemande(donnees).catch(() => ({ erreur: undefined }));
      if (refus) signale(refus);
      else vaA(total + 1);
    });
  }

  function recommence() {
    setDemande(demandeVide);
    vaA(1);
  }

  return (
    <form ref={formulaire} className={commun.boite} onSubmit={valide} noValidate>
      {finie ? (
        <>
          <h2 tabIndex={-1}>{fin.titre}</h2>
          <p>{fin.texte}</p>
          <p className={commun.pied}>
            <Bouton onClick={recommence}>Recommencer</Bouton>
          </p>
        </>
      ) : (
        <>
          <span className={texteCommun.note}>{`Étape ${etape} sur ${total}`}</span>
          <div className={styles.jauge} aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
              <i key={i} className={i < etape ? styles.faite : undefined} />
            ))}
          </div>
          <div className={styles.rail}>
            <fieldset key={etape} className={`${commun.groupe} ${styles[sens] ?? ""}`.trim()}>
              <legend tabIndex={-1}>{insecables(question ? question.question : adresse)}</legend>
              {question ? (
                <div className={commun.options}>
                  {question.reponses.map((reponse) => (
                    <label key={reponse}>
                      <input
                        type="radio"
                        name={question.nom}
                        value={reponse}
                        checked={demande[question.nom] === reponse}
                        onChange={() => remplit(question.nom, reponse)}
                      />
                      {reponse}
                    </label>
                  ))}
                </div>
              ) : (
                <div className={commun.champs}>
                  {questions.map(({ nom }) => (
                    <input key={nom} type="hidden" name={nom} value={demande[nom]} />
                  ))}
                  {/* Piège à robots : hors de l'écran, du clavier et des lecteurs d'écran */}
                  <input className={styles.piege} name={PIEGE} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  {CHAMPS.map(({ nom, intitule, remplissage }) => (
                    <label key={nom} className={nom === "email" ? commun.tout : undefined}>
                      {intitule}
                      <input
                        name={nom}
                        type={nom === "email" ? "email" : "text"}
                        autoComplete={remplissage}
                        value={demande[nom]}
                        onChange={(e) => remplit(nom, e.target.value)}
                      />
                    </label>
                  ))}
                  <label className={commun.tout}>
                    Message
                    <textarea
                      name="message"
                      rows={3}
                      value={demande.message}
                      onChange={(e) => remplit("message", e.target.value)}
                    />
                  </label>
                  <label className={`${commun.tout} ${commun.case}`}>
                    <input
                      type="checkbox"
                      name="ok"
                      value="oui"
                      checked={demande.ok === "oui"}
                      onChange={(e) => remplit("ok", e.target.checked ? "oui" : "")}
                    />
                    <span>
                      J’accepte la <Link href="/politique-de-confidentialite">politique de confidentialité</Link> *
                    </span>
                  </label>
                </div>
              )}
            </fieldset>
          </div>
          <p className={commun.erreur} role="alert">
            {erreur}
          </p>
          <div className={commun.pied}>
            {etape > 1 && (
              <Bouton clair onClick={() => vaA(etape - 1)}>
                Retour
              </Bouton>
            )}
            <Bouton type="submit" aria-disabled={enCours}>
              {question ? "Continuer" : "Envoyer ma demande"}
            </Bouton>
          </div>
        </>
      )}
    </form>
  );
}
